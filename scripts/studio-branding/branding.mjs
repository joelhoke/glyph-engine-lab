// Portfolio-only branding. Source transforms run before compilation; upstream checkouts stay untouched.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

export const root = fileURLToPath(new URL('../../', import.meta.url))
export const iconVersion = 'jh-vector-3'
export const studios = [
  ['three-gradient', 'light', 'src/App.tsx'],
  ['gradient-studio', 'dark', 'src/App.tsx'],
  ['neon-trip', 'dark', 'app/page.tsx'],
  ['particle-flow', 'dark', 'src/main.ts'],
  ['loonz', 'light', 'components/loonz/Playground.tsx'],
  ['neon-sign', 'dark', 'src/App.tsx'],
  ['gradient-bands', 'light', 'app/page.tsx'],
  ['darkwater', 'dark', 'src/studio/ui.js'],
].map(([id, theme, source], i) => ({ id, theme, source, accent: mix('#8abaff', '#0c5e7d', i / 7) }))

// Keep the eight original accents in place. Tunneltecture uses the midpoint of the same ramp.
studios.push({ id: 'tunneltecture', theme: 'light', source: 'src/main.tsx', accent: mix('#8abaff', '#0c5e7d', .5) })
studios.push({ id: 'kaleidoscope', theme: 'dark', source: 'src/layout.ts', accent: mix('#8abaff', '#0c5e7d', .25) })
studios.push({ id: 'blox', theme: 'light', source: 'index.html', accent: mix('#8abaff', '#0c5e7d', .75) })
studios.push({ id: 'inkblot', theme: 'light', source: 'index.html', accent: '#0c5e7d' })
studios.push({ id: 'optix', theme: 'dark', source: 'src/main.tsx', accent: '#8abaff' })

function mix(a, b, t) {
  const rgb = hex => hex.slice(1).match(/../g).map(x => parseInt(x, 16))
  return '#' + rgb(a).map((v, i) => Math.round(v * (1 - t) + rgb(b)[i] * t).toString(16).padStart(2, '0')).join('')
}
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(x => parseInt(x, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)
  return rgb[0] * .2126 + rgb[1] * .7152 + rgb[2] * .0722
}
export function tokens(studio) {
  const dark = studio.theme === 'dark'
  const background = dark ? '#1b2129' : '#ffffff'
  let accent = studio.accent
  // Text accents meet 4.5:1 against an ordinary studio panel.
  for (let t = 0; t <= 1; t += .02) {
    accent = mix(studio.accent, dark ? '#ffffff' : '#101826', t)
    const values = [luminance(accent), luminance(background)].sort((a, b) => b - a)
    if ((values[0] + .05) / (values[1] + .05) >= 4.5) break
  }
  return { accent, hover: mix(accent, dark ? '#ffffff' : '#101826', .16), soft: mix(background, accent, dark ? .14 : .09), border: mix(background, accent, .5), onAccent: dark ? '#090c12' : '#ffffff' }
}

const canonical = await readFile(join(root, 'components/JHMarkPaths.ts'), 'utf8')
const paths = [...canonical.matchAll(/^  '(M[^']+)'/gm)].map(match => match[1])
if (paths.length !== 2) throw Error('Review the canonical JH mark before generating studio assets.')
// Include the full J tail (182.47), with balanced padding, instead of clipping to the old 182px viewBox.
export function markSvg({ className = '', adaptive = false, color = 'currentColor' } = {}) {
  const style = adaptive ? '<style>path{fill:#101826}@media(prefers-color-scheme:dark){path{fill:#f7fbff}}</style>' : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="337 -10 194 214"${className ? ` class="${className}" aria-hidden="true"` : ''}>${style}${paths.map(d => `<path d="${d}" fill="${color}"/>`).join('')}</svg>`
}
export function faviconSvg(options = {}) {
  return markSvg(options).replace('337 -10 194 214', '327 -10 214 214')
}
function replaceOnce(code, pattern, replacement, id) {
  const matches = code.match(new RegExp(pattern.source, 'g')) ?? []
  if (matches.length !== 1) throw Error(`Expected one ${id} brand anchor, found ${matches.length}. Review upstream source.`)
  return code.replace(pattern, () => replacement)
}
function brandLogo(id, code) {
  const svg = `<span class="jh-studio-badge">${markSvg({ className: 'jh-studio-mark' })}</span>`
  const jsx = svg.replaceAll('class=', 'className=')
  switch (id) {
    case 'optix': return replaceOnce(code, /<div className="brand row">\s*<img [^>]+>\s*Optix\s*<\/div>/,
      `<a className="brand" href="/">${jsx}<span>Optix</span></a>`, id)
    case 'inkblot': return replaceOnce(code, /<h1><svg [^\n]+<\/svg>Inkblot<\/h1>/,
      `<h1><a class="brand" href="/">${svg}<span>Inkblot</span></a></h1>`, id)
    case 'blox': return replaceOnce(code, /<div class="brand"><img [^>]+>Blox<\/div>/,
      `<a class="brand" href="/">${svg}<span>Blox</span></a>`, id)
    case 'kaleidoscope': return replaceOnce(code, /<div class="brand"><img [^>]+><span>Kaleidoscope<\/span><\/div>/,
      `<a class="brand" href="/">${svg}<span>Kaleidoscope</span></a>`, id)
    case 'tunneltecture': return replaceOnce(code, /<div className="brand">\s*<Mark \/>\s*<span>Tunneltecture<\/span>\s*<\/div>/,
      `<a className="brand" href="/">${jsx}<span>Tunneltecture</span></a>`, id)
    case 'three-gradient': return replaceOnce(code, /<span className="wordmark">Three<span>\.<\/span>Gradient<\/span>/, `<a className="jh-studio-lockup" href="/" aria-label="Joel Hoke home">${jsx}<span className="wordmark">Three<span>.</span>Gradient</span></a>`, id)
    case 'gradient-studio': return replaceOnce(code, /<span className="brand-icon">\s*<i\s*\/>\s*<i\s*\/>\s*<i\s*\/>\s*<\/span>/, jsx, id)
    case 'neon-sign': return replaceOnce(code, /<span className="brand-mark">\s*<Zap size=\{20\} fill="currentColor" \/>\s*<\/span>/, jsx, id)
    case 'loonz': return replaceOnce(code, /<span className="brand-mark">\s*<span\s*\/>\s*<span\s*\/>\s*<\/span>/, jsx, id)
    case 'neon-trip': return replaceOnce(code, /<span className="brand-mark"><i\/><i\/><i\/><\/span>/, jsx, id)
    case 'gradient-bands': return replaceOnce(code, /<span className="brand-symbol"><Waves size=\{25\}\/><\/span>/, jsx, id)
    case 'darkwater': return replaceOnce(code, /\$\{icons\.wave\}<span>Dark Water<\/span>/, `${svg}<span>Dark Water</span>`, id)
    case 'particle-flow': return replaceOnce(code, /const logo = `[^\n]+`;/, 'const logo = `' + svg + '`;', id)
    default: throw Error(`Unknown studio: ${id}`)
  }
}
const downloadSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M5 15v5h14v-5"/></svg>'
export function brandSource(id, code) {
  if (id === 'tunneltecture') {
    code = replaceOnce(code, /className="project-btn"/, 'className="project-btn" aria-label="Project"', id + ' project menu')
    code += '\nimport "./portfolio.css";\n'
  }
  code = brandLogo(id, code)
  if (id !== 'three-gradient') {
    // Gradient Studio's original logo intentionally cancelled navigation.
    if (id === 'gradient-studio') code = code.replace(' onClick={(e) => e.preventDefault()}', '')
    const links = [...code.matchAll(/<a\b[^>]*>/g)].filter(match => /\bclass(?:Name)?="brand"/.test(match[0]))
    if (links.length !== 1) throw Error(`Expected one ${id} home link`)
    const link = links[0][0]
    const home = link.replace(/\bhref="[^"]*"/, 'href="/"').replace(/\saria-label="[^"]*"/, '').replace(/>$/, ' aria-label="Joel Hoke home">')
    if (!home.includes('href="/"')) throw Error(`Missing ${id} home URL`)
    code = code.replace(link, home)
  }
  if (id === 'darkwater') return code // This studio has no export action.
  const start = code.indexOf('<header')
  const end = code.indexOf('</header>', start)
  if (start < 0 || end < 0) throw Error(`Missing ${id} header`)
  let header = code.slice(start, end)
  const jsxIcon = downloadSvg.replace('stroke-width', 'strokeWidth').replace('stroke-linecap', 'strokeLinecap').replace('stroke-linejoin', 'strokeLinejoin')
  // Change presentation only. Existing handlers, menus, busy/disabled conditions, and formats remain intact.
  if (id === 'tunneltecture') {
    header = replaceOnce(header, /className="export-btn" onClick=\{glb\} disabled=\{busy\}>\s*<ArrowDownToLine size=\{16\} \/>\s*\{busy \? "Exporting…" : "Export GLB"\}/,
      `className="export-btn jh-export-button" title="Export GLB" aria-label="Export GLB" onClick={glb} disabled={busy}>${jsxIcon}<span>{busy ? "Exporting…" : "Export"}</span>`, id + ' export')
  } else if (id === 'inkblot') {
    header = replaceOnce(header, /<header>/, '<header class="topbar">', id + ' header')
    header = replaceOnce(header, /<button id="exportBtn"[^>]*>[\s\S]*?<\/button>/,
      `<button class="jh-export-button" id="exportBtn" title="Export the paper at 3600 × 2400" aria-label="Export PNG">${downloadSvg}<span>Export</span></button>`, id + ' export')
  } else if (id === 'blox') {
    header = replaceOnce(header, /<header>/, '<header class="topbar">', id + ' header')
    header = replaceOnce(header, /<button id="export" class="action primary"[^>]*>[\s\S]*?<\/button>/,
      `<button class="action jh-export-button" id="export" aria-label="Export" aria-haspopup="true">${downloadSvg}<span>Export</span></button>`, id + ' export')
  } else if (id === 'kaleidoscope') {
    header = replaceOnce(header, /<header>/, '<header class="topbar">', id + ' header')
    header = replaceOnce(header, /<button class="btn primary" id="export"[^>]*>[\s\S]*?<\/button>/,
      `<button class="btn jh-export-button" id="export" aria-label="Export">${downloadSvg}<span>Export</span></button>`, id + ' export')
  } else if (id === 'particle-flow') {
    header = replaceOnce(header, /<button class="button export-button"[^>]*>[\s\S]*?<\/button>/,
      (() => { const button = header.match(/<button class="button export-button"[^>]*>/)?.[0]; return button?.replace('button export-button', 'button export-button jh-export-button') + downloadSvg + '<span>Export</span></button>' })(), id + ' export')
  } else {
    const classes = ['gradient-studio', 'neon-sign', 'optix'].includes(id) ? 'primary' : id === 'loonz' ? 'button button-dark' : id === 'gradient-bands' ? 'button export-button' : 'export-button'
    // The closing tag starts after the onClick handler, which may itself contain >.
    const pattern = new RegExp(`<button\\b[\\s\\S]*?className="${classes}"[\\s\\S]*?<\\/button>`, 'g')
    const candidates = [...header.matchAll(pattern)].filter(m => /Export/.test(m[0]))
    if (candidates.length !== 1) throw Error(`Expected one ${id} export button`)
    const match = candidates[0]
    // Restrict to the final button start, not earlier sibling buttons matched by the broad JSX pattern.
    const button = match[0].slice(match[0].lastIndexOf('<button'))
    const contentStart = button.search(/>\s*(?:<Download|<ArrowDownToLine|<ArrowUpRight|Export)/)
    if (contentStart < 0) throw Error(`Review ${id} export content`)
    const opening = button.slice(0, contentStart + 1).replace(`className="${classes}"`, `className="${classes} jh-export-button"`)
    const replacement = opening + jsxIcon + '<span>Export</span></button>'
    header = header.replace(button, replacement)
  }
  return code.slice(0, start) + header + code.slice(end)
}
export async function brandStagedSource(id, stage) {
  const { source } = studios.find(s => s.id === id)
  const path = join(stage, source)
  await writeFile(path, brandSource(id, await readFile(path, 'utf8')))
}

export function iconLinks() {
  return `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png?v=${iconVersion}">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-icon-180x180.png?v=${iconVersion}">
  <script defer src="/assets/branding/favicon.js?v=${iconVersion}"></script>`
}
function studioVariables(studio) {
  const t = tokens(studio)
  let action = tokens({ ...studio, theme: 'light' }).accent
  // A common white-label button, with enough separation from the dark editors.
  if (studio.theme === 'dark') {
    const base = action
    for (let amount = 0; luminance(action) < .12 && amount <= 1; amount += .02) action = mix(base, '#ffffff', amount)
  }
  return `--studio-accent:${t.accent};--studio-accent-hover:${t.hover};--studio-soft:${t.soft};--studio-border:${t.border};--studio-on-accent:${t.onAccent};--studio-action:${action};--studio-action-hover:${mix(action, '#101826', .12)};--studio-ink:${studio.theme === 'dark' ? '#f7fbff' : '#101826'};--studio-badge-bg:${studio.theme === 'dark' ? '#1b2129' : '#ffffff'};--studio-badge-border:${studio.theme === 'dark' ? '#ffffff26' : '#10182626'};--studio-peach:${studio.theme === 'dark' ? '#f2b28a' : '#8a3f1a'};--studio-brand:${studio.accent};--accent:var(--studio-accent);--green:var(--studio-accent);--pink:var(--studio-accent);--pink-soft:var(--studio-soft);--accent-dark:var(--studio-soft)`
}

export async function finishBranding(id, output) {
  const studio = studios.find(s => s.id === id)
  const shared = await readFile(join(root, 'scripts/studio-branding/studios.css'), 'utf8')
  const palettes = [`:root{${studioVariables(studio)}}`]
  if (id === 'blox' || id === 'inkblot') palettes.push(`@media(prefers-color-scheme:dark){:root{${studioVariables({ ...studio, theme: 'dark' })}}}`)
  if (id === 'tunneltecture') palettes.push(`:root[data-theme="dark"]{${studioVariables({ ...studio, theme: 'dark' })}}`)
  const css = `/* Generated by scripts/studio-branding/branding.mjs. */\n${palettes.join('\n')}\n${shared}`
  await mkdir(output, { recursive: true })
  await writeFile(join(output, 'portfolio-brand.css'), css)
  const cssVersion = createHash('sha256').update(css).digest('hex').slice(0, 12)
  let html = await readFile(join(output, 'index.html'), 'utf8')
  html = html.replace(/<link\b[^>]*rel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]*>\s*/gi, '')
    .replace(/<script\b[^>]*src="\/assets\/branding\/favicon\.js[^"']*"[^>]*><\/script>\s*/g, '')
    .replace(/<link\b[^>]*href=["'][^"']*portfolio-brand\.css[^"']*["'][^>]*>\s*/g, '')
    .replace(/<html([^>]*)>/, (_, attributes) => `<html${attributes.replace(/ data-studio="[^"]*"/, '')} data-studio="${id}">`)
    .replace('</head>', `  ${iconLinks()}\n  <link rel="stylesheet" href="./portfolio-brand.css?v=${cssVersion}">\n</head>`)
  await writeFile(join(output, 'index.html'), html)
  await rm(join(output, 'favicon.svg'), { force: true })
}
