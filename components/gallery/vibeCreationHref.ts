/** Open an archived composition in the full Vibe editor. */
export function vibeCreationHref(id: string) {
  return `/gallery/vibe?memento=${encodeURIComponent(id)}`
}
