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

The gallery dialog, homepage dialog, and project page use the same playground.
When a visitor edits a preview, pass the current artwork and controls to the
studio. Use `withStudioState` for URL fragments and a `studioHref` callback
when a camera, timeline, or physics simulation can change between renders.
Gradient Studio and Neon Sign keep large artwork in their existing IndexedDB
handoffs and use the fragment for controls.

Each editor validates the incoming state before using it. Single-project
editors with a local draft keep that draft until the visitor edits the imported
project. The build helpers apply the editor-specific `handoff.patch` files
to temporary copies via `scripts/studio-handoff.mjs`. Rebuild the corresponding
public editors after changing a patch or the shared reader.

For projects with a verified public repository, pass `repo="owner/name"` to
`Preview` or use `StudioLinks` in a custom footer. This adds **Go to Github Repo**
next to **Open full studio**. Check the public project independently of its
original source revision. Blox and Kaleidoscope both have public repositories
now. Run `node scripts/verify-studio-links.mjs` against the local Pages preview.

| Project | Source revision |
| --- | --- |
| Optix | `joelhoke/optix`, `36f6b105b7f9361e3e068ae93787b5291a3280cc` |
| Inkblot | `joelhoke/inkblot-playground`, `4653ce9425ae61bb4e4bbc77cf47dd2707b8f244` |
| Blox | Private Site `blox-color-studio`, `a76736efe8254fc7e2671607b558da2732b133c2` |
| Kaleidoscope | Private Site `kaleidoscope-studio-joel`, `94b10561c662d2fe226dd82cf05b5d1028349dc3` |
| Tunneltecture | `joelhoke/tunneltecture`, `e6572b6689dae0b6e7ac4b108655902254ea5c67` |
| Three.Gradient | `joelhoke/Three.Gradient`, `f3f105e45564f5083cef99d7299aadf153ce5917` |
| Neon Trip | Private Site `neon-shape-studio`, `bc4365ec82ccc91c1a2e072f14c9f6e12fb2909e` |
| Loonz | Private Site `loonz-air-studio`, `ab92b396bc4957fbad6a45a13595de855a3310dc` |
| DarkWater | `joelhoke/DarkWater`, `0d207080ebb992e98d30d10369bd7b0243301ae9` |
| Gradient Bands | `joelhoke/aurora-bands`, `d82d105c92c33ffafb293cdd2261b7927002cf9d` |
| Particle Flow | `joelhoke/particle-flow`, `138176c8381005e41299a1d818d7337408552750` |

Optix shares its WebGL renderer and pointer controls with the studio. The
playground opens on Flight in Halation or Lagoon. The studio reads the
subject, palette, grain, loop, ripple, guide and playback settings from the URL fragment and
starts a new editable project. Its own player handles animation while
`usePlayground` manages visibility and reduced motion. In a modal, the player
uses the drawing buffer's aspect ratio to fit the subject and render the grain
edge to edge. The studio still opens the editable 4:3 project.

Run `node components/gallery/optix/build-studio.mjs <checkout>` with the
pinned Optix checkout and its locked dependencies installed. Then run
`node scripts/capture-optix.mjs` to render the subject masks, posters and
six-second clips. The placement guide fades away to reveal the motion
illusion. Run `node scripts/verify-optix.mjs` against the Pages preview to
check both entry points and export an edited project in Chrome and WebKit.

Inkblot shares the studio's worker, paper, inks and project history. Wings is
the original three-drop sample. Tide and Canopy are Joel's saved prints in
`components/gallery/inkblot/`. The studio link carries the editable study,
selected well and paper clock in the URL fragment. The studio validates the
study with the same reader it uses for .inkblot files.

Run `node components/gallery/inkblot/build-studio.mjs <checkout>` to refresh
the browser modules and branded editor from the pinned Git revision. Run
`node scripts/capture-inkblot.mjs` to replay the studies and update their
thumbnails, both card posters, 6.5-second clips and media revisions. The cards
use five studies from Joel's reel in `scripts/inkblot/`. One fold at a fixed
crease reveals the last layer of Summer Storm. The dark card uses brighter
pigment on navy paper. The editable prints retain the
studio's original paper in both themes. Run `node scripts/verify-inkblot.mjs`
against the Pages preview to check the playground and studio in Chrome and WebKit.

Blox shares the browser modules and editable First Light project in
`public/assets/gallery/blox-studio/` with the standalone editor. They run without
a separate build. The light starter is the original project. The dark starter
uses black paper and deep teal for the original pink washes. The pink blocks
and the palette stay intact. The full studio reconstructs the painting from
the starter and the visitor's edits in the URL fragment. It also restores
the active tool, paint color and brush settings. Modals fit the
original 23 × 23 grid to the shorter edge, extending the paper and washes
with extra paintable cells. Only painting in the extension enlarges the
editable grid sent to the studio.

Run `node scripts/capture-blox.mjs` to refresh the First Light posters, both
7.5-second loops and their URL revisions. The blocks move through five seeded
Remix compositions and return to First Light. The two themes share the layouts
and timing, with subdued gradients on black in dark mode. Each arrangement is
centered to fit both card crops. Run `node scripts/verify-blox.mjs` against
the Pages preview.
Blox was inspired by Martin Grasser’s *Squares*. The bundled Inter font includes its OFL license.

Kaleidoscope shares the studio's WebGL renderer, four glass arrangements, and eight palettes. Run `node components/gallery/kaleidoscope/build-studio.mjs <checkout>` after `npm ci` in the pinned checkout. Run `node scripts/capture-kaleidoscope.mjs --studies-only` for the live study buttons and loading image. Omit the flag to also render the posters and eight-second loops for both themes and update their media revisions. Run `node scripts/verify-kaleidoscope.mjs` against the Pages preview.

The preview shows the six colors of each preset in the palette menu. Background colors the gaps between glass pieces even at zero frame spacing. Orientation uses the studio's Single, Side by side, and Stacked layouts. Paired views share a pattern and stagger the wave by half a cycle. The studio link carries the preset ID, orientation, background, numeric controls, and playback state. Older links default to black. Custom palettes, independent frames, and additional grids are available inside the full studio. The editor reads v1 and v2 projects, keeps existing edits in its browser library, and exports v2.

The gallery and homepage cards show Mint Halo in light mode and Amber Bloom in dark mode. Each starts on its own opening pattern. Both loops follow the same camera move at 1.5× speed from Joel's `kaleidoscope/amber-bloom.kaleidoscope.json`. The playground opens on Amber Bloom in both themes. It and the studio use a fixed front view and keep the original twelve-second timing. Glass scale adjusts the size keys together. Mint Halo recreates the lilac and mint MP4. Cyan Tide recreates the amber and cyan MOV, including its keyframed barrel turn. Both are live studies that adapt to the canvas size.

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
  studio starts with seven balloons unless the visitor brings in a customized
  scene or has a saved draft. It shares its foil colors with the gallery
  through `loonz/engine/colors.ts`. Run `loonz/build-full-studio.mjs` with the
  source checkout and build dependencies to apply `loonz/full-studio.patch` and
  regenerate the public editor. Each studio rebuild script lists its inputs.
- DarkWater defaults: `darkwater/DarkWaterPlayground.tsx`. Wave strength 0.65
  controls displacement; speed 0.7 scales simulation time. The adapter uses
  caustic quality 256 and CSS-pixel resolution to bound GPU cost in the gallery.
- Band presets live in `gradient-bands/bands.ts`. Width uses the original 1200×800
  scene coordinates. The gallery limits compositions to 12 bands. Adjust both
  the renderer guard and user hint if this changes. Draw mode carries the
  brush for the next stroke independently of the selected ribbon.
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
Run `node scripts/verify-studio-handoffs.mjs` to edit every gallery dialog in
Chrome, open the studio in a new tab, and check the editor controls or exported
project. For a single project, pass the preview origin and slug, for example
`node scripts/verify-studio-handoffs.mjs http://127.0.0.1:8788 loonz`.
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
