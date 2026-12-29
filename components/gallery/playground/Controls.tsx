'use client'

import { Children, isValidElement, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { PlaygroundIcon, type PlaygroundIconName } from './PlaygroundIcon'
import PopOutIcon from '../../icons/PopOutIcon'
import styles from './playground.module.css'

export function PaletteControl({ colors, onChange, disabled = false, label = 'Color palette', columns = colors.length }: { colors: readonly string[]; onChange(colors: string[]): void; disabled?: boolean; label?: string; columns?: number }) {
  return <fieldset disabled={disabled} className={styles.palette}>
    <legend>{label}</legend>
    <div className={styles.swatches} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {colors.map((color, index) => <label key={index} className={styles.swatch}>
        <span className={styles.srOnly}>{label} color {index + 1}</span>
        <input type="color" value={color} onChange={event => onChange(colors.map((value, i) => i === index ? event.target.value : value))} />
        <span>{color.toUpperCase()}</span>
      </label>)}
    </div>
  </fieldset>
}

export function RangeControl({ label, value, onChange, min = 0, max = 1, step = 0.01, display }: { label: string; value: number; onChange(value: number): void; min?: number; max?: number; step?: number; display?: string }) {
  return <label>{label}<span>{display ?? Number(value.toFixed(2))}</span>
    <input type="range" aria-label={label} min={min} max={max} step={step} value={value} aria-valuetext={display} onChange={event => onChange(Number(event.target.value))} />
  </label>
}

type OptionProps = { value?: string | number; disabled?: boolean; children: ReactNode }

export function SelectControl({ label, value, onChange, children, buttons, icon }: {
  label: string
  value: string | number
  onChange(value: string): void
  children: ReactNode
  buttons?: boolean
  icon?: Readonly<Record<string, PlaygroundIconName>> | ((value: string) => ReactNode)
}) {
  const options = Children.toArray(children).flatMap(option => {
    if (!isValidElement<OptionProps>(option) || option.type !== 'option') return []
    const { value, children: name, disabled } = option.props
    return value === '' ? [] : [{ id: String(value ?? name), name, disabled }]
  })
  if (options.length && (buttons || options.length <= 4)) {
    return <div className={styles.choiceGroup} role="group" aria-label={label}>
      <span>{label}</span>
      <div className={styles.choiceButtons} data-columns={options.length === 4 ? 2 : Math.min(options.length, 3)}>
        {options.map(option => <button key={option.id} type="button" disabled={option.disabled}
          aria-pressed={String(value) === option.id} onClick={() => onChange(option.id)}>
          {typeof icon === 'function' ? icon(option.id) : icon?.[option.id] && <PlaygroundIcon name={icon[option.id]} />}{option.name}
        </button>)}
      </div>
    </div>
  }
  return <label>{label}<select aria-label={label} value={value} onChange={event => onChange(event.target.value)}>{children}</select></label>
}

export function ActionButton({ icon, children, className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { icon: PlaygroundIconName }) {
  return <button type="button" {...props} className={[styles.actionButton, className].filter(Boolean).join(' ')}>
    <PlaygroundIcon name={icon} />{children}
  </button>
}

// Moving scenes need the renderer's current pose at activation, even when
// React hasn't re-rendered since the last control change.
export type StudioHref = string | (() => string)

export function FullStudioLink({ href }: { href?: StudioHref }) {
  if (!href) return <span className={styles.studioLink} aria-disabled="true" aria-busy="true"
    title="Preparing full studio"><PopOutIcon />Open full studio</span>
  const refresh = typeof href === 'function' ? (link: HTMLAnchorElement | null) => {
    if (link) link.href = href()
  } : undefined
  const capture = refresh && ((event: React.MouseEvent<HTMLAnchorElement>) => refresh(event.currentTarget))
  return <a className={styles.studioLink} href={typeof href === 'string' ? href : undefined} ref={refresh}
    onClick={capture} onAuxClick={capture} onContextMenu={capture} target="_blank" rel="noopener noreferrer"
    title="Open full studio in a new tab"><PopOutIcon />Open full studio</a>
}

export function StudioLinks({ href, repo }: { href?: StudioHref; repo?: string }) {
  const studio = <FullStudioLink href={href} />
  if (!repo) return studio
  return <div className={styles.studioLinks}>
    {studio}
    <a className={styles.studioLink} href={`https://github.com/${repo}`} target="_blank" rel="noopener noreferrer"
      title="Open the GitHub repository in a new tab">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
      </svg>
      Go to Github Repo
    </a>
  </div>
}

export function PlaybackControls({ running, onToggle, onReset, disabled = false }: { running: boolean; onToggle(): void; onReset(): void; disabled?: boolean }) {
  return <div className={styles.actions}>
    <ActionButton icon={running ? 'pause' : 'play'} disabled={disabled} onClick={onToggle}>{running ? 'Pause animation' : 'Play animation'}</ActionButton>
    <ActionButton icon="reset" onClick={onReset}>Reset</ActionButton>
  </div>
}

export function UndoButton({ canUndo, onUndo }: { canUndo: boolean; onUndo(): void }) {
  return <ActionButton icon="undo" disabled={!canUndo} onClick={onUndo} aria-keyshortcuts="Control+Z Meta+Z" title="Undo the last edit (⌘Z or Ctrl+Z)">Undo</ActionButton>
}
