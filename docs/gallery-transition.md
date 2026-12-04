# Carousel ↔ sphere transition

Browse gallery connects the visible carousel images to the reusable spherical
gallery by project ID. Header Home and browser Back return to the originating
home history entry, including its vertical scroll and fractional carousel offset.
Forward navigation uses the same journey when the original entry is available.
Other gallery entry points, project links, modified clicks and direct visits keep
their ordinary navigation behavior.

## Motion and ownership

`components/gallery-transition/GalleryTransition.tsx` owns the temporary image
layer, history association, navigation and cleanup. The animation budget is 650 ms:
120 ms departure fade, movement ending at 540 ms, and the final 110 ms handoff.
Route preparation is bounded separately at 350 ms. History traversal cannot delay
the route change, so its whole 650 ms sequence runs after measurement. A slow
route continues without the morph. A saved grid view gets a 150 ms fade; reduced
motion skips animation. Resize, hidden tabs, and preference changes cancel motion.

`geometry.ts` captures the actually visible carousel copies and clips; it chooses
the largest visible instance per project. It interpolates clockwise corners using
the same projective transform as the live gallery. The sphere centers on the
carousel image nearest the viewport center. Remaining rows fade in around it.
Failed thumbnails keep a text placeholder. The real destination image/caption
fades in at handoff. Unmatched items fade instead of changing project identity.

The source carousel's scroll snap resumes on its next gesture or arrow activation,
so restoring a fractional offset does not snap to a different card. All temporary
images are hidden from assistive technology; focus goes to the gallery heading or
the restored Browse gallery link after navigation.

## Package integration

The repository vendors the unpublished `0.1.2` artifact and its source under
`vendor/gallery-packages`, alongside mesh-backgrounds `0.1.0`.
`GalleryController.prepareTransition({anchorId?})` pauses inertia/input/media,
queues catalog updates, and returns measured visible tile descriptors.
`finishTransition()` resumes, including after cancellation. The React adapter's
`onReady(controller | null)` registers its lifecycle. These APIs contain no
portfolio routing assumptions. See the package's `docs/API.md` for the contract.

Rebuild with `npm ci` and `npm run pack:local` in
`vendor/gallery-packages/source`, copy the resulting tarballs to the parent folder,
and reinstall the file dependencies. These checked-in artifacts make clean CI
installs independent of sibling worktrees; nothing is published to npm.

The adapter retains main's project and media dialogs, including embedded players,
reels, and `?project=` deep links. The catalog and homepage project dialogs remain
owned by the portfolio.

## Review and validation

Preview: `http://localhost:8788/#home/gallery`.

1. Move the carousel, select Browse gallery, and follow those images into the sphere.
2. Drag the sphere, then use the JH home mark. Confirm the carousel returns to its
   previous scroll position. Repeat using browser Back and Forward.
3. Check narrow/mobile layouts and both themes. Try keyboard navigation, reduced
   motion, and a saved Grid view.

Run the package unit/browser suites and portfolio typecheck/build. The portfolio
scripts `verify-gallery-transition.mjs` and `verify-gallery-transition-recovery.mjs`
use `PREVIEW_URL` (default localhost:8788) and the installed Playwright browsers.
They complement the existing gallery-loop, home-scroll and spherical-gallery checks.
The recovery suite covers interrupted sizing, delayed routes, failed thumbnails,
keyboard/modified links and direct visits. Screenshots are generated under the
ignored `tmp-verify-gallery-transition` folder.

No backend API, authorization or database schema changes are required. Review the
local preview before committing/publishing, per review-before-push.

## Verified in this review copy

On 2026-11-09: production export and portfolio type checks passed; package unit,
projection and Chromium/Firefox/WebKit browser tests passed; existing carousel,
home-history and spherical-gallery checks passed. The full transition matrix
passed in all three browser engines at 1440×1000/light and 390×844/dark, including
actual morph frames, stationary header, exact offset restoration, Back/Forward,
rapid clicks, grid preference and reduced motion. Chromium recovery checks passed
for resize, interrupted Back, simulated visibility loss, delayed route loading,
failed images, keyboard/modified clicks and direct entry. The local creations API
returned HTTP 200 with an empty local archive. Real-device review remains manual.


## December 4 motion refinement

Repeated gallery projects now prefer the visible copy nearest the corresponding
carousel card, in both directions. Matches requiring over 40% of viewport width
or 45% of viewport height in travel fade in place instead. These are motion-design
limits, not renderer limits; they keep narrow-screen transitions local.

The homepage retains its content-frame header gutters. The gallery uses its own
responsive gutters (16 px desktop, 9.6 px below 760 px); logo/menu controls retain
their existing internal padding. A 420 ms eased padding transition bridges the two,
with a 150 ms version for the short grid fallback and no movement under reduced
motion. Header hold styles are removed on completion or cancellation.

`verify-gallery-morph-locality.mjs` checks both directions at 810 px and 1470 px,
matching the two recording layouts, and verifies bounded card travel and header
intermediate positions. The earlier November stationary-header decision is
superseded by this refinement.

The return overlay now keeps its original image elements from capture through the
final handoff. Recreating them at the route swap could briefly discard decoded
image surfaces and show blank tiles while Home mounted. The return-continuity
regression checks both header Home and browser Back at 810 px and 1470 px in
Chromium and WebKit, and verifies that overlay cleanup still completes.

On return, the gallery portrait fades in for 120 ms while held 56 px above its
resting position, starting at 200 ms. Once visible it falls for 220 ms, then makes
a 4 px rebound over the final 110 ms, settling with the 650 ms handoff. It animates
independently of the heading copy; reduced motion skips the movement.

## Main release integration (December 4)

Integrated on top of `e5d0a66`, preserving all 18 catalog entries, homepage dialogs,
standalone game embeds, reel controls, and project deep links. Vendored package
artifacts reproduce byte-for-byte from the included source and install with a
clean portfolio `npm ci`. Package unit, packed-consumer, and all three browser
suites pass. Portfolio build/type checks, carousel loop/history checks, catalog
asset checks, and the full desktop/mobile transition matrix pass.

The existing `verify-gallery-hover.cjs` card-edge assertion (line 92) also fails
on the unchanged live site at the same step; it is not a release regression.
The larger catalog exposed nested reduced-motion thumbnail updates; these are
now batched with React transitions, and reduced-motion navigation passes.

## Landing catalog readiness

The portfolio only exposes transition readiness after the initial creations
request settles and the React adapter applies the complete catalog. Otherwise a
nonempty response queued during the morph changes the spherical pattern at
`finishTransition()`, moving projects such as November just after they land.
The existing 350 ms readiness timeout still bounds slow responses; failures use
the built-in catalog. No package geometry or motion changes are needed.

`verify-gallery-landing.mjs` reproduces the original slot change with a delayed,
nonempty creations response, and checks stable November endpoints plus slow and
failed responses in Chromium and WebKit.
