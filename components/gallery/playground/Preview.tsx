import type { ComponentPropsWithoutRef, ReactNode, RefObject } from 'react'
import { StudioLinks, type StudioHref } from './Controls'
import styles from './playground.module.css'

type PreviewProps = {
  canvas: RefObject<HTMLCanvasElement | null>
  canvasProps?: ComponentPropsWithoutRef<'canvas'>
  viewport: RefObject<HTMLDivElement | null>
  ready: boolean
  error: string
  label: string
  hint: string
  studioHref?: StudioHref
  studioPending?: boolean
  repo?: string
  children?: ReactNode
}

export function Preview({ canvas, canvasProps, viewport, ready, error, label, hint, studioHref, studioPending, repo, children }: PreviewProps) {
  return <>
    <div ref={viewport} className={styles.viewport} data-render-state={error ? 'unavailable' : ready ? 'ready' : 'loading'}>
      <canvas {...canvasProps} ref={canvas} className={styles.interactiveCanvas} aria-label={label} />
      {children}
    </div>
    <div className={styles.previewFooter}>
      <p className={styles.hint}>{hint}</p>
      {(studioHref || studioPending) && <StudioLinks href={studioHref} repo={repo} />}
    </div>
    {(!ready || error) && <p className={styles.status} role="status">{error || 'Preparing your playground…'}</p>}
  </>
}
