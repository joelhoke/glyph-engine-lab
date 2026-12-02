---
name: add-gallery-project
description: Add a playground, game, or interactive demo to the joelhoke.me gallery, or update an existing project’s gallery controls, thumbnail, or hover preview. Use for portfolio integration and Three.Gradient-style playground interactions.
---

# Add a gallery project

Work from the portfolio repo. Find the original GitHub project, local source, or private ChatGPT Site export. If the source is unclear, ask for its link or export. Preserve its credits, licenses, and intended access. Identify what a visitor should be able to do first. Use that action to choose the opening scene, controls, and footage. For a thumbnail refresh, go straight to the project’s existing `href` and the capture guidance below.

## Choose the entry point

- **Native playground.** Register it in `content/galleryPlaygrounds.ts`. Follow `app/gallery/gradient-bands/page.tsx` for the static route and its metadata. Use Three.Gradient as the visual reference and `components/gallery/gradient-bands/BandsPlayground.tsx` as a working example of the shared shell.
- **Hosted game or existing player.** Use `content/galleryHighlights.ts`. Droplet shows how a gallery route can open a hosted preview and lead into the full game. PettyShetty shows how to give a project a shareable cover-page `href` and a separate playable `embedHref`. Try the player inside the actual dialog. If the host disallows framing, link to play from the cover. For a listed prototype, use `functions/lib/prototypesManifest.ts` and its access settings.

Give the project a stable ID, canonical URL, short action-led summary, fallback thumbnail, and its first gallery publication date (`publishedAt`, `YYYY-MM-DD`). Keep that date on later edits. `components/gallery/galleryCatalog.ts` feeds both the infinite gallery and homepage carousel. Register the work once and let the existing cards and dialog handle navigation. Keep the whole tile clickable and its caption to the category and title. Use the plain text **Open in playground** for links that reopen a saved creation. Include a new public gallery route in `public/sitemap.xml`.

## Keep the full studio within reach

Whenever the gallery presents a simplified version of a project, include **Open full studio** with the pop-out icon and a visible label. For native playgrounds, pass the original editor’s URL as `studioHref` to the shared `Preview` component. It places the link below the canvas in the direct page and gallery dialog, and opens a new tab so the visitor can return to their work. For a custom canvas layout such as Three.Gradient, use the same `FullStudioLink` next to its preview controls. For a hosted preview, provide the equivalent link to the full experience. A project that already opens directly into its full experience needs only that entry point.

Use the visitor-accessible editor or a working local build of the original browser client. Keep the original Site’s sharing settings and the project’s intended access. If the destination is unknown, obtain the correct URL or export before wiring the link. From both entry points, follow it and try a capability the gallery version omits, such as model import in DarkWater.

## Design the first interaction

- For a native canvas, reuse `PlaygroundShell`, `Preview`, `Controls.tsx`, and `usePlayground` under `components/gallery/playground/`. The shared layout places the art on the left and controls on the right, adapts to mobile, and handles embedded views. The hook manages visibility and reduced motion. The renderer should draw edits while paused and release its resources on disposal.
- Make the defining gesture available on entry. For a drawing tool, start in Draw with a few editable examples and a short gesture hint. For a shape sandbox, let the visitor add a shape immediately. Use the right panel or a nearby canvas control for the primary action and put secondary tuning in a disclosure.
- Use the shared `SelectControl` for choices. It renders buttons for up to four options. Use its `buttons` prop for a larger set when choosing is the main interaction, as with Neon Trip. Give direct actions their own buttons. A Loonz shape button adds that balloon in one click and leaves drawing available.
- Follow Loonz’s shape buttons for icon + text. Pair each action or choice with a recognizable icon and a visible, descriptive label wherever a meaningful icon exists. Use `ActionButton` for actions and the `icon` prop on `SelectControl` for choices. Reuse a glyph for the same action across projects. Let decorative SVGs inherit the text color and set `aria-hidden="true"` so the label is announced once. Keep the label legible on mobile and in selected or disabled states.
- For custom inputs, pair `useUndoHistory` with `UndoButton` and Cmd/Ctrl+Z. One finished stroke, shape addition, drag, slider gesture, or typing session takes one Undo step. Undo should restore the edit in the current tool. Reset restores the starting scene and clears history.
- Use `engine/theme.ts` for site colors when choosing the starter palette and light/dark canvas backgrounds. Keep an explicit visitor-picked color across system theme changes. Check that the artwork and controls are legible in both modes.

## Capture what the visitor can do

Register public card media by canonical `href` in `content/projectPreviews.ts`. Use the existing `components/ProjectThumbnail.tsx` for hover, keyboard focus, and reduced motion. Choose a WebP poster that reads at tile size and a short silent H.264 clip (the catalog check expects 4–8 seconds). For games, capture someone playing a level. For a creative tool, show the actual drawing, shapes, or lighting. Check the 4:3 tile crop. When the artwork changes with the theme, supply matching `darkPoster` and `darkVideo`. Use only public teaser artwork for protected projects.

When replacing an asset, change its URL revision after the final capture. Loonz uses the first 12 hex digits of each file’s SHA-256. Load the old card before changing it, then refresh normally in the same tab. Check the displayed poster and hover frames against the new capture.

## Review the integrated project

Use the Node version in `.nvmrc`. Run `npm run typecheck` and `npm run build`. Serve the fresh `out/` with `wrangler pages dev out --port 8788`, or reuse the existing Pages preview. `node scripts/verify-spherical-gallery.cjs` checks the catalog and media. `node scripts/verify-gallery-playgrounds.cjs` exercises named playgrounds. Exercise the new project’s defining action explicitly. If an existing item fails a check, compare with the starting revision before attributing it to this change.

From `/gallery` and the homepage carousel, open the work, try its primary interaction, close it, and check focus returns to its card. Try the direct route on mobile. For an editor, make an edit, Undo it, then Reset and edit again. Check light, dark, reduced motion, and hover or keyboard-focus playback where applicable. Hand back the local gallery and project URLs for review. Follow the repo’s `review-before-push` workflow when shipping is requested.
