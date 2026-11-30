import type { HomeGalleryProject } from '../components/home/galleryProjects'

export const PETTYSHETTY = {
  id: 'pettyshetty', title: 'PettyShetty', collection: 'Games',
  summary: 'Flip an Xbox controller and catch it on the can to build your streak.',
  href: '/gallery/pettyshetty', embedHref: '/play/pettyshetty/', thumbnail: '/assets/gallery/pettyshetty.webp',
  reel: {
    id: 'pettyshetty-highlight', kind: 'video', width: 720, height: 1280,
    src: '/assets/gallery/pettyshetty/highlight.mp4', poster: '/assets/gallery/pettyshetty/highlight.webp',
    captionsSrc: '/assets/gallery/pettyshetty/highlight.en.vtt', alt: 'PettyShetty highlight reel',
    transcript: 'Controller flips build to a ten-catch streak. “That’s it!” “There it is!” “Wow!” “Let’s go!” See the man, BE the man.',
    captionAction: { href: 'https://www.tiktok.com/@idiosarcasm/video/7713720484809936141', label: 'Watch on TikTok' },
  },
  requiresPassword: false, action: 'Open game',
} satisfies HomeGalleryProject & { action: string }

/** Shared by the Gallery index and the homepage carousel. */
export const GALLERY_HIGHLIGHTS: (HomeGalleryProject & { action: string })[] = [
  PETTYSHETTY,
  {
    id: 'droplet', title: 'Droplet', collection: 'Games',
    summary: 'A little water, a whole world to explore. Guide your droplet through water worlds in Campaign or Endurance.',
    href: '/gallery/droplet', thumbnail: '/assets/gallery/droplet-home.webp',
    requiresPassword: false, action: 'Explore the preview →',
  },
  {
    id: 'cars', title: 'Vehicle playground', collection: 'Interactive 3D',
    summary: 'Take a closer look at the 4Runner and McLaren MP4/5. Turn them around, change the light, and explore the details.',
    href: '/gallery/cars', thumbnail: '/assets/gallery/vehicle-playground.webp',
    requiresPassword: false, action: 'Explore the playground →',
  },
]
