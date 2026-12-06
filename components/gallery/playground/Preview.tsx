import type { ReactNode, RefObject } from 'react'
import { FullStudioLink } from './Controls'
import styles from './playground.module.css'

type PreviewProps = {
  canvas: RefObject<HTMLCanvasElement | null>
  viewport: RefObject<HTMLDivElement | null>
  ready: boolean
  error: string
  label: string
  hint: string
  studioHref?: string
  studioPending?: boolean
  children?: ReactNode
}

export function Preview({ canvas, viewport, ready, error, label, hint, studioHref, studioPending, children }: PreviewProps) {
  return <>
    <div ref={viewport} className={styles.viewport} data-render-state={error ? 'unavailable' : ready ? 'ready' : 'loading'}>
      <canvas ref={canvas} className={styles.interactiveCanvas} aria-label={label} />
      {children}
    </div>
    <div className={styles.previewFooter}>
      <p className={styles.hint}>{hint}</p>
      {(studioHref || studioPending) && <FullStudioLink href={studioHref} />}
    </div>
    {(!ready || error) && <p className={styles.status} role="status">{error || 'Preparing your playground…'}</p>}
  </>
}
