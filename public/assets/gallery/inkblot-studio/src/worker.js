import { Replay } from './core/sheet.js'
import { compose, render, sheen } from './core/render.js'

const replay = new Replay()
let surface, rev
self.onmessage = ({ data }) => {
  const { kind, id, time } = data
  try {
    if (kind === 'draw') {
      const sheet = replay.restore(data.doc)
      surface = compose(sheet, data.doc.palette)
      rev = id
      const pixels = render(surface),
        shine = sheen(surface, time)
      self.postMessage({ kind, id, pixels, shine, deadline: surface.deadline }, [
        pixels.buffer,
        shine.buffer,
      ])
    } else if (kind === 'shine' && id === rev) {
      const shine = sheen(surface, time)
      self.postMessage({ kind, id, shine }, [shine.buffer])
    } else if (kind === 'png') {
      const pixels = render(surface, 3, time)
      self.postMessage({ kind, id, pixels }, [pixels.buffer])
    }
  } catch (e) {
    self.postMessage({ kind: 'error', id, reason: e.message })
  }
}
