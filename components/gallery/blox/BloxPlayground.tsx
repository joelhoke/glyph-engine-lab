'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { useSystemTheme } from '../../../engine/useSystemTheme'
import { applyEdits, clamp, MAX_GRID, PALETTES, rectangle, reframe, starter, type Changes, type Edit } from '../../../public/assets/gallery/blox-studio/painting.js'
import { ActionButton, RangeControl, SelectControl, UndoButton } from '../playground/Controls'
import { PlaygroundIcon } from '../playground/PlaygroundIcon'
import PlaygroundShell from '../playground/PlaygroundShell'
import { Preview } from '../playground/Preview'
import { usePlayground } from '../playground/usePlayground'
import { useUndoHistory } from '../playground/useUndoHistory'
import styles from '../playground/playground.module.css'
import { createEngine } from './renderer'
import local from './blox.module.css'

const { softness, bloom, grain } = starter()
const initial: Changes = { clear: false, ops: [], softness, bloom, grain }
const tools = {
  brush: { radius: 2.5, opacity: 85, hint: 'Drag to paint blocks. Each pass adds a layer of color.' },
  wash: { radius: 5, opacity: 55, hint: 'Drag to lay a soft wash behind the blocks.' },
  rect: { radius: 0, opacity: 70, hint: 'Drag to fill a rectangle. Hold Shift for a square.' },
  frame: { radius: 0, opacity: 70, hint: 'Drag to draw a frame. Hold Shift for a square.' },
}
const effects = { softness: 'Edge softness', bloom: 'Bloom', grain: 'Grain' }
type Tool = keyof typeof tools
type CanvasEvent = PointerEvent<HTMLCanvasElement>

// Keep the original picture and any strokes in the extra space in view when
// switching between a wide and a tall frame. Always add whole pairs of cells.
function fitPainting(grid: number, changes: Changes, aspect: number) {
  let columns = grid, rows = grid
  if (changes.grid) {
    for (const op of changes.ops) {
      const points = 'pts' in op ? op.pts : op.box
      for (let i = 0; i < points.length; i += 2) {
        columns = Math.max(columns, Math.abs(2 * points[i] - 1) * changes.grid)
        rows = Math.max(rows, Math.abs(2 * points[i + 1] - 1) * changes.grid)
      }
    }
  }
  const cells = Math.max(columns, rows, columns / aspect, rows * aspect)
  const padding = Math.ceil((cells - grid) / 2)
  return { columns, rows, frameGrid: Math.min(MAX_GRID, grid + 2 * padding) }
}

export default function BloxPlayground() {
  const theme = useSystemTheme()
  const base = useMemo(() => starter(theme === 'dark'), [theme])
  const [changes, setChanges] = useState(initial)
  const [aspect, setAspect] = useState(1)
  const { columns, rows, frameGrid } = useMemo(() => fitPainting(base.grid, changes, aspect), [base.grid, changes, aspect])
  const doc = useMemo(() => applyEdits(base, changes, frameGrid), [base, changes, frameGrid])
  const [tool, setTool] = useState<Tool>('brush')
  const [settings, setSettings] = useState(tools)
  const [color, setColor] = useState(2)
  const { radius, opacity, hint } = settings[tool]
  const studioHref = useMemo(() => {
    const params = new URLSearchParams({
      gallery: changes === initial ? '' : JSON.stringify(changes), tool, color: String(color),
    })
    // The editor has one rectangle tool with filled and framed modes.
    const rect = tool === 'frame' ? settings.frame : settings.rect
    for (const [id, brush] of Object.entries({ brush: settings.brush, wash: settings.wash, rect })) {
      params.set(id + 'Opacity', String(brush.opacity))
      if (brush.radius) params.set(id + 'Radius', String(brush.radius))
    }
    return '/assets/gallery/blox-studio/#' + params
  }, [changes, tool, color, settings])
  const { record, canUndo, undo, clear } = useUndoHistory()
  const live = useRef<Edit | null>(null)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const cursor = useRef<HTMLSpanElement>(null)
  const create = useCallback((canvas: HTMLCanvasElement) => createEngine(canvas, live), [])
  const play = usePlayground(doc, create)
  const n = doc.grid
  const side = `min(${100 * n / columns}cqw, ${100 * n / rows}cqh)`

  useEffect(() => {
    const viewport = play.ref.current
    if (!viewport) return
    const observer = new ResizeObserver(([entry]) => {
      if (!viewport.closest('[data-fill-modal]')) return
      const { width, height } = entry.contentRect
      if (width && height) setAspect(width / height)
    })
    observer.observe(viewport)
    return () => observer.disconnect()
  }, [play.ref])

  function edit(patch: Partial<Changes>, group?: string) {
    record(() => setChanges(changes), group)
    setChanges({ ...changes, ...patch })
  }

  function adjust(key: 'radius' | 'opacity', value: number) {
    record(() => setSettings(settings), tool + key)
    setSettings({ ...settings, [tool]: { ...settings[tool], [key]: value } })
  }

  function reset() {
    drag.current = null
    live.current = null
    setChanges(initial)
    setColor(2)
    setTool('brush')
    setSettings(tools)
    clear()
    if (play.error) play.reset()
  }

  function point(event: CanvasEvent) {
    const bounds = event.currentTarget.getBoundingClientRect()
    // Keep captured drags inside the visible part of the extended grid.
    const frame = play.ref.current?.getBoundingClientRect() ?? bounds
    const x = clamp(event.clientX, frame.left, frame.right)
    const y = clamp(event.clientY, frame.top, frame.bottom)
    return [clamp((x - bounds.left) / bounds.width), clamp((y - bounds.top) / bounds.height)]
  }

  function draw(event: CanvasEvent) {
    const [x, y] = point(event)
    if (cursor.current && event.pointerType !== 'touch') {
      cursor.current.hidden = false
      cursor.current.style.left = x * 100 + '%'
      cursor.current.style.top = y * 100 + '%'
    }
    const start = drag.current
    if (start?.id !== event.pointerId) return
    const op = live.current
    if (op && 'pts' in op) {
      const pts = op.pts
      if (!pts.length || Math.hypot(x - pts[pts.length - 2], y - pts[pts.length - 1]) >= .0015) pts.push(x, y)
    } else {
      const endX = Math.min(n - 1, Math.floor(x * n)), endY = Math.min(n - 1, Math.floor(y * n))
      let w = Math.abs(endX - start.x) + 1, h = Math.abs(endY - start.y) + 1
      if (event.shiftKey) {
        w = h = Math.min(Math.max(w, h), endX < start.x ? start.x + 1 : n - start.x, endY < start.y ? start.y + 1 : n - start.y)
      }
      live.current = rectangle(n, endX < start.x ? start.x - w + 1 : start.x, endY < start.y ? start.y - h + 1 : start.y,
        w, h, color, opacity / 100, tool === 'frame')
    }
  }

  function start(event: CanvasEvent) {
    if (!play.ready || play.error || drag.current || event.button !== 0 || !event.isPrimary) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const [x, y] = point(event)
    drag.current = { id: event.pointerId, x: Math.min(n - 1, Math.floor(x * n)), y: Math.min(n - 1, Math.floor(y * n)) }
    if (tool === 'brush' || tool === 'wash') live.current = { kind: tool, pts: [], color, opacity: opacity / 100, radius: radius / n }
    draw(event)
  }

  function finish(event: CanvasEvent) {
    if (drag.current?.id !== event.pointerId) return
    if (event.type === 'pointerup') {
      draw(event)
      const op = live.current
      if (op) {
        const grid = changes.grid ?? base.grid
        const inset = (n - grid) / 2
        const margin = inset / n + ('pts' in op ? op.radius : 0)
        const points = 'pts' in op ? op.pts : op.box
        const outside = inset > 0 && points.some(v => v < margin || v > 1 - margin)
        if (outside) edit({ grid: n, ops: [...reframe(changes.ops, grid, n), op] })
        else edit({ ops: [...changes.ops, ...reframe([op], n, grid)] })
      }
    }
    live.current = null
    drag.current = null
  }

  return <PlaygroundShell title="Blox" eyebrow="Color on a grid" fillModal
    description="Paint over First Light or clear the canvas to start from scratch. Layer crisp blocks over soft washes, then change the palette to recolor the whole piece."
    onMenuOpenChange={play.setMenuOpen} controls={<div className={local.panel}>
      <SelectControl label="Tool" value={tool} icon={{ brush: 'brush', wash: 'wash', rect: 'block', frame: 'rectangle' }}
        onChange={value => setTool(value as Tool)}>
        <option value="brush">Brush</option><option value="wash">Wash</option>
        <option value="rect">Block</option><option value="frame">Frame</option>
      </SelectControl>
      <div className={styles.settings}>
        <SelectControl label="Palette" value={doc.palette} onChange={value => edit({ palette: Number(value) })}>
          {PALETTES.map((p, i) => <option key={p.name} value={i}>{p.name}</option>)}
        </SelectControl>
        <div className={local.inks} role="group" aria-label="Paint colors">
          {PALETTES[doc.palette].ink.map((ink, i) => <button key={i} type="button" title={ink}
            aria-pressed={i === color} aria-label={`Paint ${ink}`} onClick={() => setColor(i)}>
            <span style={{ backgroundColor: ink }}>{i === color && <PlaygroundIcon name="check" />}</span>
          </button>)}
        </div>
        {radius > 0 && <RangeControl label="Radius" min={.5} max={9} step={.5} value={radius}
          display={radius + (radius === 1 ? ' cell' : ' cells')} onChange={v => adjust('radius', v)} />}
        <RangeControl label="Opacity" min={1} max={100} step={1} value={opacity} display={opacity + '%'} onChange={v => adjust('opacity', v)} />
      </div>
      <div className={local.actions}>
        <UndoButton canUndo={canUndo} onUndo={undo} />
        <ActionButton icon="remove" disabled={!doc.ops.length} onClick={() => edit({ clear: true, ops: [], grid: undefined })}>Clear</ActionButton>
        <ActionButton icon="reset" onClick={reset}>Reset</ActionButton>
      </div>
      <details className={styles.details}>
        <summary>Effects</summary>
        <fieldset>
          {(Object.keys(effects) as Array<keyof typeof effects>).map(key => <RangeControl key={key}
            label={effects[key]} max={100} step={1} value={doc[key]} display={doc[key] + '%'} onChange={v => edit({ [key]: v }, key)} />)}
        </fieldset>
      </details>
    </div>}>
    <Preview {...play} viewport={play.ref} label="Blox painting" hint={hint} studioHref={studioHref} repo="joelhoke/Blox"
      canvasProps={{
        onPointerDown: start, onPointerMove: draw, onPointerUp: finish, onPointerCancel: finish, onLostPointerCapture: finish,
        onPointerLeave: () => { if (cursor.current) cursor.current.hidden = true },
        style: { width: side, height: side, cursor: radius ? 'none' : 'crosshair' },
      }}>
      <div className={local.overlay} aria-hidden="true" style={{ width: side, height: side }}>
        {radius > 0 && <span ref={cursor} hidden style={{ width: 200 * radius / n + '%' }} />}
      </div>
    </Preview>
  </PlaygroundShell>
}
