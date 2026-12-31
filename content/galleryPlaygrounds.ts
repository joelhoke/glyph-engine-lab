import type { HomeGalleryProject } from '../components/home/galleryProjects'

/** Public, site-native playgrounds shared by the gallery and homepage carousel. */
export const GALLERY_PLAYGROUNDS: HomeGalleryProject[] = [{
  id: 'three-gradient',
  publishedAt: '2026-11-02',
  title: 'Three.Gradient',
  collection: 'Interactive playgrounds',
  summary: 'Paint a morphing flower with color. Explore gradients and animate with time or your scroll.',
  href: '/gallery/three-gradient',
  thumbnail: '/assets/home/flower/plumeria.webp',
  requiresPassword: false,
}, ...[
  { id: 'vibe', publishedAt: '2026-12-30', title: 'Vibe', summary: 'Turn an image into moving type. Paint over the letters, send ripples through them, or play the shapes as sound.' },
  { id: 'optix', publishedAt: '2026-12-27', title: 'Optix', summary: 'Find a bird in moving grain. Pause to make it disappear, then stir the colors and watch it fly again.' },
  { id: 'inkblot', publishedAt: '2026-12-24', title: 'Inkblot', summary: 'Drop ink on paper, fold it, and see what takes shape. Press longer to spread the color.' },
  { id: 'blox', publishedAt: '2026-12-19', title: 'Blox', summary: 'Paint translucent blocks over soft washes of color. Pick a new palette to recolor the whole piece.' },
  { id: 'kaleidoscope', publishedAt: '2026-12-19', title: 'Kaleidoscope', summary: 'Turn the barrel to shift the glass. Change the mirror angle and watch a new pattern take shape.' },
  { id: 'tunneltecture', publishedAt: '2026-12-10', title: 'Tunneltecture', summary: 'Build a passage from cut limestone panels. Orbit the structure or look through its entrance.' },
  { id: 'gradient-studio', publishedAt: '2026-12-05', title: 'Gradient Studio', summary: 'Stir a field of color, shape a gradient, and take its motion into your next project.' },
  { id: 'neon-sign', publishedAt: '2026-12-04', title: 'Neon Sign', summary: 'Draw a tube, add your words, and bring a custom neon sign to light.' },
  { id: 'particle-flow', publishedAt: '2026-12-02', title: 'Particle Flow', summary: 'Pull particles toward your pointer or push them away. Watch the mesh gradient follow their motion.' },
  { id: 'neon-trip', publishedAt: '2026-11-20', title: 'Neon Trip', summary: 'Shape luminous color. Explore glowing forms, type, and animated light.' },
  { id: 'loonz', publishedAt: '2026-11-20', title: 'Loonz', summary: 'Draw an outline and release to inflate a foil balloon. Grab it and give it a toss.' },
  { id: 'darkwater', publishedAt: '2026-11-20', title: 'DarkWater', summary: 'Drop shapes into moving water and light them from different angles.' },
  { id: 'gradient-bands', publishedAt: '2026-11-20', title: 'Gradient Bands', summary: 'Draw your own ribbons of color and watch them drift across the canvas.' },
].map(project => ({
  ...project,
  collection: 'Interactive playgrounds',
  href: `/gallery/${project.id}`,
  thumbnail: `/assets/gallery/${project.id}.webp`,
  requiresPassword: false,
}))]
