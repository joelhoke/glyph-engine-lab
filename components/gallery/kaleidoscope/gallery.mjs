// Compiled alongside the original studio. Both views start with the same glass pieces.
import { Instrument } from './scene.ts'
import { composition } from './composition.ts'
import { clamp, initialLibrary, limits, parseProject, project } from './study.ts'

const templates = initialLibrary().entries
export const presetCount = templates.length
const controls = ['symmetry', 'rotation', 'palette', 'size', 'refraction', 'tumble', 'glow']

function studyFor(settings) {
  const base = templates.find(entry => entry.id === settings.study).original
  const values = { ...base.values }
  for (const key of controls) values[key] = settings[key]
  const tracks = { ...base.tracks }
  if (tracks.size) {
    // Scale the animated glass without flattening the artist's size keys.
    values.size = base.values.size
    const [min, max] = limits.size
    if (settings.size !== 100) tracks.size = tracks.size.map(key => ({
      ...key, value: clamp(key.value * settings.size / 100, min, max),
    }))
  }
  if (tracks.rotation && settings.rotation !== base.values.rotation) {
    // Moving the barrel shifts the entire turn instead of overriding one frame.
    const offset = settings.rotation - base.values.rotation
    const [min, max] = limits.rotation
    tracks.rotation = tracks.rotation.map(key => ({
      ...key, value: clamp(key.value + offset, min, max),
    }))
  }
  return { ...base, composition: composition(settings.layout), mirrors: settings.mirrors, triangle: settings.triangle, values, tracks }
}

export function createPreview(canvas) {
  const instrument = new Instrument(canvas)
  let study
  return {
    update(settings, camera) {
      study = studyFor(settings)
      // Only the offline thumbnail capture supplies the exported camera track.
      if (camera) study.tracks.camera = camera
    },
    draw(width, height, time) {
      instrument.size(width, height)
      instrument.draw(study, time)
    },
    dispose() { instrument.dispose() },
  }
}

// Only transfer the layout and numeric controls. The editor reconstructs the selected
// wheel locally, validates it and never replaces a visitor's existing edits.
export function openGalleryStudy(library) {
  const params = new URLSearchParams(location.hash.slice(1))
  const study = params.get('study')
  if (!templates.some(entry => entry.id === study)) return
  const layout = params.get('layout') ?? 'single'
  if (!['single', 'side', 'stacked'].includes(layout)) return
  const settings = { study, layout }
  for (const key of ['mirrors', 'triangle', ...controls]) {
    if (!params.has(key)) return
    settings[key] = Number(params.get(key))
  }
  const edit = studyFor(settings)
  const time = Number(params.get('time'))
  try { parseProject(project(edit, time)) } catch { return }
  // The storage codec restores the wheel and composition after the other fields.
  const serialize = ({ pieces, composition, name, ...rest }) => JSON.stringify([rest, composition, pieces])
  const json = serialize(edit)
  const title = edit.name + ' variation'
  let entry = library.entries.find(e =>
    (e.edit.name === edit.name || e.edit.name.startsWith(title)) && serialize(e.edit) === json)
  if (!entry) {
    const used = new Set(library.entries.map(e => e.edit.name))
    edit.name = title
    for (let i = 2; used.has(edit.name); i++) edit.name = title + ' ' + i
    entry = { id: crypto.randomUUID(), original: structuredClone(edit), edit }
    library.entries.push(entry)
  }
  library.current = entry.id
  entry.time = time
  entry.playing = params.get('play') === '1'
  history.replaceState(null, '', location.pathname + location.search)
}
