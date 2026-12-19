import type { PlaygroundEngine } from '../playground/usePlayground'
import { previewUrl, studies } from './studio'

export type Settings = (typeof studies)[number]

interface Preview {
  update(settings: Settings): void
  draw(width: number, height: number, time: number): void
  dispose(): void
}

export async function createEngine(canvas: HTMLCanvasElement, clock: { current: number }): Promise<PlaygroundEngine<Settings>> {
  const { createPreview } = await import(/* webpackIgnore: true */ previewUrl)
  const preview: Preview = createPreview(canvas)
  let dirty = true
  const resize = new ResizeObserver(() => { dirty = true })
  resize.observe(canvas)
  return {
    update(settings) {
      preview.update(settings)
      dirty = true
    },
    render(delta, running) {
      if (!running && !dirty) return
      const { clientWidth: width, clientHeight: height } = canvas
      if (!width || !height) return
      const scale = Math.min(devicePixelRatio, 2, 1600 / Math.max(width, height))
      if (running) clock.current = (clock.current + delta) % 12
      preview.draw(Math.round(width * scale), Math.round(height * scale), clock.current)
      dirty = false
    },
    dispose() {
      resize.disconnect()
      preview.dispose()
    },
  }
}

export function studioHref(settings: Settings, playing: boolean, time: number) {
  const params = new URLSearchParams({ play: playing ? '1' : '0', time: String(time) })
  for (const [key, value] of Object.entries(settings)) {
    if (key !== 'name') params.set(key, String(value))
  }
  return `/assets/gallery/kaleidoscope-studio/index.html#${params}`
}
