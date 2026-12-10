# Gallery playgrounds

The gallery and homepage carousel both use `components/gallery/galleryCatalog.ts`,
which combines `content/galleryPlaygrounds.ts`, `content/galleryHighlights.ts`,
listed prototypes, and monthly recaps. Add a project to its source once; both
views include it on the next build/deploy. Every entry requires `publishedAt`
(`YYYY-MM-DD`, the first gallery publication date). Both views sort newest first;
same-day entries retain source order. Keep dates unchanged when editing existing
projects. Historical dates come from their first repository additions. The
prototype scaffolder fills in today's UTC date automatically. Invalid or missing
dates fail the build. Visitor-saved community creations remain in the gallery.

Each playground has a static page under `app/gallery/` and a client component
under `components/gallery/`. Their renderers run locally in the portfolio.

`Controls.tsx` provides palette inputs, ranges, choice buttons, selects, and
playback/reset. Use `ActionButton` for an icon with a visible action label and
the `icon` prop on `SelectControl` for option icons. Groups of up to four choices display as buttons. Neon Trip also
uses buttons for its six shapes. Three.Gradient shares the controls and CSS.
`useUndoHistory.ts` tracks visitor edits to the playgrounds.
The Undo button and Cmd/Ctrl+Z reverse one completed edit at a time. A slider
drag or typing session takes one step. Reset starts a fresh history.
`PlaygroundShell.tsx` gives the playgrounds the existing heading, artwork,
control panel, and footer arrangement. `usePlayground.ts` owns lazy renderer
initialization, visibility, reduced-motion preferences, resets, and disposal.
The shared loop drives the Loonz renderer. Its physics runs in a worker.

## Sources

The simplified playgrounds use `FullStudioLink` beneath the canvas, through
`Preview`'s `studioHref` prop or alongside the Three.Gradient timeline.
**Open full studio** opens each browser editor in a separate tab from
the project page or gallery dialog. The studio builds live under
`public/assets/gallery/<slug>-studio/` and load when the visitor follows the link.

| Project | Source revision |
| --- | --- |
| Tunneltecture | `joelhoke/tunneltecture`, `e6572b6689dae0b6e7ac4b108655902254ea5c67` |
| Three.Gradient | `joelhoke/Three.Gradient`, `f3f105e45564f5083cef99d7299aadf153ce5917` |
| Neon Trip | Private Site `neon-shape-studio`, `bc4365ec82ccc91c1a2e072f14c9f6e12fb2909e` |
| Loonz | Private Site `loonz-air-studio`, `ab92b396bc4957fbad6a45a13595de855a3310dc` |
| DarkWater | `joelhoke/DarkWater`, `0d207080ebb992e98d30d10369bd7b0243301ae9` |
| Gradient Bands | `joelhoke/aurora-bands`, `d82d105c92c33ffafb293cdd2261b7927002cf9d` |
| Particle Flow | `joelhoke/particle-flow`, `d95becbd1fc6d1608368e0c0f87d77eec99fe862` |

Tunneltecture shares its geometry and on-demand viewer between the playground and full editor. Run `node components/gallery/tunneltecture/build-studio.mjs <checkout>` with the pinned checkout and its locked dependencies installed. The playground follows the system appearance. The full editor also offers a saved Light or Dark preference. Regenerate both posters and seven-second zoom loops with `node scripts/capture-tunneltecture.mjs <checkout>`, then update their SHA-256 revisions in `content/projectPreviews.ts`.

DarkWater's original MIT license and third-party notices live in its `engine/`
directory. Loonz uses the same `poly2tri` dependency for polygon triangulation.
Neon Trip credits [TatsuyaM](https://x.com/tatsuyabot/status/2119268136855962042) for inspiration.

## Small edits

Full studio logos, name accents, export entry buttons, and favicons use the shared
portfolio branding build adapters. See `scripts/studio-branding/README.md` for
palette settings, regeneration, and the pinned Neon Trip/DarkWater build helpers.

- Gallery titles, summaries, order, and image paths: `content/galleryPlaygrounds.ts`.
- Shared spacing, breakpoint, artwork height: `playground.module.css`. Desktop
  controls are 20rem wide; the single-column layout begins below 768px.
- Neon colors, motion, and shape defaults: `neon/renderer.ts`, `neonDefaults`.
  Speed is 0.7, a multiplier of elapsed seconds; raising it makes light move faster.
- Loonz's starting composition: `loonz/engine/scene.ts`, `defaultScene()`.
  Drift defaults to 0.55 on a 0–1 scale. The 12-balloon cap comes from the original
  physics budget (`engine/types.ts`) and is also enforced by the UI. The full
  studio opens with seven balloons and shares its foil colors with the gallery
  through `loonz/engine/colors.ts`. Run `loonz/build-full-studio.mjs` with the
  source checkout and build dependencies to apply `loonz/full-studio.patch` and
  regenerate the public editor. Each studio rebuild script lists its inputs.
- DarkWater defaults: `darkwater/DarkWaterPlayground.tsx`. Wave strength 0.65
  controls displacement; speed 0.7 scales simulation time. The adapter uses
  caustic quality 256 and CSS-pixel resolution to bound GPU cost in the gallery.
- Band presets: `gradient-bands/bands.ts`. Width is in the original 1200×800
  scene coordinates. The gallery limits compositions to 12 bands (a chosen UI
  budget, not an engine limit); adjust both the renderer guard and user hint.
- Particle Flow starts on Vortex with Attract. Both pointer tools use strength
  6.4 out of 8 and radius 3.2 out of 4. **Follow formation** moves the mesh
  with the particles. **Stir + ripple** enables both stirring and the ripple
  layer in the original renderer. Visitors can choose a solid, linear, radial,
  or mesh background and edit its colors beside the particle swatches.
  Randomize uses the studio's generator and keeps the selected palette, pointer
  force, and fill. Adjust the gallery defaults in `particle-flow/studies.ts`.
  The Ladder, Triforce, and TwistedRibs settings in `particle-flow/presets/`
  were exported from Joel's saved studio collection. `triforce-v2.json` is the
  second saved entry named Triforce.
  The playground and full editor share one renderer bundle. To regenerate it
  and the editor, run `node components/gallery/particle-flow/build-studio.mjs <checkout>`
  with the pinned source checkout and its dependencies installed.

For example, changing DarkWater's default speed from `0.7` to `0.4` slows waves
and ripples together, while its 0–2 speed slider still permits faster playback.
Keep geometry and physics changes in their engines rather than the shared UI.

## Verification and preview

Run `npm run build`, then `wrangler pages dev out --port 8788`.
Run `node scripts/verify-gallery-playgrounds.cjs` for desktop interactions,
drawing, palette edits, reset, mobile overflow, and reduced-motion checks.
The script uses installed Chrome (`CHROME_PATH` can override its executable)
and saves screenshots under `/tmp/jh-gallery-qa`.
Existing flower and carousel checks are `scripts/verify-gradient-playground.js`
and `scripts/verify-gallery-loop.js`.

Rebuild after edits so Pages serves the current export from `out/`. The themed
playgrounds have light and dark WebP thumbnails in `public/assets/gallery`
and matching H.264 hover recordings in its `previews/` directory.
Review locally before committing or pushing, as required by this repository.
