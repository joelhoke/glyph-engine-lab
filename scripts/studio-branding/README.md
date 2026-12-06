# Portfolio studio branding

`branding.mjs` owns the eight studio accents, readable theme variants, canonical JH source transforms, and shared icon links. `studios.css` changes interface states only; authored colors and presets remain in each studio's source.

All studio headers use matching 24px horizontal insets, reduced to 16px at widths of 740px and below. Every JH lockup links to the same-origin homepage (`/`) with the accessible name “Joel Hoke home”; local previews therefore return to the local homepage too.

The palette samples the sRGB line from `#8ABAFF` to `#0C5E7D`. Text/control accents are adjusted toward white on dark panels or ink on light panels to reach 4.5:1 contrast. Every studio uses the same monochrome JH mark in a 36px circular badge. Studio names inherit their accent. Export entry points share a 36px button, a 16px download icon, a white label, and consistent states; export handlers and formats remain unchanged. Studio themes and typography remain unchanged.

Generate root icons with `node scripts/studio-branding/generate-icons.mjs`. Paths come from `components/JHMarkPaths.ts`, with a padded viewBox that includes the full J tail. Safari currently ignores SVG favicon theme queries (https://bugs.webkit.org/show_bug.cgi?id=309949), and native checking also showed unreliable selection from media-qualified PNG links. Pages therefore declare one transparent PNG and share `public/assets/branding/favicon.js`, which explicitly selects the appropriate raster on load and system-theme changes. The adaptive SVG remains available as a vector asset. Keep `iconVersion` and the version in `app/layout.tsx` in sync when changing icons.

Every full-studio build helper applies the mark before compilation and calls `finishBranding` after packaging. This installs a content-versioned stylesheet and the root icon links, and removes the old studio favicon. Source transforms fail when their expected anchor changes. Do not edit generated bundles or replace React DOM nodes after render.

Build helpers and required source revisions are listed in `components/gallery/playground/README.md`; each helper documents its arguments. Neon Trip now uses `components/gallery/neon/build-full-studio.mjs`; DarkWater uses `components/gallery/darkwater/build-full-studio.mjs`. Both preserve the previously pinned revisions. Build in temporary directories and leave upstream projects unchanged.

For isolated build dependencies used by Loonz, Neon Trip, Gradient Bands, and DarkWater:

```sh
npm install --prefix /private/tmp/jh-branding-deps vite@8.0.13 @tailwindcss/postcss@4.2.1 tailwindcss@4.2.1 react@19.2.6 react-dom@19.2.6 scheduler@0.27.0 lucide-react@1.31.0 poly2tri@1.5.0 three@0.183.2 esbuild@0.28.0 @fontsource-variable/dm-sans@5.3.0 @fontsource-variable/manrope@5.3.0
```

For CSS-only edits, regenerate branding without recompiling renderers:

```sh
node --input-type=module -e "import {root,studios,finishBranding} from './scripts/studio-branding/branding.mjs'; for(const s of studios) await finishBranding(s.id,root+'public/assets/gallery/'+(s.id==='gradient-studio'?s.id:s.id+'-studio'));"
```

Review all eight editors at desktop and narrow sizes, active controls and keyboard focus, and the actual Safari tab icon in both appearances. The standalone projects and hosted Sites are not updated by these helpers.
