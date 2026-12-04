'use client'
import { createContext, useContext } from 'react'
import type { GalleryController } from '@joelhoke/spherical-gallery'
export const GalleryTransitionContext = createContext({
  galleryReady: (_controller: GalleryController | null) => {},
  carouselReady: (_track: HTMLElement | null) => {},
})
export const useGalleryTransition = () => useContext(GalleryTransitionContext)
