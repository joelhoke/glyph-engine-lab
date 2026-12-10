import { useState } from 'react'
import styles from './spacing.module.css'

const min = 0.01
const max = 1000

export default function PanelSpacing({ value, disabled, onChange }: {
  value: number; disabled: boolean; onChange(spacing: number): void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const displayed = Number(value.toFixed(3))

  function adjust(delta: number, from = displayed) {
    setDraft(null)
    onChange(Math.max(min, Math.min(max, Number((from + delta).toFixed(3)))))
  }

  function commit(raw: string) {
    setDraft(null)
    const next = Number(raw)
    if (raw.trim() && Number.isFinite(next) && next !== displayed) {
      onChange(Math.max(min, Math.min(max, next)))
    }
  }

  return <div className={styles.control}>
    <label htmlFor="tunnel-panel-spacing">Panel spacing (m)</label>
    <div className={styles.stepper}>
      <button type="button" aria-label="Decrease panel spacing by 0.1 meters" disabled={disabled || value <= min} onClick={() => adjust(-0.1)}>−</button>
      <input id="tunnel-panel-spacing" type="number" inputMode="decimal" min={min} max={max} step={0.01}
        disabled={disabled} value={draft ?? displayed}
        onChange={event => setDraft(event.target.value)}
        onBlur={event => { if (draft !== null) commit(event.currentTarget.value) }}
        onKeyDown={event => {
          if (event.key === 'Enter') event.currentTarget.blur()
          if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
            event.preventDefault()
            const typed = event.currentTarget.valueAsNumber
            const delta = (event.shiftKey ? 0.1 : 0.01) * (event.key === 'ArrowUp' ? 1 : -1)
            adjust(delta, Number.isFinite(typed) ? typed : displayed)
          }
        }} />
      <button type="button" aria-label="Increase panel spacing by 0.1 meters" disabled={disabled || value >= max} onClick={() => adjust(0.1)}>+</button>
    </div>
  </div>
}
