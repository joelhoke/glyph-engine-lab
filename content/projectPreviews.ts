/** Public promotional media only. Never resolve protected prototype bundles here. */
export type ProjectPreview = { poster: string; video?: string; darkPoster?: string; darkVideo?: string }
const clip = (name: string) => `/assets/gallery/previews/${name}.mp4?v=3`
const poster = (name: string) => `/assets/gallery/previews/${name}.webp?v=3`
const preview = (name: string): ProjectPreview => ({ poster: poster(name), video: clip(name) })
const playgroundPreview = (name: string): ProjectPreview => ({
  poster: `/assets/gallery/${name}.webp?v=3`, darkPoster: `/assets/gallery/${name}-dark.webp?v=3`,
  video: clip(name), darkVideo: clip(`${name}-dark`),
})

export const PROJECT_PREVIEWS: Record<string, ProjectPreview> = {
  '/gallery/vibe': {
    poster: '/assets/gallery/vibe.webp?v=8e127eb6a26c',
    darkPoster: '/assets/gallery/vibe-dark.webp?v=a9cf3bc2efc0',
    video: '/assets/gallery/previews/vibe.mp4?v=ad017b78f8b0',
    darkVideo: '/assets/gallery/previews/vibe-dark.mp4?v=885333595500',
  },
  '/gallery/optix': {
    poster: '/assets/gallery/optix.webp?v=42b92d25f31a',
    darkPoster: '/assets/gallery/optix-dark.webp?v=ffa06a0b67b8',
    video: '/assets/gallery/previews/optix.mp4?v=292156997a87',
    darkVideo: '/assets/gallery/previews/optix-dark.mp4?v=494307913577',
  },
  '/gallery/inkblot': {
    poster: '/assets/gallery/inkblot.webp?v=0b7ccd5b6733',
    darkPoster: '/assets/gallery/inkblot-dark.webp?v=b0421a0dee46',
    video: '/assets/gallery/previews/inkblot.mp4?v=ac8b42b22b52',
    darkVideo: '/assets/gallery/previews/inkblot-dark.mp4?v=e9afa3841935',
  },
  '/gallery/fruitly': {
    poster: '/assets/gallery/fruitly.webp?v=8e271a34ebe6',
    darkPoster: '/assets/gallery/fruitly-dark.webp?v=fd2ba44aa5db',
    video: '/assets/gallery/previews/fruitly.mp4?v=a6f898d5da07',
    darkVideo: '/assets/gallery/previews/fruitly-dark.mp4?v=b95eb7d0c5aa',
  },
  '/gallery/blox': {
    poster: '/assets/gallery/blox.webp?v=6d3c4d8d7669',
    darkPoster: '/assets/gallery/blox-dark.webp?v=194843d3218b',
    video: '/assets/gallery/previews/blox.mp4?v=2b129f626737',
    darkVideo: '/assets/gallery/previews/blox-dark.mp4?v=5d8f3c3d4c72',
  },
  '/gallery/kaleidoscope': {
    poster: '/assets/gallery/kaleidoscope.webp?v=21673760862c',
    darkPoster: '/assets/gallery/kaleidoscope-dark.webp?v=0bd09be83c3c',
    video: '/assets/gallery/previews/kaleidoscope.mp4?v=6306dd823fe2',
    darkVideo: '/assets/gallery/previews/kaleidoscope-dark.mp4?v=427ed12d2774',
  },
  '/gallery/treely': {
    poster: '/assets/gallery/treely.webp?v=1aacbaf524e8',
    darkPoster: '/assets/gallery/treely-dark.webp?v=997d6622e38e',
    video: '/assets/gallery/previews/treely.mp4?v=7e2d81aba6f9',
    darkVideo: '/assets/gallery/previews/treely-dark.mp4?v=97c56f0db8c9',
  },
  '/gallery/jh-through-the-decades': {
    poster: '/assets/gallery/jh-through-the-decades.webp?v=e4daab75bd52',
    video: '/assets/gallery/previews/jh-through-the-decades.mp4?v=fcc91533d486',
  },
  '/gallery/tunneltecture': {
    poster: '/assets/gallery/tunneltecture.webp?v=6dd987bcbc31',
    darkPoster: '/assets/gallery/tunneltecture-dark.webp?v=4bf5e7770d65',
    video: '/assets/gallery/previews/tunneltecture.mp4?v=456817ed80a3',
    darkVideo: '/assets/gallery/previews/tunneltecture-dark.mp4?v=33bc4756a1bf',
  },
  '/gallery/gradient-studio': { poster: '/assets/gallery/gradient-studio.webp?v=05a5914ccfe7', video: '/assets/gallery/previews/gradient-studio.mp4?v=7448814596c8' },
  '/gallery/pettyshetty': {
    poster: '/assets/gallery/pettyshetty.webp',
    video: '/assets/gallery/previews/pettyshetty.mp4?v=02c508240653',
  },
  '/gallery/neon-sign': {
    poster: '/assets/gallery/neon-sign.webp?v=f1b149c216f1', darkPoster: '/assets/gallery/neon-sign-dark.webp?v=1ad1c093d6c5',
    video: '/assets/gallery/previews/neon-sign.mp4?v=99d67b32b1d3', darkVideo: '/assets/gallery/previews/neon-sign-dark.mp4?v=f5510d164882',
  },
  '/gallery/particle-flow': {
    poster: '/assets/gallery/particle-flow.webp?v=331ee7285e39',
    darkPoster: '/assets/gallery/particle-flow-dark.webp?v=35b206a970df',
    video: '/assets/gallery/previews/particle-flow.mp4?v=f5bb4f3b1b2c',
    darkVideo: '/assets/gallery/previews/particle-flow-dark.mp4?v=fb1fc1f2c859',
  },
  '/gallery/neon-trip': playgroundPreview('neon-trip'),
  '/gallery/loonz': {
    poster: '/assets/gallery/loonz.webp?v=ff2b5e0dfd68',
    darkPoster: '/assets/gallery/loonz-dark.webp?v=1a60381a4e2a',
    video: '/assets/gallery/previews/loonz.mp4?v=0861703e84fb',
    darkVideo: '/assets/gallery/previews/loonz-dark.mp4?v=087781ffc14e',
  },
  '/gallery/darkwater': playgroundPreview('darkwater'),
  '/gallery/gradient-bands': playgroundPreview('gradient-bands'),
  '/gallery/cars': { ...preview('cars'), darkPoster: poster('cars-dark'), darkVideo: clip('cars-dark') },
  '/p/joelops/demo': {
    ...preview('global-operations-demo'),
    darkPoster: poster('global-operations-demo-dark'), darkVideo: clip('global-operations-demo-dark'),
  },
  '/gallery/three-gradient': preview('three-gradient'),
  '/gallery/droplet': { poster: poster('droplet'), video: clip('droplet-gameplay') },
  '/p/type-lab/orbit-toy': preview('orbit-toy'),
  '/p/type-lab/glass-playground': preview('glass-playground'),
  '/p/type-lab/logo-studio': preview('logo-studio'),
  '/p/golden-age-collectables/mild': preview('golden-age-mild'),
  '/p/golden-age-collectables/medium': preview('golden-age-medium'),
}

/** Source aliases cover collection cards whose destination is the parent collection. */
export function getProjectPreview(href?: string, source?: string): ProjectPreview | undefined {
  const path = href?.split(/[?#]/)[0].replace(/\/$/, '')
  if (path && PROJECT_PREVIEWS[path]) return PROJECT_PREVIEWS[path]
  const asset = source?.split('?')[0]
  if (asset === '/assets/gallery/vehicle-playground.webp' || asset?.endsWith('/previews/cars.webp')) return PROJECT_PREVIEWS['/gallery/cars']
  if (asset === '/assets/work/global-operations-thumbnail.webp' || asset?.endsWith('/previews/global-operations-demo.webp')) return PROJECT_PREVIEWS['/p/joelops/demo']
  return undefined
}
