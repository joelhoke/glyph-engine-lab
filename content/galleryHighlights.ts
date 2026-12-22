import type { HomeGalleryProject } from '../components/home/galleryProjects'

const highlightPostId = '7713720484809936141'

export const PETTYSHETTY = {
  id: 'pettyshetty', title: 'PettyShetty', collection: 'Games',
  publishedAt: '2026-11-29',
  summary: 'Flip an Xbox controller and catch it on the can to build your streak.',
  href: '/gallery/pettyshetty', embedHref: '/play/pettyshetty/', thumbnail: '/assets/gallery/pettyshetty.webp',
  reel: {
    href: `https://www.tiktok.com/@idiosarcasm/video/${highlightPostId}`,
    embedHref: `https://www.tiktok.com/player/v1/${highlightPostId}?autoplay=1&rel=0`,
  },
  requiresPassword: false, action: 'Open game',
} satisfies HomeGalleryProject & { action: string }

/** Shared by the Gallery index and the homepage carousel. */
export const GALLERY_HIGHLIGHTS: (HomeGalleryProject & { action: string })[] = [
  {
    id: 'fruitly', title: 'Fruitly', collection: 'Botanical studio',
    category: 'Botanical studio', publishedAt: '2026-12-22',
    summary: 'Watch a blossom become an apple, then slice it open to find the seeds. Explore 167 fruit and cone studies in 3D.',
    href: '/gallery/fruitly', thumbnail: '/assets/gallery/fruitly.webp',
    requiresPassword: false, action: 'Open the studio',
  },
  {
    id: 'treely', title: 'Treely', collection: 'Interactive atlas',
    category: 'Interactive atlas', publishedAt: '2026-12-14',
    summary: 'Explore 160 tree species on a globe, watch them grow through the seasons, and cut open fruits and cones to see the seeds inside.',
    href: '/gallery/treely', thumbnail: '/assets/gallery/treely.webp',
    requiresPassword: false, action: 'Explore the atlas',
  },
  {
    id: 'jh-through-the-decades', title: 'JH through the decades', collection: 'Identity design',
    category: 'Identity design', publishedAt: '2026-12-14',
    summary: 'See how my initials might have looked in each decade from the 1900s to the 2020s. Compare them with my original logo.',
    href: '/gallery/jh-through-the-decades', thumbnail: '/assets/gallery/jh-through-the-decades.webp',
    requiresPassword: false, action: 'Explore the logos',
  },
  PETTYSHETTY,
  {
    id: 'droplet', title: 'Droplet', collection: 'Games',
    publishedAt: '2026-10-26',
    summary: 'A little water, a whole world to explore. Guide your droplet through water worlds in Campaign or Endurance.',
    href: '/gallery/droplet', thumbnail: '/assets/gallery/droplet-home.webp',
    requiresPassword: false, action: 'Explore the preview →',
  },
  {
    id: 'cars', title: 'Vehicle playground', collection: 'Interactive 3D',
    publishedAt: '2026-10-26',
    summary: 'Take a closer look at the 4Runner and McLaren MP4/5. Turn them around, change the light, and explore the details.',
    href: '/gallery/cars', thumbnail: '/assets/gallery/vehicle-playground.webp',
    requiresPassword: false, action: 'Explore the playground →',
  },
]
