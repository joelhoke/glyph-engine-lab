#!/usr/bin/env node
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { execFileSync } = require('node:child_process')
const root = path.resolve(__dirname, '..')
const out = path.join(root, 'tmp-verify-mobile-hero')
try {
  execFileSync(path.join(root, 'node_modules/.bin/tsc'), [
    'components/home/mobileHero.ts', 'components/home/HomeHero.tsx', 'engine/homeNavigation.ts',
    '--outDir', out, '--module', 'commonjs', '--target', 'es2020', '--jsx', 'react-jsx',
    '--esModuleInterop', '--resolveJsonModule', '--skipLibCheck',
  ], { cwd: root, stdio: 'inherit' })
  const { bindMobileHeroTouch, mobileSwipeStep, nextMobileSlot, mobileDockWeights, mobileDockScale, mobileDockSpacing, mobileCompositionScale, mobileSlotAction, createMobileCarouselClock, MOBILE_INITIAL_SLOT } = require(path.join(out, 'components/home/mobileHero.js'))
  const { HOME_CONTENT, HOME_SECTIONS } = require(path.join(out, 'content/home.js'))
  const { parseHomeSection, destinationHref, collaborateHomeRedirect } = require(path.join(out, 'engine/homeNavigation.js'))
  assert.equal(mobileSwipeStep(-60, 4), 1)
  assert.equal(mobileSwipeStep(60, 4), -1)
  // Touch tracking must survive pointercancel, which mobile browsers can
  // emit mid-gesture over native links. Only touchcancel abandons a swipe.
  const surface = new EventTarget()
  let touchStarts = 0, touchDragged = false
  const touchEnds = []
  const unbindTouch = bindMobileHeroTouch(surface, {
    start: () => { touchStarts++; touchDragged = false },
    drag: () => { touchDragged = true },
    end: direction => touchEnds.push(direction),
  })
  const finger = (x, y, identifier = 1) => ({ clientX: x, clientY: y, identifier })
  const touch = (type, points) => {
    const event = new Event(type, { cancelable: true })
    Object.assign(event, { touches: type === 'touchend' ? [] : points, changedTouches: points })
    surface.dispatchEvent(event)
    return event
  }
  touch('touchstart', [finger(150, 100)])
  assert(touch('touchmove', [finger(100, 104)]).defaultPrevented)
  surface.dispatchEvent(new Event('pointercancel'))
  touch('touchend', [finger(80, 104)])
  assert.deepEqual(touchEnds, [1], 'horizontal touch advances once despite pointer cancellation')
  assert(touchDragged, 'the following click must be suppressed')
  touch('touchstart', [finger(80, 100)])
  touch('touchend', [finger(150, 104)])
  assert.equal(touchEnds.at(-1), -1)
  touch('touchstart', [finger(80, 100)])
  assert(!touch('touchmove', [finger(82, 170)]).defaultPrevented, 'vertical page scrolling stays native')
  touch('touchend', [finger(82, 180)])
  assert.equal(touchEnds.at(-1), 0)
  touch('touchstart', [finger(80, 100)])
  touch('touchend', [finger(81, 101)])
  assert(!touchDragged, 'a tap can still activate its object or label')
  touch('touchstart', [finger(80, 100)])
  assert(!touch('touchmove', [finger(90, 100), finger(150, 100, 2)]).defaultPrevented, 'pinch zoom stays native')
  const endCount = touchEnds.length
  touch('touchend', [finger(200, 100)])
  assert.equal(touchEnds.length, endCount, 'pinch cannot become a swipe')
  touch('touchstart', [finger(80, 100)])
  surface.dispatchEvent(new Event('touchcancel'))
  assert.equal(touchEnds.at(-1), 0)
  const startCount = touchStarts
  unbindTouch()
  touch('touchstart', [finger(80, 100)])
  assert.equal(touchStarts, startCount, 'unmount removes the native listeners')
  for (const [x, y] of [[4, 4], [27, 1], [8, 90], [50, 70], [-50, -70]]) {
    assert.equal(mobileSwipeStep(x, y), 0, 'short, vertical and diagonal gestures must not advance')
  }
  assert.equal(MOBILE_INITIAL_SLOT, 'work')
  assert.equal(mobileDockSpacing(1.12), 1.15, 'mobile uses its saved 1.15 spacing')
  assert.equal(mobileDockSpacing(2.24), 2.3, 'spread tuner still adjusts mobile proportionally')
  let now = 0, serial = 0, currentSlot = MOBILE_INITIAL_SLOT
  const tasks = new Map()
  const visited = [currentSlot]
  const advanceTime = duration => {
    const end = now + duration
    while (true) {
      const due = [...tasks.entries()].filter(([, task]) => task.at <= end).sort((a, b) => a[1].at - b[1].at)[0]
      if (!due) break
      now = due[1].at
      tasks.delete(due[0])
      due[1].callback()
    }
    now = end
  }
  const clock = createMobileCarouselClock(() => {
    currentSlot = nextMobileSlot(currentSlot, 1)
    visited.push(currentSlot)
  }, (callback, delay) => { tasks.set(++serial, { callback, at: now + delay }); return serial }, id => tasks.delete(id))
  advanceTime(4999)
  assert.deepEqual(visited, ['work'], 'Work remains selected for the initial five seconds')
  advanceTime(1)
  assert.equal(currentSlot, 'gallery')
  advanceTime(15000)
  assert.deepEqual(visited, ['work', 'gallery', 'collaborate', 'intro', 'work'])
  advanceTime(4000)
  clock.restart()
  advanceTime(4999)
  assert.equal(visited.length, 5, 'manual interaction restarts the full countdown')
  advanceTime(1)
  assert.equal(visited.length, 6)
  clock.stop()
  advanceTime(30000)
  assert.equal(visited.length, 6, 'paused/offscreen/unmounted clock has no remaining callbacks')
  assert.equal(tasks.size, 0)
  assert.equal(nextMobileSlot('intro', 1), 'work')
  assert.equal(nextMobileSlot('work', -1), 'intro')
  let selected = null
  const reached = new Set()
  for (let i = 0; i < 4; i++) { selected = nextMobileSlot(selected, 1); reached.add(selected) }
  assert.equal(reached.size, 4, 'every object is reachable by swipe')
  assert.deepEqual(mobileDockWeights(null), [0, 0, 0, 0])
  for (const slot of HOME_CONTENT.heroSlots) {
    const scales = mobileDockWeights(slot.id).map(mobileDockScale)
    assert.equal(scales.filter(scale => scale === 1.44).length, 1)
    assert.equal(scales.filter(scale => scale === 0.9).length, 3)
    assert.equal(parseHomeSection(destinationHref({ kind: 'home', section: slot.destination }).slice(1)), slot.destination)
  }
  const click = { mobile: true, selected: null, slot: 'work', dragged: false, detail: 1, button: 0,
    metaKey: false, ctrlKey: false, shiftKey: false, altKey: false }
  assert.equal(mobileSlotAction(click), 'select', 'first tap highlights without leaving')
  assert.equal(mobileSlotAction({ ...click, selected: 'work' }), 'navigate', 'second tap opens selected section')
  assert.equal(mobileSlotAction({ ...click, selected: 'gallery' }), 'select', 'tap another object selects it')
  assert.equal(mobileSlotAction({ ...click, selected: 'work', dragged: true }), 'ignore', 'swipe ending over a link cannot navigate')
  for (const native of [{ mobile: false }, { detail: 0 }, { metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    assert.equal(mobileSlotAction({ ...click, ...native }), 'navigate', 'desktop, keyboard and modified clicks retain native navigation')
  }
  for (const width of [320, 375, 390, 430, 540, 767]) {
    const scale = mobileCompositionScale(width)
    assert(scale > 0 && scale <= 1)
    assert(700 * scale <= width - 24 + 1e-8, 'the complete composition fits within mobile gutters')
  }
  assert.deepEqual(HOME_SECTIONS, ['work', 'gallery', 'collaborate', 'about'])
  assert.deepEqual(HOME_CONTENT.heroSlots.map(slot => slot.id), visited.slice(0, 4), 'visual order matches carousel order')
  assert.deepEqual(HOME_CONTENT.heroSlots.map(slot => slot.destination), HOME_SECTIONS, 'hero links follow the page sections')
  assert.equal(HOME_CONTENT.heroSlots.at(-1).destination, 'about')
  assert.equal(HOME_CONTENT.heroSlots.at(-1).label, 'About Me')
  assert.equal(parseHomeSection('#home/ABOUT'), 'about')
  assert.equal(parseHomeSection('#home/unknown'), null)
  assert.equal(destinationHref({ kind: 'scene', key: 'collaborate' }), '/#home/collaborate')
  assert.equal(collaborateHomeRedirect('#collaborate', false), '#home/collaborate')
  assert.equal(collaborateHomeRedirect('#COLLABORATE', true), '#home/collaborate')
  assert.equal(collaborateHomeRedirect('#collaborate/chat', false), '#home/collaborate')
  assert.equal(collaborateHomeRedirect('#collaborate/chat', true), null)
  assert.equal(collaborateHomeRedirect('#work/example', false), null)
  assert.equal(collaborateHomeRedirect('#home/collaborate', false), null)

  const React = require('react')
  const { renderToStaticMarkup } = require('react-dom/server')
  const HomeHero = require(path.join(out, 'components/home/HomeHero.js')).default
  const html = renderToStaticMarkup(React.createElement(HomeHero, {
    slots: HOME_CONTENT.heroSlots, renderers: {}, introduction: HOME_CONTENT.introduction, onSectionLink() {},
  }))
  assert.match(html, /href="\/#home\/about" aria-label="About Me"/)
  assert.match(html, /class="home-hero-label-pixels">About Me<\/span>/)
  const notebookLink = html.match(/<a[^>]*href="\/#home\/about"[\s\S]*?<\/a>/)[0]
  assert(!/role="button"|aria-expanded=|<button/.test(notebookLink), 'notebook link must not contain another interactive control')
  assert(!html.includes('vibe'), 'the hero has no Vibe slot or link')
  assert(!html.includes('home-hero-mobile-dots'))
  assert(!html.includes('Tap the name to explore'))
  assert.match(html, /aria-label="Previous section"/)
  assert.match(html, /aria-label="Next section"/)
  assert(!html.includes('Pause automatic carousel'))
  assert.match(html, /home-hero-mobile-label[\s\S]*?href="\/#home\/work"[\s\S]*?class="home-hero-label-pixels">Work<\/span>/)
  assert.match(html, /class="home-hero-label-timer" aria-hidden="true" data-running="false" style="animation-duration:5000ms"/,
    'timer uses the five-second interval and remains decorative and inactive before mobile hydration')

  // Parse stylesheet syntax using the same PostCSS parser bundled by Next.
  const postcss = require('postcss')
  postcss.parse(fs.readFileSync(path.join(root, 'app/globals.css'), 'utf8'))
  console.log('PASS: swipe intent, wraparound, selection/navigation, 90–144% scale, mobile fit, About routing, accessible notebook and CSS syntax')
} finally {
  fs.rmSync(out, { recursive: true, force: true })
}
