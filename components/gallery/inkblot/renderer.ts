import { W, H, HALF, deposits, palettes } from '../../../public/assets/gallery/inkblot-studio/src/core/paper.js'
import type { Drop, History, Study } from '../../../public/assets/gallery/inkblot-studio/src/core/study.js'
import type { PlaygroundEngine } from '../playground/usePlayground'

export function drawTrail(draft: HTMLCanvasElement, drop?: Drop) {
  const ctx = draft.getContext('2d')!
  ctx.clearRect(0, 0, W, H)
  if (!drop) return
  ctx.fillStyle = palettes[drop.palette].wells[drop.ink][1]
  ctx.beginPath()
  for (const { x, y, r } of deposits(drop)) {
    ctx.moveTo(x + r, y)
    ctx.arc(x, y, r, 0, 2 * Math.PI)
  }
  ctx.fill()
}

export function copyLeaf(leaf: HTMLCanvasElement, art: HTMLCanvasElement, sheen: HTMLCanvasElement) {
  const ctx = leaf.getContext('2d')!
  for (const layer of [art, sheen]) ctx.drawImage(layer, HALF, 0, HALF, H, 0, 0, HALF, H)
}

export function createEngine(
  art: HTMLCanvasElement, sheen: HTMLCanvasElement, history: History,
  show: (doc: Study) => void, countdown: (seconds: number) => void, fail: (message: string) => void,
): PlaygroundEngine<Study> {
  const worker = new Worker('/assets/gallery/inkblot-studio/src/worker.js', { type: 'module' })
  let doc: Study
  let revision = 0, deadline = 0, remaining = 0
  const error = () => fail('The ink could not be rendered. Reset the playground to try again.')
  worker.onerror = error
  worker.onmessage = ({ data }) => {
    if (data.id !== revision) return
    if (data.kind === 'error') return error()
    if (data.kind === 'draw') {
      art.getContext('2d')!.putImageData(new ImageData(data.pixels, W, H), 0, 0)
      deadline = data.deadline
      remaining = Math.max(0, Math.ceil(deadline - history.now()))
      countdown(remaining)
      show(doc)
    }
    sheen.getContext('2d')!.putImageData(new ImageData(data.shine, W, H), 0, 0)
  }
  return {
    update(next) {
      doc = next
      deadline = 0
      worker.postMessage({ kind: 'draw', id: ++revision, doc, time: history.now() })
    },
    render() {
      // The paper clock keeps running offscreen. Refresh wet highlights only
      // when a visible second changes, including the last one as the ink dries.
      if (!deadline || !remaining) return
      const time = history.now()
      const left = Math.max(0, Math.ceil(deadline - time))
      if (left === remaining) return
      remaining = left
      countdown(left)
      worker.postMessage({ kind: 'shine', id: revision, time })
    },
    dispose() { worker.terminate() },
  }
}
