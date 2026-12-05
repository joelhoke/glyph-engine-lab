'use client'

import { useSyncExternalStore } from 'react'

// A looping carousel mounts many copies. Fan out one browser event rather
// than giving every thumbnail its own media-query and visibility listener.
const listeners = new Set<() => void>()
let motion: MediaQueryList | undefined
const notify = () => { for (const listener of listeners) listener() }
const subscribe = (listener: () => void) => {
  if (!listeners.size) {
    motion = matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', notify)
    document.addEventListener('visibilitychange', notify)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      motion?.removeEventListener('change', notify)
      document.removeEventListener('visibilitychange', notify)
      motion = undefined
    }
  }
}
const snapshot = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1) | (document.hidden ? 0 : 2)
const serverSnapshot = () => 2

export function useThumbnailEnvironment() {
  const flags = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  return { motion: Boolean(flags & 1), pageVisible: Boolean(flags & 2) }
}
