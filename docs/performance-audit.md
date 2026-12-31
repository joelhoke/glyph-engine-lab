# Homepage and gallery performance audit

The biggest waste was downloading detail visitors could barely see and
starting media they had never asked to play. The homepage also rendered
135 project cards for 27 projects before anyone scrolled to the carousel.

## Gallery update and Vibe

The current build includes `36e1c01` and spherical gallery 0.1.3. Projects
start near the center and saved creations are distributed across the sphere.
Vibe is one of 28 projects on both the sphere and the homepage carousel.
The homepage now has four hero objects. The brush, Vibe section and Vibe
menu item are gone.
The editor lives at `/gallery/vibe`. The toolbar, audio and recording code
load when the controls open. Old bookmarks and saved-creation links forward
to this route.

Both builds below include the optimized assets and updated gallery. I tested
the first with the old Vibe section and the second with the new card and
deferred posters. These are two cold visits per route per version using
system Chrome on local Pages.

| Measurement | Vibe section | Vibe project |
| --- | ---: | ---: |
| Mobile homepage | 3,175,335 B | 2,994,665–2,995,246 B |
| Mobile homepage JavaScript after decompression | 1,746,080 B | 1,704,162 B |
| Mobile gallery | 1,594,096 B | 1,636,739–1,637,320 B |
| Desktop homepage at `#home/gallery` | 2,446,304–2,446,885 B | 2,486,206–2,486,787 B |

That saves **180 KB** on the mobile homepage. The new project costs the
mobile gallery **about 43 KB** on balance, including a 45,508 B dark tile.
The desktop carousel grew by about 40 KB. Neither version fetched a video
on idle visits. Layout shift was zero.

Mobile homepage LCP was 368–500 ms before and 308–648 ms after. Time until
all hero objects drew was 3.73–5.02 s before and 3.16–6.56 s after. The
desktop carousel's two final LCP samples were 3,020 ms and 168 ms, compared
with 252 ms and 404 ms before. Mobile gallery LCP was 556–1,616 ms after
the move and 432–884 ms before. These local runs varied too much to claim
a timing improvement. Repeat on a phone before drawing conclusions.

The gallery transition waits up to 350 ms for the catalog, then falls back
to ordinary navigation. Under load, two checks missed the animated handoff,
including one simulated creation-feed failure in WebKit. Both suites passed
when rerun independently, including delayed, slow and failed feeds. The
fallback remains in place so an unavailable feed cannot block navigation.

The poster source is [the Vibe wordmark](../scripts/dev/vibe-thumbnail.svg)
rendered in the playground. The light and dark previews are silent five-second
H.264 clips at 640 × 480 and 30 fps. They show pointer strokes and ripples
moving the letters. Reduced motion keeps the still image.

## Cold visits against the original baseline

The baseline was revision `980e38f`. Both builds used the production static
export in Playwright Chromium. These are response body sizes from local
Wrangler Pages, summed across the navigation and its resources. They
exclude headers. Compare within each table because browser builds fetch
different sets of lazy images. Gallery totals vary with the local creations catalog.

| Measurement | Before | After | Reduction |
| --- | ---: | ---: | ---: |
| Mobile homepage, all hero objects drawn | 5,573,320 B | 3,158,534 B | 43% |
| Mobile gallery, no input | 4,172,692 B | 1,636,158 B | 61% |
| Desktop homepage opened at `#home/gallery` | 3,589,422 B | 2,485,625 B | 31% |
| Mobile homepage DOM elements | 2,131 | 635 | 70% |
| Homepage HTML before compression | 242,671 B | 142,881 B | 41% |
| Mobile homepage JavaScript after decompression | 1,831,130 B | 1,704,162 B | 7% |

The baseline drew five objects and the final build drew four. One headless
Chromium attempt timed out while drawing the hero in software. On the
completed final run, the largest content painted at 392 ms but the last
model took 8.91 s and the page recorded 53 long tasks. The static hero
posters and links remain available during this handoff. Less data alone
doesn't guarantee a smooth animation on a slower device.

## What changed

1. The small hero objects use dedicated 512 px texture sets. The four
   generated glTF descriptors and their textures fell from 3.26 MB to
   1.37 MB. Geometry and original artwork are unchanged. The larger section
   views keep their higher resolution assets. Fine texture detail can look
   softer in the hero.
2. Touch devices initially treated the center gallery tile as active and
   fetched a 2.58 MB preview. Playback now waits for browsing or tile focus.
   The Work reel gets a source only when playback is allowed. Its screen
   updates on decoded video frames where supported.
3. The carousel exports one accessible copy of each project. It reserves
   scrolling space near the section and mounts extra cards as they approach
   the viewport. Moving the gallery higher on the page initially triggered
   two premature poster requests in mobile Chromium. Vibe and Optix added
   470,210 B at startup even with native lazy loading. The carousel now
   mounts images within 500 px of the track, with small inline placeholders
   and a static fallback when scripts are disabled. Standard-density screens
   can use smaller posters.
4. The canvas used to lay out a repeated quotation on resize and simulate
   hidden particles. It now sizes the pool to the artwork and skips redundant
   rasterization. Fewer collisions can change individual particle paths.
   Intro diagnostics run only in tuning mode. The Vibe toolbar and development
   controls load separately.
5. The media preparation step checks source, settings, encoder versions and
   output hashes before re-encoding. With the new variants it took 17.6 s
   cold and 0.26–1.26 s on warm runs. These times cover only media preparation.

## Timing of the initial optimization pass

Before the Vibe move, system Chrome alternated between the original and
optimized exports on one local gzip server. Across six cold visits per build, the
median time until all five hero objects drew their first frame fell from
**4.86 s to 3.50 s**. Cumulative layout shift was zero. Posters and links
appeared earlier, so this measures the 3D handoff, separate from first paint.

The first three visits tapped Menu shortly after the last model appeared.
Median event duration went from 64 ms to 80 ms. The next three tapped at
six seconds after navigation, when both builds measured 72 ms. A single
scripted tap cannot establish real-world interaction latency.

Largest contentful paint varied by setup. The paired Chrome medians were
510 ms and 322 ms. A separate three-run Chromium series under load on
Wrangler went from 340 ms to 368 ms. Two optimized runs had only drawn four
objects at ten seconds. The audit waits for all expected objects to avoid undercounting
downloads. Treat these as local lab samples. No physical phone, production
CDN or field Core Web Vitals data was used.

## Remaining work

The current startup cost includes four independent hero WebGL renderers
and about 1.70 MB of decoded JavaScript. The next experiment should measure
a single shared renderer on a physical phone, including GPU memory and
scroll smoothness. Check focus, context loss and individual object clipping
before adopting that change.

## Run the checks

Use the Node version pinned in `.nvmrc`, the project dependencies and a
Playwright-compatible Chromium installation. Start the preview in one terminal.

```sh
npm run build
npx wrangler pages dev out --port 8788
```

In another terminal, run `npm run audit:performance` for three fresh browser
contexts per route and device combination, or `npm run audit:performance -- 1`
for a quick check. Set `CHROME_PATH` to use a local Chrome executable or
`PREVIEW_URL` to change the server. The script reports timings, body sizes,
long tasks and DOM counts. It fails on page errors, missing expected content,
early carousel copies or posters, or idle MP4 downloads.

Run `node scripts/verify-vibe-project.mjs` for playback, editing, keyboard
navigation, mobile layouts and old saved links. The carousel check uses
`GALLERY_PREVIEW_URL=http://127.0.0.1:8788 node scripts/verify-home-carousel.cjs`.

Mobile uses dark mode, 390 × 844, DPR 2, touch, 3× CPU slowdown, 60 ms
latency and 12/4 Mbps down/up. Desktop uses dark mode, 1440 × 900, DPR 1
and no throttling. Sampling starts at navigation and runs for at least
10 seconds on mobile and 6.5 seconds on desktop.
