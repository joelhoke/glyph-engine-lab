'use client'

import { useCallback, useMemo, useRef, useState, type PointerEvent } from 'react'
import { useSystemTheme } from '../../../engine/useSystemTheme'
import { applyEdits, clamp, PALETTES, rectangle, starter, type Changes, type Edit } from '../../../public/assets/gallery/blox-studio/painting.js'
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

function point(event: CanvasEvent) {
  const bounds = event.currentTarget.getBoundingClientRect()
  return [clamp((event.clientX - bounds.left) / bounds.width), clamp((event.clientY - bounds.top) / bounds.height)]
}

export default function BloxPlayground() {
  const theme = useSystemTheme()
  const base = useMemo(() => starter(theme === 'dark'), [theme])
  const [changes, setChanges] = useState(initial)
  const doc = useMemo(() => applyEdits(base, changes), [base, changes])
  const studioHref = useMemo(() => '/assets/gallery/blox-studio/#gallery=' +
    (changes === initial ? '' : encodeURIComponent(JSON.stringify(changes))), [changes])
  const [tool, setTool] = useState<Tool>('brush')
  const [settings, setSettings] = useState(tools)
  const [color, setColor] = useState(2)
  const { radius, opacity, hint } = settings[tool]
  const { record, canUndo, undo, clear } = useUndoHistory()
  const live = useRef<Edit | null>(null)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const cursor = useRef<HTMLSpanElement>(null)
  const create = useCallback((canvas: HTMLCanvasElement) => createEngine(canvas, live), [])
  const play = usePlayground(doc, create)
  const n = doc.grid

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
      if (live.current) edit({ ops: [...changes.ops, live.current] })
    }
    live.current = null
    drag.current = null
  }

  return <PlaygroundShell title="Blox" eyebrow="Color on a grid"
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
        <ActionButton icon="remove" disabled={!doc.ops.length} onClick={() => edit({ clear: true, ops: [] })}>Clear</ActionButton>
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
    <Preview {...play} viewport={play.ref} label="Blox painting" hint={hint} studioHref={studioHref}
      canvasProps={{
        onPointerDown: start, onPointerMove: draw, onPointerUp: finish, onPointerCancel: finish, onLostPointerCapture: finish,
        onPointerLeave: () => { if (cursor.current) cursor.current.hidden = true },
        style: { cursor: radius ? 'none' : 'crosshair' },
      }}>
      <div className={local.overlay} aria-hidden="true">
        {radius > 0 && <span ref={cursor} hidden style={{ width: 200 * radius / n + '%' }} />}
      </div>
    </Preview>
  </PlaygroundShell>
}
