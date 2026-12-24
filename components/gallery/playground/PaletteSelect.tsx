import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { PlaygroundIcon } from './PlaygroundIcon'
import styles from './paletteSelect.module.css'

type Palette = { name: string } & ({ colors: readonly string[] } | { gradient: string })

function sample(option: Palette) {
  return <>{option.name}{'gradient' in option
    ? <span aria-hidden="true" className={styles.spectrum} style={{ backgroundImage: option.gradient }} />
    : <span aria-hidden="true" className={styles.chips}>
        {option.colors.map((color, i) => <i key={i} style={{ backgroundColor: color }} />)}
      </span>}</>
}

export default function PaletteSelect({ options, value, onChange }: {
  options: readonly Palette[]
  value: number
  onChange(value: number): void
}) {
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const open = active !== null
  const search = useRef({ text: '', time: 0 })

  useLayoutEffect(() => {
    if (!open) return
    const button = trigger.current!
    const menu = list.current!
    const close = () => setActive(null)
    // The controls scroll independently inside the gallery iframe.
    function position() {
      const { left, top, bottom, width } = button.getBoundingClientRect()
      if (bottom <= 0 || top >= window.innerHeight) return close()
      const above = top - 14, below = window.innerHeight - bottom - 14
      const up = below < menu.scrollHeight + 2 && above > below
      Object.assign(menu.style, {
        left: `${left}px`, width: `${width}px`, maxHeight: `${Math.max(above, below)}px`,
        top: up ? 'auto' : `${bottom + 6}px`, bottom: up ? `${window.innerHeight - top + 6}px` : 'auto',
      })
    }
    function dismiss(event: Event) {
      const target = event.target as Node
      if (!button.contains(target) && !menu.contains(target)) close()
    }
    position()
    window.addEventListener('blur', close)
    window.addEventListener('resize', position)
    document.addEventListener('scroll', position, true)
    document.addEventListener('pointerdown', dismiss, true)
    document.addEventListener('focusin', dismiss)
    return () => {
      window.removeEventListener('blur', close)
      window.removeEventListener('resize', position)
      document.removeEventListener('scroll', position, true)
      document.removeEventListener('pointerdown', dismiss, true)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  useLayoutEffect(() => {
    if (active !== null) list.current?.children[active].scrollIntoView({ block: 'nearest' })
  }, [active])

  function choose(index: number) {
    setActive(null)
    onChange(index)
    trigger.current?.focus({ preventScroll: true })
  }

  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const { key } = event
    if (key === 'Tab') { setActive(null); return }
    if (key === 'Escape' && open) setActive(null)
    else if (key === 'Enter' || key === ' ') active === null ? setActive(value) : choose(active)
    else if (key === 'Home') setActive(0)
    else if (key === 'End') setActive(options.length - 1)
    else if (key === 'ArrowDown' || key === 'ArrowUp') {
      const next = (active ?? value) + (key === 'ArrowDown' ? 1 : -1)
      setActive((next + options.length) % options.length)
    } else if (key.length === 1) {
      const now = performance.now()
      const prefix = now - search.current.time < 600 ? search.current.text : ''
      const text = prefix + key.toLowerCase()
      search.current = { text, time: now }
      const match = options.findIndex(option => option.name.toLowerCase().startsWith(text))
      if (match !== -1) setActive(match)
    } else return
    // Let the first Escape dismiss the palette without closing the gallery.
    event.preventDefault()
  }

  return <div className={styles.palette}>
    <label id={id + '-label'} htmlFor={id}>Palette</label>
    <button id={id} ref={trigger} type="button" role="combobox" aria-expanded={open}
      aria-labelledby={id + '-label'} aria-controls={id + '-list'}
      aria-activedescendant={open ? id + '-' + active : undefined}
      onKeyDown={keyDown} onClick={() => setActive(open ? null : value)}>
      {sample(options[value])}<span aria-hidden="true" className={styles.chevron} />
    </button>
    <div id={id + '-list'} ref={list} className={styles.paletteList} role="listbox" hidden={!open}
      aria-labelledby={id + '-label'} onMouseDown={event => event.preventDefault()}>
      {options.map((option, i) => <div key={option.name} id={id + '-' + i} role="option"
        aria-selected={value === i} data-active={active === i} onClick={() => choose(i)}>
        {sample(option)}{value === i && <PlaygroundIcon name="check" />}
      </div>)}
    </div>
  </div>
}
