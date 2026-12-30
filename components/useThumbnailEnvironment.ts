'use client'

import { useSyncExternalStore } from 'react'

// A looping carousel mounts many copies. Fan out one browser event rather
// than giving every thumbnail its own media-query and visibility listener.
const listeners = new Set<() => void>()
let motion: MediaQueryList | undefined
let light: MediaQueryList | undefined
const notify = () => { for (const listener of listeners) listener() }
const subscribe = (listener: () => void) => {
  if (!listeners.size) {
    motion = matchMedia('(prefers-reduced-motion: reduce)')
    light = matchMedia('(prefers-color-scheme: light)')
    motion.addEventListener('change', notify)
    light.addEventListener('change', notify)
    document.addEventListener('visibilitychange', notify)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      motion?.removeEventListener('change', notify)
      light?.removeEventListener('change', notify)
      document.removeEventListener('visibilitychange', notify)
      motion = undefined
      light = undefined
    }
  }
}
const snapshot = () => (motion?.matches ? 0 : 1) | (document.hidden ? 0 : 2) | (light?.matches ? 4 : 0)
const serverSnapshot = () => 2

export function useThumbnailEnvironment() {
  const flags = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  return { motion: Boolean(flags & 1), pageVisible: Boolean(flags & 2), light: Boolean(flags & 4) }
}

const thumbnails = new Map<Element, (visible: boolean) => void>()
let observer: IntersectionObserver | undefined

export function observeThumbnail(node: Element, update: (visible: boolean) => void) {
  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) thumbnails.get(entry.target)?.(entry.isIntersecting)
  })
  thumbnails.set(node, update)
  observer.observe(node)
  return () => {
    observer?.unobserve(node)
    thumbnails.delete(node)
    if (!thumbnails.size) { observer?.disconnect(); observer = undefined }
  }
}
