// Fragments travel with a normal new-tab link without sending the artwork to
// the server or writing to the editor's autosave from the preview.
export function withStudioState(href: string, state: object) {
  return href + '#gallery=' + encodeURIComponent(JSON.stringify(state))
}

// Bundled into the standalone editors by their build adapters. Each editor
// validates its own document before using it instead of the normal startup.
export function readGallery<T>(parse: (value: any) => T | null): T | null {
  const raw = new URLSearchParams(location.hash.slice(1)).get('gallery')
  if (!raw || raw.length > 2_000_000) return null
  try {
    const state = parse(JSON.parse(raw))
    if (state) history.replaceState(history.state, '', location.pathname + location.search)
    return state
  } catch {
    return null
  }
}
