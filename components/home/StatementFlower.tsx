'use client'

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'
import { STATEMENT_FLOWER as config, STATEMENT_FLOWER_VIEW } from '../../content/statementFlower'
import { useSectionVisibility } from './useSectionVisibility'
import { useReducedMotion } from './useReducedMotion'
import type { createFlowerRenderer } from './flower/renderer'

export default function StatementFlower({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null)
  const { ref: host, near, active } = useSectionVisibility<HTMLDivElement>(enabled)
  const renderer = useRef<ReturnType<typeof createFlowerRenderer> | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const reduced = useReducedMotion()
  const clock = useRef(0)

  useEffect(() => {
    if (!near || reduced || failed) return
    let disposed = false
    let instance: ReturnType<typeof createFlowerRenderer> | undefined
    let observer: ResizeObserver | undefined
    import('./flower/renderer').then(({ createFlowerRenderer }) => {
      if (disposed || !host.current) return
      instance = createFlowerRenderer(host.current, () => setFailed(true), STATEMENT_FLOWER_VIEW)
      renderer.current = instance
      instance.resize()
      observer = new ResizeObserver(() => instance?.resize())
      observer.observe(host.current)
      setReady(true)
    }).catch(() => { if (!disposed) setFailed(true) })
    return () => {
      disposed = true
      observer?.disconnect()
      instance?.dispose()
      renderer.current = null
      setReady(false)
    }
  }, [near, reduced, failed, host])

  useEffect(() => {
    const instance = renderer.current, section = sectionRef.current, element = host.current
    if (!ready || !active || !instance || !section || !element) return
    let frame = 0, last = 0
    const tick = (now: number) => {
      clock.current += last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      const bounds = section.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (innerHeight - bounds.top) / (innerHeight + bounds.height)))
      const framing = innerWidth < 768 ? config.framing.phone : config.framing.desktop
      element.style.transform = `translateY(${(progress * 2 - 1) * framing.parallax}px)`
      if (instance.render(progress, clock.current)) section.dataset.flowerReady = 'true'
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [ready, active, host])

  return <section ref={sectionRef} className="home-statement-scene" data-flower-ready={ready && !failed && !reduced ? undefined : 'false'} style={{
    '--flower-height-ratio': config.framing.heightRatio,
    '--flower-desktop-size': `min(${config.framing.desktop.size}px, ${config.framing.desktop.width * 100}vw)`,
    '--flower-phone-size': `min(${config.framing.phone.size}px, ${config.framing.phone.width * 100}vw)`,
    '--flower-desktop-right': config.framing.desktop.right,
    '--flower-phone-right': config.framing.phone.right,
    '--flower-phone-parallax': `${config.framing.phone.parallax}px`,
  } as CSSProperties}>
    <div className="home-statement-flower" aria-hidden="true">
      <img className="home-flower-poster" src={config.poster} alt="" width={config.framing.desktop.size}
        height={config.framing.desktop.size * config.framing.heightRatio} loading="lazy" />
      <div className="home-flower-renderer" ref={host} />
    </div>
    {children}
  </section>
}
