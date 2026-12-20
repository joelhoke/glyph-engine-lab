import type { RefObject } from 'react'
import type { Edit, Painting } from '../../../public/assets/gallery/blox-studio/painting.js'
import type { PlaygroundEngine } from '../playground/usePlayground'

export async function createEngine(canvas: HTMLCanvasElement, live: RefObject<Edit | null>): Promise<PlaygroundEngine<Painting>> {
  const { Renderer } = await import('../../../public/assets/gallery/blox-studio/render.js')
  const renderer = new Renderer()
  let doc: Painting
  let dirty = true
  let previous: Edit | null = null
  let samples = 0
  const observer = new ResizeObserver(() => { dirty = true })
  observer.observe(canvas)
  return {
    update(painting) {
      doc = painting
      dirty = true
    },
    render() {
      // Brush paths accumulate points in place until pointerup. Draw once per
      // changed frame and let the studio reuse its coverage of earlier samples.
      const op = live.current
      const count = op && 'pts' in op ? op.pts.length : 0
      if (!dirty && op === previous && count === samples) return
      const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2))
      if (!size) return
      renderer.render(canvas, doc, Math.min(size, 1800), op)
      previous = op
      samples = count
      dirty = false
    },
    dispose() {
      observer.disconnect()
      renderer.reset()
    },
  }
}
