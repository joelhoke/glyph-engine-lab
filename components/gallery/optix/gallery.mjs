// Built alongside the original Optix client. Only expose preset artwork in shared links.
import { collection, newProject, palettes, readProject } from './model.ts'
import { Playback } from './engine/playback.ts'
export { drawArt, aspectOf } from './engine/art.ts'

export const subjects = ['flight', 'swim', 'dog', 'horse', 'sphere', 'bloom']

function project({ subject, palette, grain, duration, scatter, contrast, interaction }) {
  if (!subjects.includes(subject) || !Number.isInteger(palette)) throw Error('Invalid Optix study')
  const p = newProject(subject)
  // Use the timings from the artist's Flight and Swim examples.
  if (subject === 'flight') Object.assign(p.layers[0], { amount: 14, cycles: 2, beats: 3 })
  if (subject === 'swim') Object.assign(p.layers[0], { amount: 17, beats: 5 })
  return readProject({
    ...p, title: collection[subject].title, palette: palettes[palette],
    grain, duration, scatter, contrast, interaction,
  })
}

export function createPreview(canvas, initial, toggle, fail) {
  // Playback sizes its drawing buffer before each resize redraw. Use that
  // aspect for subject placement without changing the editable studio project.
  const preview = settings => ({
    ...project(settings),
    get ratio() { return `${canvas.width}:${canvas.height}` },
  })
  const live = new Playback(canvas, preview(initial), [])
  live.onClick = toggle
  live.onError = fail
  return {
    update(settings) { live.update(preview(settings), [], settings.reveal) },
    seek(seconds) { live.seek(seconds) },
    play(on) { live.play(on) },
    dispose() { live.dispose() },
  }
}

export function galleryStudy() {
  const params = new URLSearchParams(location.hash.slice(1))
  if (!params.has('gallery')) return
  try {
    const study = project(JSON.parse(params.get('gallery')))
    // A refresh should reopen the autosave instead of creating a duplicate.
    history.replaceState(null, '', location.pathname + location.search)
    return { study, paused: params.get('paused') === '1', guide: params.get('guide') === '1' }
  } catch {
    // Invalid links fall back to the studio's own project library.
  }
}
