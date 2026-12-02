export type HighlightSource = { src: string; poster: string; width: number; height: number }
export type HomeHighlight = {
  id: string
  /** First gallery publication date (YYYY-MM-DD), not the month covered. */
  publishedAt: string
  title: string
  caption: string
  media: 'video' | 'image'
  alt: string
  sources: { landscape: HighlightSource; portrait: HighlightSource }
  destination?: { href: string; label: string }
}

/** Ordered features. Navigation appears automatically when there is more than one. */
export const HOME_HIGHLIGHTS: HomeHighlight[] = [{
  id: 'november-2026',
  publishedAt: '2026-12-02',
  title: 'November, by design.',
  caption: 'November 2026 · Monthly recap.',
  media: 'video',
  alt: 'A 75-second visual recap of Joel’s November experiments, useful tools, and a little play.',
  sources: {
    landscape: { src: '/assets/home/highlights/november-2026-landscape.mp4', poster: '/assets/home/highlights/november-2026-landscape.webp', width: 1920, height: 1080 },
    portrait: { src: '/assets/home/highlights/november-2026-portrait.mp4', poster: '/assets/home/highlights/november-2026-portrait.webp', width: 1080, height: 1920 },
  },
}, {
  id: 'october-2026',
  publishedAt: '2026-11-02',
  title: 'October, by design.',
  caption: 'October 2026 · Monthly recap.',
  media: 'video',
  alt: 'A 75-second visual recap of Joel’s October design projects and experiments.',
  sources: {
    landscape: { src: '/assets/home/highlights/october-2026-landscape.mp4', poster: '/assets/home/highlights/october-2026-landscape.webp', width: 1920, height: 1080 },
    portrait: { src: '/assets/home/highlights/october-2026-portrait.mp4', poster: '/assets/home/highlights/october-2026-portrait.webp', width: 1080, height: 1920 },
  },
}]
