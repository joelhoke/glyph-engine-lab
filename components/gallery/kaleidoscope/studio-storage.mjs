// Each gallery launch opens another tab. The studio normally writes the entire
// library on pagehide, so an older tab could silently undo a newer tab's work.
import { loadLibrary as read, saveLibrary as write, savePosition as seek, store } from './storage.ts'
import { initialLibrary } from './study.ts'
import { previousStudies } from './previous-studies.mjs'

let lastWrite, baseline
const parts = ({ pieces, composition, ...rest }) => [rest, composition, pieces]
const version = ({ original, edit }) => JSON.stringify([parts(original), parts(edit)])
const snapshot = library => new Map(library.entries.map(entry => [entry.id, version(entry)]))

// Trigonometry in a generated wheel can differ in the last few digits across
// browsers. Round only for recognizing factory settings, never for storage.
const fingerprint = study => JSON.stringify(parts(study), (_, value) =>
  typeof value === 'number' ? Number(value.toFixed(10)) : value)

function readLibrary() {
  const saved = read()
  if (!saved.entries.some(e => e.id === 'twin')) return saved
  const updated = initialLibrary()
  const entries = new Map(updated.entries.map(e => [e.id, e]))
  const previous = previousStudies(updated.entries[0].original)
  for (const entry of saved.entries) {
    const { id } = entry
    const old = previous[id]
    if (old && fingerprint(entry.original) === fingerprint(old) && fingerprint(entry.edit) === fingerprint(old)) continue
    // Keep customized copies alongside the new defaults, including saved edits.
    if (old) entry.id = 'previous-' + id
    if (saved.current === id) updated.current = entry.id
    entries.set(entry.id, entry)
  }
  updated.entries = [...entries.values()]
  return updated
}

export function loadLibrary() {
  lastWrite = localStorage.getItem(store)
  const library = readLibrary()
  baseline = snapshot(library)
  return library
}

export function savePosition(library) {
  if (lastWrite === localStorage.getItem(store)) seek(library)
}

export function saveLibrary(library) {
  const local = snapshot(library)
  if (lastWrite === localStorage.getItem(store)) {
    write(library)
    lastWrite = localStorage.getItem(store)
  } else {
    // Keep comparing against this tab's last edits once the libraries diverge.
    const changed = library.entries.filter(e => local.get(e.id) !== baseline.get(e.id))
    const deleted = [...baseline.keys()].filter(id => !local.has(id))
    if (!changed.length && !deleted.length) return
    const latest = readLibrary()
    const entries = new Map(latest.entries.map(entry => [entry.id, entry]))
    const remote = snapshot(latest)
    for (const id of deleted) if (baseline.get(id) === remote.get(id)) entries.delete(id)
    for (const entry of changed) {
      // Simultaneous edits to one study become independent versions.
      if (remote.get(entry.id) !== baseline.get(entry.id) && remote.get(entry.id) !== local.get(entry.id)) {
        const id = crypto.randomUUID()
        if (library.current === entry.id) library.current = id
        local.set(id, local.get(entry.id))
        local.delete(entry.id)
        entry.id = id
      }
      entries.set(entry.id, entry)
    }
    write({ entries: [...entries.values()], current: entries.has(library.current) ? library.current : latest.current })
  }
  baseline = local
}
