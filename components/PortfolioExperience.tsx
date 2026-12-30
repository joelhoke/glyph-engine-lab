'use client'

import dynamic from 'next/dynamic'
import SceneCanvas, { SceneCanvasHandle, SceneTargetRegion } from './SceneCanvas'
import CanvasFallback from './CanvasFallback'
import SiteHeader from './SiteHeader'
import ExperienceTransition, { useExperienceTransition } from './ExperienceTransition'
// Work and Collaborate subtrees load on demand (next/dynamic): the landing's
// first paint is the vibe canvas, and the crawlable digests below carry their
// content in the static HTML, so deferring these chunks changes neither.
import { MIN_EXPANSION_RANGE_PX } from './work/expansionRange'
import VibeExperience, { VibeSurfaceStatus } from './vibe/VibeExperience'
import VibeToolbar from './vibe/VibeToolbar'
import AmbientCarousel from './vibe/AmbientCarousel'
import PondControl from './vibe/PondControl'
import SoundControl from './vibe/SoundControl'
import CreationToast from './vibe/CreationToast'
import SonificationOverlay from './vibe/SonificationOverlay'
import { PAINT_DEFAULT_BACKGROUND_COLOR, PAINT_DEFAULT_GLYPH_COLOR } from './vibe/PaintPanel'
import { useSonification } from './vibe/useSonification'
import { useClipRecorder } from './vibe/useClipRecorder'
import { useVibeControlLayout } from './vibe/useVibeControlLayout'
import HomePage from './home/HomePage'
import type { HomeGalleryProject } from './home/galleryProjects'
import TuningPanel from './tuning/TuningPanel'
import AnalyticsConsent from './AnalyticsConsent'
import { ExperienceMode, ExperienceSceneKey } from '../engine/types'
import { EXPERIENCE_SCENES, resolveScenePlayground } from '../engine/sceneConfig'
import { getWorkSlide, getWorkSlideHeroFit, getWorkSlideId, resolveWorkSlideScene, WORK_SLIDES } from '../content/work'
import {
  collaborateHomeRedirect,
  createHomeHistoryState,
  parseHomeSection,
  readHomeHistoryEntry,
  writeHomeHistoryEntry,
  createHomeScrollRecorder,
  SiteDestination,
} from '../engine/homeNavigation'
import { HomeSectionId } from '../content/home'
import {
  COLLABORATE_AI_GUIDE,
  COLLABORATE_CONTACT,
  COLLABORATE_ENERGIZING_STATEMENT,
  COLLABORATE_GUIDE_MINIMIZE_LABEL,
  COLLABORATE_GUIDE_PENDING_HEADING,
  COLLABORATE_GUIDE_POP_OUT_LABEL,
  COLLABORATE_GUIDE_RESUME,
  COLLABORATE_GUIDE_RESUME_PENDING_STATUS,
  COLLABORATE_GUIDE_RESUME_UNSEEN_STATUS,
  COLLABORATE_HEADLINE,
  COLLABORATE_SHOW_STARTERS,
  CONVERSATION_STARTERS,
  CollaborateTopic,
  getCollaborateStarter,
  resolveCollaborateScene,
} from '../content/collaborate'
import {
  COLLABORATE_CHAT_HASH,
  formatExperienceHash,
  parseExperienceHashTarget,
} from '../engine/experienceHash'
import {
  GUIDE_COMPANION_MIN_WIDTH_PX,
  GuidePresentation,
  resolveGuideExitPresentation,
  resolveGuideMinimizedStatus,
  resolveGuideSourceTarget,
  resolveGuideViewportCrossing,
} from './collaborate/guideNavigation'
import ChatShell from './collaborate/ChatShell'
import {
  beginGuideShare,
  beginTurn,
  createGuideConversation,
  failGuideShare,
  failTurn,
  GuideConversationDeps,
  GuideConversationState,
  guideMessagesForApi,
  latestAssistantTurn,
  parseGuideAnswer,
  resetGuideConversation,
  resolveGuideShare,
  resolveTurn,
  setGuideDraft,
} from './collaborate/guideConversation'
import {
  createDefaultDiagnosticsSnapshot,
  SceneDiagnosticsSnapshot,
} from '../engine/diagnostics'
import { QualityTier } from '../engine/qualityTiers'
import { SceneSourceSelection } from '../engine/animatedSource'
import {
  AMBIENT_SCENE_COUNT,
  AMBIENT_SCENES,
  ambientSceneIndex,
  buildSceneAmbientConfig,
  nextAmbientSceneId,
  resolveAmbientSceneId,
} from '../engine/ambientScenes'
import { LANDING_CANVAS_GRADIENT, ThemeName, resolveThemedSourceUrl } from '../engine/theme'
import { useSystemTheme } from '../engine/useSystemTheme'
import { resolvePlaygroundConfig } from '../engine/playgroundTheme'
import { AnalyticsClient, AnalyticsEvent } from '../engine/analytics'
import {
  APPROVED_PLAYGROUND_DEFAULTS,
  PlaygroundConfig,
} from '../engine/playgroundConfig'
import {
  getFriendlyUploadError,
  getVibePreset,
  VIBE_INVITATION,
  VIBE_PRESETS,
  VIBE_PRIVACY_NOTE,
  VIBE_UPLOAD_PENDING_LABEL,
} from '../content/vibe'
import {
  DEFAULT_UPLOADED_SVG_FILENAME,
  createSvgObjectUrl,
  readUploadedSvg,
} from '../engine/svgUpload'
import { readUploadedRaster } from '../engine/rasterUpload'
import { UNSUPPORTED_SOURCE_TYPE_ERROR, VisualSourceKind } from '../engine/visualSource'
import {
  createSourceUrlRegistry,
  resolveSourcePromotion,
  resolveUploadRoute,
} from '../engine/sourcePromotion'
import {
  PAINT_BRUSH_DIAMETER_DEFAULT,
  PAINT_BRUSH_DIAMETER_MAX,
  PAINT_BRUSH_DIAMETER_MIN,
  PaintSnapshot,
  PaintStatus,
  PaintToolConfig,
  clonePaintSnapshot,
  createEmptyPaintSnapshot,
} from '../engine/paint'
import { clampPondConfig, POND_DEFAULTS, PondCharacter, PondConfig } from '../engine/pondConfig'
import { SonificationDirection } from '../engine/sonificationConfig'
import { CLIP_DURATION_DEFAULT_MS } from '../engine/clipRecorder'
import {
  VibeHistory,
  VibeStateSnapshot,
  VibeTransactionKind,
  canRedoVibe,
  canUndoVibe,
  clearVibeHistory,
  cloneVibeConfig,
  createVibeHistory,
  pushTransaction,
  redoTransaction,
  undoTransaction,
} from '../engine/vibeHistory'
import {
  buildVibeMemento,
  createVibeMementoTracker,
  mementoConfigHash,
  mementoToVibeSnapshot,
} from '../engine/vibeMemento'
import {
  clearVibeSession,
  readVibeSession,
  writeVibeSession,
} from '../engine/vibeSessionStore'
import {
  CreationKind,
  fetchCreationState,
  saveCreation,
} from '../engine/creationClient'
import {
  FIELD_REVEAL_DEFAULTS,
  FieldRevealConfig,
  FieldRevealMode,
} from '../engine/introReveal'
import {
  APPROVED_SCENE_DEFAULTS,
  APPROVED_SOURCE_LAYOUT_DEFAULTS,
  APPROVED_HERO_FAN_DEFAULTS,
  formatHeroFanCss,
  heroFanCssProperties,
  HeroFanChange,
  HeroFanConfig,
  SceneConfig,
} from './tuning/tuningConfig'
import { loadSvgTargets, SourceLayoutConfig } from '../engine/svgTargetSource'
import {
  evaluateIntroSequence,
  getPhaseStartTime,
  getPrimaryActionProgresses,
  getStaggeredItemProgress,
  getTotalDuration,
  IntroPhase,
  IntroSequenceSnapshot,
  nextPhase,
  portfolioIntroPreset,
  previousPhase,
} from '../engine/introSequence'
import { MouseEvent as ReactMouseEvent, useEffect, useId, useMemo, useRef, useState } from 'react'

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/** Intro-sequence option count (work/vibe/collaborate). Diagnostics only:
 *  since the homepage-redesign landing replaced the doorway cards, no DOM is
 *  gated on the sequence — the rAF loop still computes the option progress
 *  stream for the tuning panel readouts. */
const PRIMARY_ACTION_COUNT = 3

/** Deep-enough copy for playground configs: the palette array must not be
 *  shared between state and the authored defaults. */
function clonePlaygroundConfig(config: PlaygroundConfig): PlaygroundConfig {
  return { ...config, glyphPalette: [...config.glyphPalette] }
}

const isTuningMode = () => {
  if (process.env.NODE_ENV !== 'development' || typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('debug') === 'true'
}

type SequenceDiagnostics = {
  phase: IntroPhase
  elapsedMs: number
  phaseProgress: number
  overallProgress: number
  logoScale: number
  optionsProgress: number
  optionsVisible: boolean
  optionsReady: boolean
  optionItemProgress: number[]
  effectiveOptionStaggerMs: number
  effectiveOptionItemDurationMs: number
  timingFallbackActive: boolean
  actionsInert: boolean
  speed: number
  documentHidden: boolean
  targetCount: number
}

type SequenceController = {
  startTime: number
  pausedElapsed: number
  paused: boolean
  speed: number
  wasPlayingBeforeHidden: boolean
}

const BASE_DOCUMENT_TITLE = 'joel hoke design'

// Clear keeps the slow drifting motes over the existing gradient and glyph
// field. It is fixed from the first frame, with no live weather request.
const DEFAULT_HERO_AMBIENT = {
  ...buildSceneAmbientConfig('clear'),
  interactionStrength: 0.6,
  backdropOpacity: 0,
}

// On-demand tab experiences. ssr:false is safe here: the static export always
// prerenders the landing (hash routing resolves client-side), and the
// visually-hidden digests below keep the work/collaborate content in the
// SSR HTML for crawlers. SceneCanvas itself is NEVER deferred.
const WorkExperience = dynamic(() => import('./work/WorkExperience'), { ssr: false })
const CollaborateExperience = dynamic(() => import('./collaborate/CollaborateExperience'), {
  ssr: false,
})

/** The visitor-supplied source for the vibe field: an uploaded SVG or raster
 *  image (registry-owned blob: URL), or a preset's built-in SVG. */
type UploadedSourceState = {
  kind: VisualSourceKind
  url: string
  filename: string
}

export default function PortfolioExperience({ galleryProjects = [] }: { galleryProjects?: HomeGalleryProject[] }) {
  // System light/dark theme (feature/light-dark): 'dark' on the first paint,
  // the real preference after hydration, live updates on OS changes. Drives
  // the canvas colors and the CSS is handled by globals.css media queries.
  const theme = useSystemTheme()
  // Shell state: intro → work ↔ vibe ↔ collaborate. Starts at intro unless a
  // deep-link hash resolves to a mode on mount (handled below).
  const [experience, setExperience] = useState<ExperienceMode>('intro')
  // Stable mirror for the mount-once hash listener, whose closure would
  // otherwise capture the initial mode forever.
  const experienceRef = useRef<ExperienceMode>('intro')
  useEffect(() => {
    experienceRef.current = experience
  }, [experience])
  const [tuningMode, setTuningMode] = useState(false)
  const [qualityTierOverride, setQualityTierOverride] = useState<QualityTier | null>(null)
  const { displayed, phase: transitionPhase } = useExperienceTransition(experience)
  const modeHeadingRef = useRef<HTMLHeadingElement | null>(null)

  // Active work slide (intro first, then one project slide per story).
  // Controlled here (not inside WorkExperience) so the same index drives both
  // the foreground slide and the canvas descriptor.
  const [workSlideIndex, setWorkSlideIndex] = useState(0)

  // Work card expansion progress (0 = compact hero+card, 1 = full-height
  // reading panel). Controlled here because this component coordinates the
  // inputs: in-card scrolling (via WorkExperience), gap gestures outside the
  // card, and the measured glyph region those gestures must avoid. Gap
  // gestures are additionally gated on the expansion metrics reported up from
  // WorkExperience — a non-scrollable slide (the intro) never expands — and
  // accumulate against the same expansion range the card uses.
  const [workExpansionProgress, setWorkExpansionProgress] = useState(0)
  // Live mirrors for the passive window listeners (state is too stale
  // mid-gesture); gap commits are rAF-coalesced like the card's.
  const workExpansionProgressRef = useRef(0)
  const workOverflowEligibleRef = useRef(false)
  const workExpansionRangeRef = useRef(MIN_EXPANSION_RANGE_PX)
  const workGapRafRef = useRef<number | null>(null)
  const workGapPendingRef = useRef(0)

  // Resolved work scene: the work baseline merged with the active slide's
  // source, palette/background, and behavior overrides.
  const workDescriptor = useMemo(
    () => resolveWorkSlideScene(EXPERIENCE_SCENES.work, getWorkSlide(workSlideIndex)),
    [workSlideIndex],
  )

  // Work glyph stage: the active slide's hero-fit policy decides the canvas
  // target region. 'viewport' (the Microsoft intro's wide wordmark) keeps
  // MAIN's full-viewport sampling size — viewport-sized bounds centered on
  // the stage's center — so the glyphs render at their original scale,
  // shifted directionally up, with a slight intentional overlap behind the
  // compact card. 'stage' passes the measured stage rectangle directly.
  // 'balanced' (every project story) interpolates halfway between the two,
  // centered on the stage: larger than stage fit, smaller than viewport fit.
  // The stage rect itself always stays the gesture-dedication area (and
  // never changes with card expansion, so expansion never morphs the
  // canvas). Measured with a ResizeObserver on the stage (plus its layout
  // wrapper, whose size shifts the stage's position) and window
  // resize/orientationchange; values are rounded to whole CSS px so only
  // real changes propagate.
  const glyphStageRef = useRef<HTMLDivElement | null>(null)
  const workHeroFit = getWorkSlideHeroFit(getWorkSlide(workSlideIndex))
  const [workTargetRegion, setWorkTargetRegion] = useState<SceneTargetRegion | null>(null)
  useEffect(() => {
    if (displayed !== 'work') {
      setWorkTargetRegion(null)
      return
    }
    const stage = glyphStageRef.current
    if (!stage) return
    const measure = () => {
      const rect = stage.getBoundingClientRect()
      const vw = window.visualViewport?.width ?? window.innerWidth
      const vh = window.visualViewport?.height ?? window.innerHeight
      if (rect.width <= 1 || rect.height <= 1) {
        setWorkTargetRegion((prev) => (prev === null ? prev : null))
        return
      }
      // Viewport-fit bounds: viewport-sized, centered on the stage center.
      const viewportBounds = {
        x: rect.left + rect.width / 2 - vw / 2,
        y: rect.top + rect.height / 2 - vh / 2,
        width: vw,
        height: vh,
      }
      const stageBounds = { x: rect.left, y: rect.top, width: rect.width, height: rect.height }
      // 'balanced': halfway between stage and viewport bounds, component by
      // component — both share the stage center, so the midpoint does too.
      const balancedBounds = {
        x: (stageBounds.x + viewportBounds.x) / 2,
        y: (stageBounds.y + viewportBounds.y) / 2,
        width: (stageBounds.width + viewportBounds.width) / 2,
        height: (stageBounds.height + viewportBounds.height) / 2,
      }
      const raw =
        workHeroFit === 'viewport'
          ? viewportBounds
          : workHeroFit === 'stage'
            ? stageBounds
            : balancedBounds
      const next: SceneTargetRegion = {
        x: Math.round(raw.x),
        y: Math.round(raw.y),
        width: Math.round(raw.width),
        height: Math.round(raw.height),
      }
      setWorkTargetRegion((prev) => {
        if (
          prev !== null &&
          prev.x === next.x &&
          prev.y === next.y &&
          prev.width === next.width &&
          prev.height === next.height
        ) {
          return prev
        }
        return next
      })
    }
    measure()
    let observer: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure)
      observer.observe(stage)
      if (stage.parentElement) observer.observe(stage.parentElement)
    }
    window.addEventListener('resize', measure)
    window.addEventListener('orientationchange', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('orientationchange', measure)
    }
    // transitionPhase: the entrance morph transforms the foreground without
    // RESIZING the stage, so the initial measurement can be mid-flight —
    // re-measure once the transition settles.
  }, [displayed, workHeroFit, transitionPhase])

  // Dev-only debug surface for scripts/dev/work-visual-smoke.js (?debug=true):
  // the resolved hero fit and target region for the active slide.
  useEffect(() => {
    if (!tuningMode) return
    ;(window as unknown as { __workHero?: unknown }).__workHero = {
      fit: workHeroFit,
      region: workTargetRegion,
    }
  }, [tuningMode, workHeroFit, workTargetRegion])

  // Keep the gap-gesture mirror in sync with the controlled state (card-side
  // commits from WorkExperience also move it).
  useEffect(() => {
    workExpansionProgressRef.current = workExpansionProgress
  }, [workExpansionProgress])

  // Leaving Work always returns the card to the compact state.
  useEffect(() => {
    if (displayed !== 'work') {
      workExpansionProgressRef.current = 0
      workOverflowEligibleRef.current = false
      workExpansionRangeRef.current = MIN_EXPANSION_RANGE_PX
      setWorkExpansionProgress(0)
    }
  }, [displayed])

  // Gap gestures: wheel/trackpad or touch in the empty gap OUTSIDE the card
  // scrubs the expansion progress against the same expansion range the card
  // reports (compactCardTop - expandedCardTop) — but never inside the
  // measured glyph region, which stays dedicated to canvas interaction. The
  // gaps are pointer-transparent, so these gestures land on the canvas; the
  // window listeners observe them without intercepting (all passive). Gap
  // input mirrors the card's own state machine (WorkExperience): downward
  // input expands first, then scrolls the card content once expansion
  // saturates; upward input scrolls the content back to its top first, then
  // contracts with the remainder. Non-overflowing slides ignore gap input
  // entirely.
  useEffect(() => {
    if (displayed !== 'work') return
    const commitGapProgress = (next: number) => {
      const clamped = Math.min(1, Math.max(0, next))
      if (clamped === workExpansionProgressRef.current) return
      workExpansionProgressRef.current = clamped
      workGapPendingRef.current = clamped
      if (workGapRafRef.current === null) {
        workGapRafRef.current = requestAnimationFrame(() => {
          workGapRafRef.current = null
          setWorkExpansionProgress(workGapPendingRef.current)
        })
      }
    }
    const gapRangePx = () => Math.max(workExpansionRangeRef.current, MIN_EXPANSION_RANGE_PX)
    const gapViewport = () => document.querySelector('.work-experience-viewport')
    // Top-of-content threshold, matching WorkExperience's TOP_EPSILON.
    const TOP_EPSILON = 1
    // Mirrors the card's applyVerticalInput (WorkExperience) for gestures
    // landing in the gap: expansion consumes downward input first and the
    // excess scrolls the card content; upward input scrolls the content back
    // to its top before contracting.
    const applyGapDelta = (deltaPx: number) => {
      if (!workOverflowEligibleRef.current || deltaPx === 0) return
      const viewport = gapViewport()
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (deltaPx > 0) {
        const progress = workExpansionProgressRef.current
        if (progress < 1) {
          if (reduced) {
            commitGapProgress(1)
            return
          }
          const range = gapRangePx()
          const used = Math.min(deltaPx, (1 - progress) * range)
          commitGapProgress(progress + used / range)
          const excess = deltaPx - used
          if (viewport) viewport.scrollTop = excess > 0 ? viewport.scrollTop + excess : 0
        } else if (viewport) {
          // Fully expanded: the gap delta scrolls the card content.
          viewport.scrollTop += deltaPx
        }
        return
      }
      const up = -deltaPx
      const scrollTop = viewport ? viewport.scrollTop : 0
      if (viewport && scrollTop > TOP_EPSILON) {
        if (scrollTop - up > TOP_EPSILON) {
          viewport.scrollTop = scrollTop - up
        } else {
          // Crossing the top boundary: finish the content scroll, then
          // contract with the unused delta.
          viewport.scrollTop = 0
          commitGapProgress(reduced ? 0 : workExpansionProgressRef.current - (up - scrollTop) / gapRangePx())
        }
        return
      }
      commitGapProgress(reduced ? 0 : workExpansionProgressRef.current - up / gapRangePx())
    }
    const isInCard = (target: EventTarget | null) =>
      target instanceof Element &&
      !!(target.closest('.work-experience') || target.closest('.work-lightbox'))
    const isInGlyphRegion = (x: number, y: number) => {
      const rect = glyphStageRef.current?.getBoundingClientRect()
      return (
        !!rect &&
        rect.width > 1 &&
        rect.height > 1 &&
        x >= rect.left &&
        x <= rect.right &&
        y >= rect.top &&
        y <= rect.bottom
      )
    }
    const handleWheel = (event: globalThis.WheelEvent) => {
      if (isInCard(event.target)) return
      if (isInGlyphRegion(event.clientX, event.clientY)) return
      applyGapDelta(event.deltaY)
    }
    // Gesture dedication is decided where the touch BEGINS: a swipe that
    // starts in the glyph region never scrubs the card, even if it travels
    // over the gap. Like the card, gap touch is ABSOLUTE — computed from the
    // gesture's starting Y, starting progress, and starting content scroll.
    let touch: {
      startY: number
      startProgress: number
      startScrollTop: number
      allowed: boolean
    } | null = null
    const handleTouchStart = (event: globalThis.TouchEvent) => {
      const point = event.touches[0]
      if (!point) {
        touch = null
        return
      }
      touch = {
        startY: point.clientY,
        startProgress: workExpansionProgressRef.current,
        startScrollTop: gapViewport()?.scrollTop ?? 0,
        allowed: !isInCard(event.target) && !isInGlyphRegion(point.clientX, point.clientY),
      }
    }
    // The gesture's total distance maps onto progress * range + scrollTop:
    // it completes expansion first, then scrolls the card content; reversing
    // scrolls the content back to its top before contracting (the same
    // handoff as the card's own touch scrub in WorkExperience).
    const handleTouchMove = (event: globalThis.TouchEvent) => {
      if (!touch?.allowed) return
      const point = event.touches[0]
      if (!point) return
      if (!workOverflowEligibleRef.current) return
      const dy = touch.startY - point.clientY
      const viewport = gapViewport()
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        if (dy > 0 && workExpansionProgressRef.current < 1) {
          commitGapProgress(1)
        } else if (
          dy < 0 &&
          (!viewport || viewport.scrollTop <= TOP_EPSILON) &&
          workExpansionProgressRef.current > 0
        ) {
          if (viewport) viewport.scrollTop = 0
          commitGapProgress(0)
        } else if (viewport && workExpansionProgressRef.current === 1) {
          // Expansion already snapped open: the gesture scrolls content.
          viewport.scrollTop = Math.max(0, touch.startScrollTop + dy)
        }
        return
      }
      const range = gapRangePx()
      const total = Math.max(0, touch.startProgress * range + touch.startScrollTop + dy)
      commitGapProgress(total / range)
      if (viewport) viewport.scrollTop = Math.max(0, total - range)
    }
    const handleTouchEnd = () => {
      touch = null
    }
    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchmove', handleTouchMove, { passive: true })
    window.addEventListener('touchend', handleTouchEnd)
    window.addEventListener('touchcancel', handleTouchEnd)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
      window.removeEventListener('touchcancel', handleTouchEnd)
      if (workGapRafRef.current !== null) cancelAnimationFrame(workGapRafRef.current)
      workGapRafRef.current = null
    }
  }, [displayed])

  // Selected conversation starter. Controlled here (not inside
  // CollaborateExperience) so the same state also drives the canvas descriptor.
  const [collaborateStarterId, setCollaborateStarterId] = useState<string | null>(null)

  // Latest guide answer topic, reported up from CollaborateExperience so the
  // canvas morphs to the authored per-topic treatment (null = starter/baseline).
  const [collaborateGuideTopic, setCollaborateGuideTopic] = useState<CollaborateTopic | null>(null)

  // Collaborate now lives on Home; only full-screen chat uses this scene.
  // Empty-session chat deep links resolve to the homepage phone.
  const [collaborateView, setCollaborateView] = useState<'landing' | 'chat'>('chat')

  // Guide conversation session (page-load memory only — NO browser storage).
  // Owned here so it survives landing ↔ chat navigation. Created lazily in an
  // effect so server-rendered markup never depends on the session id.
  const [guideState, setGuideState] = useState<GuideConversationState | null>(null)
  const guideStateRef = useRef<GuideConversationState | null>(null)
  const guideDepsRef = useRef<GuideConversationDeps>({
    now: () => Date.now(),
    id: () =>
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `s-${Math.random().toString(36).slice(2)}${Date.now().toString(36)}`,
  })
  const chatHeadingRef = useRef<HTMLHeadingElement | null>(null)
  useEffect(() => {
    const initial = createGuideConversation(guideDepsRef.current)
    guideStateRef.current = initial
    setGuideState(initial)
  }, [])

  const applyGuideState = (next: GuideConversationState) => {
    guideStateRef.current = next
    setGuideState(next)
  }

  // Guide presentation: how the conversation appears while the visitor
  // browses. 'page' = the inline Home phone or full #collaborate/chat view; 'companion' =
  // docked panel alongside Work/Vibe (wide viewports); 'minimized' = resume
  // bar/pill. Page memory only — no storage, no new URLs. The narrow-viewport
  // modal overlay is a flag on top of 'minimized', not a fourth presentation.
  const [guidePresentation, setGuidePresentation] = useState<GuidePresentation>('page')
  const [guideOverlayOpen, setGuideOverlayOpen] = useState(false)
  // An answer that arrived while the transcript was out of view (minimized).
  const [guideUnseenAnswer, setGuideUnseenAnswer] = useState(false)
  const guideResumeRef = useRef<HTMLButtonElement | null>(null)
  const guideOverlayRef = useRef<HTMLDivElement | null>(null)
  // Focus-restore flags: set by the user action, consumed by the effect that
  // runs once the destination control is mounted.
  const guideResumeFocusRef = useRef(false)
  const guideMinimizeFocusRef = useRef(false)
  const guideOverlayRestoreFocusRef = useRef(false)

  // Companion breakpoint (960px): drives the pop-out/minimize labels and the
  // resume target, and the crossing effect below minimizes an open companion.
  const [guideWideViewport, setGuideWideViewport] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia(`(min-width: ${GUIDE_COMPANION_MIN_WIDTH_PX}px)`).matches,
  )
  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${GUIDE_COMPANION_MIN_WIDTH_PX}px)`)
    const update = () => setGuideWideViewport(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Viewport crossing: an open companion minimizes below the breakpoint (and
  // any open overlay closes) — widening never reopens a minimized chat.
  useEffect(() => {
    const width = window.innerWidth
    setGuidePresentation((current) => resolveGuideViewportCrossing(current, width))
    if (width >= GUIDE_COMPANION_MIN_WIDTH_PX) setGuideOverlayOpen(false)
  }, [guideWideViewport])

  // Sealed analytics client (Stage 5): no-op until the visitor opts in via
  // the consent UI; every track call is silent on failure.
  const analyticsClientRef = useRef<AnalyticsClient | null>(null)
  const trackEvent = (event: AnalyticsEvent) => {
    try {
      analyticsClientRef.current?.track(event)
    } catch {
      /* silent */
    }
  }

  // Consented public events: experience and story views.
  useEffect(() => {
    trackEvent({ name: 'experience_view', params: { experience: displayed } })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed])
  useEffect(() => {
    if (displayed !== 'work') return
    // story_view is project-only: the intro slide is mode copy, not a story.
    const slide = getWorkSlide(workSlideIndex)
    if (slide.kind !== 'project') return
    trackEvent({ name: 'story_view', params: { story_id: slide.story.id } })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workSlideIndex, displayed])

  // Resolved collaborate scene: the collaborate baseline merged with the
  // selected starter's glyph phrase, or — when the guide has answered — the
  // authored treatment for the latest answer's topic (topic wins).
  const collaborateDescriptor = useMemo(
    () =>
      resolveCollaborateScene(
        EXPERIENCE_SCENES.collaborate,
        getCollaborateStarter(collaborateStarterId),
        collaborateGuideTopic,
      ),
    [collaborateStarterId, collaborateGuideTopic],
  )

  useEffect(() => {
    setTuningMode(isTuningMode())
  }, [])

  // Editable working copies of authored configuration. The intro sequence
  // timing is fixed (portfolioIntroPreset); the RAF loop reads it through a
  // stable ref so the tick closure never goes stale.
  const timingRef = useRef(portfolioIntroPreset.timing)

  const [sceneConfig, setSceneConfig] = useState<SceneConfig>(() => ({
    ...APPROVED_SCENE_DEFAULTS,
  }))

  const [sourceLayout, setSourceLayout] = useState<SourceLayoutConfig>(() => ({
    ...APPROVED_SOURCE_LAYOUT_DEFAULTS,
  }))

  // Field reveal shape per mode (rise offset, stagger order/spread, duration):
  // editable working copies of the shipped defaults for the tuning panel; the
  // landing entry seeds from the intro preset's reveal sibling.
  const [fieldRevealConfig, setFieldRevealConfig] = useState<
    Record<FieldRevealMode, FieldRevealConfig>
  >(() => ({
    landing: { ...portfolioIntroPreset.reveal },
    work: { ...FIELD_REVEAL_DEFAULTS.work },
    vibe: { ...FIELD_REVEAL_DEFAULTS.vibe },
    collaborate: { ...FIELD_REVEAL_DEFAULTS.collaborate },
  }))

  // Vibe's editable composition. Seeded from the generic playground defaults
  // so the intro keeps its established look; on entering vibe it adopts the
  // curated default composition from the scene descriptor until the visitor
  // changes anything themselves (tracked by vibeTouchedRef).
  const [playgroundConfig, setPlaygroundConfig] = useState<PlaygroundConfig>(() =>
    clonePlaygroundConfig(APPROVED_PLAYGROUND_DEFAULTS),
  )
  const vibeTouchedRef = useRef(false)

  // Stable theme mirror for deferred/imperative readers (the scene-adoption
  // effect, preset/reset handlers) so they never capture a stale theme.
  const themeRef = useRef<ThemeName>(theme)
  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  /** The vibe default composition resolved against a theme — the entry
   *  adoption, the live system-follow, and the reset target. */
  const resolveVibeDefault = (forTheme: ThemeName): PlaygroundConfig =>
    resolvePlaygroundConfig(EXPERIENCE_SCENES.vibe.themedPlayground, forTheme)

  // Theme follow-through (feature/light-dark): while the vibe composition is
  // untouched, the default tracks the system theme live. This is deliberately
  // NOT a vibe-history transaction and never sets vibeTouchedRef — a theme
  // change is not a visitor edit, and an applied preset or any manual edit
  // sticks across later system changes.
  const vibeThemeAppliedRef = useRef<ThemeName>(theme)
  useEffect(() => {
    if (vibeThemeAppliedRef.current === theme) return
    vibeThemeAppliedRef.current = theme
    if (vibeTouchedRef.current) return
    const resolved = resolveVibeDefault(theme)
    setPlaygroundConfig(resolved)
    playgroundConfigRef.current = cloneVibeConfig(resolved)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme])

  // Ambient effect changes (Vibe Off/Weather/Matrix selector). Undo/redo
  // replays are excluded: analytics fire on the forward action only. The ref
  // counts history-applied ambient-mode changes not yet consumed by the
  // effect below (applyVibeSnapshot increments it only when the applied
  // snapshot actually changes the mode, so increments and suppressed changes
  // pair up exactly).
  const ambientMode = playgroundConfig.ambient.mode
  const prevAmbientModeRef = useRef(ambientMode)
  const vibeAmbientHistoryAppliesRef = useRef(0)
  useEffect(() => {
    if (prevAmbientModeRef.current !== ambientMode) {
      prevAmbientModeRef.current = ambientMode
      if (vibeAmbientHistoryAppliesRef.current > 0) {
        vibeAmbientHistoryAppliesRef.current -= 1
      } else {
        trackEvent({ name: 'effect_change', params: { mode: ambientMode } })
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ambientMode])

  const sceneCanvasRef = useRef<SceneCanvasHandle>(null)

  const [uploadedSource, setUploadedSource] = useState<UploadedSourceState | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [uploadPending, setUploadPending] = useState(false)

  // Vibe presentation (Stage 3): the invitation card and the control dock
  // are mutually exclusive, and the open state lives here so the card can
  // unmount entirely and restore focus to its CTA when the dock closes.
  const [vibeControlsOpen, setVibeControlsOpen] = useState(false)
  const vibeCtaRef = useRef<HTMLButtonElement | null>(null)
  const vibeControlsWasOpenRef = useRef(false)
  const vibeDockId = useId().replace(/:/g, '-')
  const vibeToolbarId = `vibe-toolbar-${vibeDockId}`

  // Ambient scene carousel (session-only UI around the config transaction):
  // the wipe lock disables the nav buttons while a scene transition runs,
  // and the temporary top-center chip names the freshly applied scene.
  const [ambientWipeActive, setAmbientWipeActive] = useState(false)
  const [ambientSceneLabel, setAmbientSceneLabel] = useState<string | null>(null)
  const ambientSceneLabelTimeoutRef = useRef<number | null>(null)

  // Sound control (session-only): expansion state only — playback/config live
  // in useSonification. Expanding never starts audio.
  const [soundExpanded, setSoundExpanded] = useState(false)

  // Vibe-only paint tool state (session-only; never URL-persisted) and the
  // live overlay status reported by the canvas.
  const [paintTool, setPaintTool] = useState<PaintToolConfig>({
    enabled: false,
    tool: 'paint',
    glyphColor: PAINT_DEFAULT_GLYPH_COLOR,
    backgroundColor: 'none',
    brushDiameter: PAINT_BRUSH_DIAMETER_DEFAULT,
  })
  const [paintStatus, setPaintStatus] = useState<PaintStatus | null>(null)

  // Unified Vibe undo/redo history (launch item 6): one transaction stack
  // covering config, text, presets, uploads, paint-tool, paint strokes, and
  // clear paint. The canUndo/canRedo React state only updates on
  // history-structure changes (and upload lifecycle), never per keystroke.
  const vibeHistoryRef = useRef<VibeHistory>(createVibeHistory())
  const [vibeCanUndo, setVibeCanUndo] = useState(false)
  const [vibeCanRedo, setVibeCanRedo] = useState(false)
  // Vibe creations (feature/vibe-creations): the tracker watches raw recorded
  // transactions plus corner-element touches; once the session qualifies, a
  // trailing-debounce autosave keeps the session's ONE archive row updated to
  // the visitor's latest work (server upserts by vibeSessionIdRef).
  // lastCreationHashRef dedupes repeat saves of an unchanged composition.
  const mementoTrackerRef = useRef(createVibeMementoTracker())
  const vibeSessionIdRef = useRef(crypto.randomUUID())
  const lastCreationHashRef = useRef<string | null>(null)
  const mementoSaveTimeoutRef = useRef<number | null>(null)
  const mementoSaveInFlightRef = useRef(false)
  const mementoSaveDirtyRef = useRef(false)
  const creationToastShownRef = useRef(false)
  const [creationToastOpen, setCreationToastOpen] = useState(false)
  // Paint stashed when leaving vibe mode (the overlay must not bleed onto
  // other modes' scenes); restored on return. Data-only — the undo history
  // and lastPaintSnapshotRef stay intact across mode switches.
  const stashedPaintRef = useRef<PaintSnapshot | null>(null)
  // Session-store persist debounce (sessionStorage mirror of the live vibe
  // state so the composition survives SPA navigation for the whole tab).
  const vibeSessionPersistTimeoutRef = useRef<number | null>(null)
  // Latest paint-overlay state: the "before" for the next stroke transaction
  // (the canvas only reports stroke ENDS, so this is tracked continuously).
  const lastPaintSnapshotRef = useRef<PaintSnapshot>(createEmptyPaintSnapshot())
  // Stable mirrors so async/deferred handlers (uploads, keyboard shortcuts)
  // never read stale render closures.
  const playgroundConfigRef = useRef(playgroundConfig)
  const paintToolRef = useRef(paintTool)
  const uploadPendingRef = useRef(uploadPending)
  useEffect(() => {
    playgroundConfigRef.current = playgroundConfig
  }, [playgroundConfig])
  useEffect(() => {
    paintToolRef.current = paintTool
  }, [paintTool])
  useEffect(() => {
    uploadPendingRef.current = uploadPending
    syncVibeHistoryFlags()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uploadPending])

  // Accessible confirmation for paint-destructive actions (upload, preset,
  // parametric enter/leave, variant change, leaving vibe). Holds the action
  // to run when the visitor confirms discarding their paint.
  const [pendingPaintAction, setPendingPaintAction] = useState<(() => void) | null>(null)
  const paintConfirmCancelRef = useRef<HTMLButtonElement | null>(null)
  const paintConfirmRestoreFocusRef = useRef<Element | null>(null)

  const hasPaint = () => {
    const status = sceneCanvasRef.current?.getPaintStatus()
    return !!status && status.strokeCount > 0
  }

  const withPaintConfirmation = (action: () => void) => {
    if (hasPaint()) {
      paintConfirmRestoreFocusRef.current = document.activeElement
      setPendingPaintAction(() => action)
    } else {
      action()
    }
  }

  const cancelPendingPaintAction = () => {
    setPendingPaintAction(null)
    const restore = paintConfirmRestoreFocusRef.current
    if (restore instanceof HTMLElement) restore.focus()
  }

  const confirmPendingPaintAction = () => {
    const action = pendingPaintAction
    setPendingPaintAction(null)
    action?.()
    const restore = paintConfirmRestoreFocusRef.current
    if (restore instanceof HTMLElement) restore.focus()
  }

  useEffect(() => {
    if (pendingPaintAction) {
      paintConfirmCancelRef.current?.focus()
    }
  }, [pendingPaintAction])

  // Photoshop-style brush sizing while painting: [ and ] adjust the brush by
  // 4 px (16 px with Shift), clamped to the brush bounds. Ignored while the
  // visitor is typing in a form field.
  useEffect(() => {
    const handleBrushKeys = (event: KeyboardEvent) => {
      if (displayed !== 'vibe' || !paintTool.enabled) return
      const tag = (event.target as HTMLElement | null)?.tagName.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return
      if (event.key !== '[' && event.key !== ']') return
      event.preventDefault()
      const delta = (event.key === ']' ? 1 : -1) * (event.shiftKey ? 16 : 4)
      const next = Math.min(
        PAINT_BRUSH_DIAMETER_MAX,
        Math.max(PAINT_BRUSH_DIAMETER_MIN, paintToolRef.current.brushDiameter + delta),
      )
      if (next === paintToolRef.current.brushDiameter) return
      handlePaintToolChange({ brushDiameter: next }, 'brushDiameter')
    }
    window.addEventListener('keydown', handleBrushKeys)
    return () => window.removeEventListener('keydown', handleBrushKeys)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed, paintTool.enabled])

  // Object-URL lifecycle: SVG and raster uploads hold blob: URLs, all owned
  // by one registry (engine/sourcePromotion) so every revocation is
  // exactly-once. URLs referenced by any retained vibe-history entry (or the
  // live source) must stay valid, so revocation happens only when a candidate
  // fails or goes stale, when history entries are trimmed/cleared, on reset,
  // or on unmount — never when a source is replaced (the replacing
  // transaction's before-snapshot still references it).
  const uploadedSourceRef = useRef<UploadedSourceState | null>(null)
  const urlRegistryRef = useRef(
    createSourceUrlRegistry((url) => URL.revokeObjectURL(url)),
  )
  // Upload request generation: only the newest attempt may promote a source
  // or touch the pending/error state; stale attempts release their candidate
  // URL and exit without disturbing the winner.
  const uploadRequestRef = useRef(0)
  useEffect(() => {
    uploadedSourceRef.current = uploadedSource
  }, [uploadedSource])
  useEffect(() => {
    return () => {
      urlRegistryRef.current.releaseOrphans(new Set())
    }
  }, [])

  // Release guard handed to the history module: never revoke the live source
  // (trimming can surface an URL the field still samples). The registry
  // no-ops on URLs it does not own (preset /assets paths, data: URLs).
  const releaseOrphanedUrl = (url: string) => {
    if (uploadedSourceRef.current?.url === url) return
    urlRegistryRef.current.release(url)
  }

  // --- Unified vibe history (launch item 6) --------------------------------

  const syncVibeHistoryFlags = () => {
    setVibeCanUndo(canUndoVibe(vibeHistoryRef.current, uploadPendingRef.current))
    setVibeCanRedo(canRedoVibe(vibeHistoryRef.current, uploadPendingRef.current))
  }

  /** Snapshot the full vibe state (config + paint tool + paint + upload).
   *  The paint component rides lastPaintSnapshotRef — pass an override when
   *  the canvas state just changed synchronously. */
  const captureVibeSnapshot = (paintOverride?: PaintSnapshot): VibeStateSnapshot => ({
    config: cloneVibeConfig(playgroundConfigRef.current),
    paintTool: { ...paintToolRef.current },
    paint: paintOverride
      ? clonePaintSnapshot(paintOverride)
      : clonePaintSnapshot(lastPaintSnapshotRef.current),
    upload: uploadedSourceRef.current ? { ...uploadedSourceRef.current } : null,
  })

  const recordVibeTransaction = (
    kind: VibeTransactionKind,
    key: string | null,
    before: VibeStateSnapshot,
    after: VibeStateSnapshot,
  ) => {
    const transaction = { kind, key, before, after }
    pushTransaction(vibeHistoryRef.current, transaction, releaseOrphanedUrl)
    syncVibeHistoryFlags()
    // Creations tracker rides the SAME raw recording calls (pre-coalescing),
    // so repeated slider nudges still accrue engagement steps.
    mementoTrackerRef.current.recordTransaction(transaction)
    scheduleMementoAutosave()
    scheduleVibeSessionPersist()
  }

  /** Downscaled JPEG of the live field for the archive card: long edge
   *  capped at 640px (same staging-canvas read-back idiom as the clip
   *  recorder), far under the server's 1 MB thumb limit. Null on failure —
   *  a save proceeds without a thumb. */
  const captureCreationThumb = (): Promise<Blob | null> => {
    const canvas = sceneCanvasRef.current?.getCanvas()
    if (!canvas || canvas.width === 0 || canvas.height === 0) return Promise.resolve(null)
    const scale = Math.min(1, 640 / Math.max(canvas.width, canvas.height))
    const staging = document.createElement('canvas')
    staging.width = Math.max(1, Math.round(canvas.width * scale))
    staging.height = Math.max(1, Math.round(canvas.height * scale))
    const stagingCtx = staging.getContext('2d')
    if (!stagingCtx) return Promise.resolve(null)
    try {
      stagingCtx.drawImage(canvas, 0, 0, staging.width, staging.height)
    } catch {
      return Promise.resolve(null)
    }
    return new Promise((resolve) => {
      try {
        staging.toBlob((blob) => resolve(blob), 'image/jpeg', 0.82)
      } catch {
        resolve(null)
      }
    })
  }

  /** Save the current composition to the gallery archive. Fire-and-forget:
   *  never throws, silent on failure, deduped on the memento's config hash
   *  within the session. Autosaves carry the session id so the server updates
   *  the session's one row to the latest work; exports stay insert-only. */
  const saveCurrentCreation = async (kind: CreationKind, media?: Blob): Promise<void> => {
    try {
      const snapshot = captureVibeSnapshot()
      // The pond is session-only for live play but part of a SAVED piece:
      // a creation archived with the pond on reopens with the pond on.
      const memento = buildVibeMemento(snapshot, {
        pond: pondEnabledRef.current
          ? { enabled: true, character: pondCharacterRef.current }
          : undefined,
      })
      const hash = await mementoConfigHash(memento)
      if (hash === lastCreationHashRef.current) return
      const thumb = (await captureCreationThumb()) ?? undefined
      // An oversize clip degrades to a plain image save (thumb only).
      let saveKind: CreationKind = kind
      let mediaBlob: Blob | undefined
      if (kind === 'clip' && media && media.size <= 25 * 1024 * 1024) {
        mediaBlob = media
      } else if (kind === 'clip') {
        saveKind = 'image'
      }
      // A visitor upload still live as a blob: URL goes along so the server
      // can restore the source later (5 MB cap, images only).
      let source: Blob | undefined
      const uploadUrl = snapshot.upload?.url
      if (uploadUrl && uploadUrl.startsWith('blob:')) {
        try {
          const blob = await (await fetch(uploadUrl)).blob()
          if (blob.size <= 5 * 1024 * 1024) source = blob
        } catch {
          /* the save proceeds without a restorable source */
        }
      }
      const result = await saveCreation({
        kind: saveKind,
        memento,
        configHash: hash,
        thumb,
        media: mediaBlob,
        source,
        sessionId: kind === 'auto' ? vibeSessionIdRef.current : undefined,
      })
      if (!result.ok) return
      lastCreationHashRef.current = hash
      // A duplicate is already archived: dedupe state updates, no toast. The
      // toast greets the session's FIRST save only — autosave updates are silent.
      if (result.duplicate) return
      if (!creationToastShownRef.current) {
        creationToastShownRef.current = true
        setCreationToastOpen(true)
        trackEvent({
          name: 'creation_save',
          params: {
            kind: saveKind,
            qualifier: mementoTrackerRef.current.qualifiers()[0] ?? 'steps',
          },
        })
      }
    } catch {
      /* silent — archiving never disturbs the playground */
    }
  }

  /** Debounced autosave: once the session meets the minimum engagement
   *  requirements, every further change schedules a save 2s after the last
   *  one, so the archived snapshot tracks the visitor's LATEST work rather
   *  than the first state that crossed the threshold. An in-flight save marks
   *  the state dirty and triggers one follow-up save when it settles. */
  const scheduleMementoAutosave = () => {
    if (!mementoTrackerRef.current.isQualified()) return
    if (mementoSaveInFlightRef.current) {
      mementoSaveDirtyRef.current = true
      return
    }
    if (mementoSaveTimeoutRef.current !== null) {
      window.clearTimeout(mementoSaveTimeoutRef.current)
    }
    mementoSaveTimeoutRef.current = window.setTimeout(() => {
      mementoSaveTimeoutRef.current = null
      void runMementoAutosave()
    }, 2000)
  }

  const runMementoAutosave = async (): Promise<void> => {
    if (mementoSaveInFlightRef.current) {
      mementoSaveDirtyRef.current = true
      return
    }
    mementoSaveInFlightRef.current = true
    try {
      await saveCurrentCreation('auto')
    } finally {
      mementoSaveInFlightRef.current = false
      if (mementoSaveDirtyRef.current) {
        mementoSaveDirtyRef.current = false
        scheduleMementoAutosave()
      }
    }
  }

  /** Flush a pending debounced autosave immediately (pagehide / tab hidden).
   *  Best-effort and fire-and-forget, like every archive save. */
  const flushMementoAutosave = () => {
    if (mementoSaveTimeoutRef.current === null) return
    window.clearTimeout(mementoSaveTimeoutRef.current)
    mementoSaveTimeoutRef.current = null
    void runMementoAutosave()
  }

  /** Persist the live vibe state to sessionStorage (debounced 500ms), so the
   *  composition survives SPA navigation and component remounts for the whole
   *  tab session. The live upload ref rides beside the memento — its blob: URL
   *  stays valid in this document, which is exactly the window covered. */
  const scheduleVibeSessionPersist = () => {
    if (vibeSessionPersistTimeoutRef.current !== null) {
      window.clearTimeout(vibeSessionPersistTimeoutRef.current)
    }
    vibeSessionPersistTimeoutRef.current = window.setTimeout(() => {
      vibeSessionPersistTimeoutRef.current = null
      persistVibeSession()
    }, 500)
  }

  const persistVibeSession = () => {
    if (!vibeTouchedRef.current) return
    try {
      const snapshot = captureVibeSnapshot()
      const memento = buildVibeMemento(snapshot, {
        pond: pondEnabledRef.current
          ? { enabled: true, character: pondCharacterRef.current }
          : undefined,
      })
      writeVibeSession(window.sessionStorage, memento, snapshot.upload ? { ...snapshot.upload } : null)
    } catch {
      /* persistence never disturbs the playground */
    }
  }

  // Flush pending archive saves and the session mirror when the tab hides or
  // unloads — the trailing debounce must not strand the visitor's last edits.
  useEffect(() => {
    const flush = () => {
      flushMementoAutosave()
      if (vibeSessionPersistTimeoutRef.current !== null) {
        window.clearTimeout(vibeSessionPersistTimeoutRef.current)
        vibeSessionPersistTimeoutRef.current = null
        persistVibeSession()
      }
    }
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush()
    }
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', onVisibility)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Toolbar export hook: a successful share/download archives too — but
   *  only for a qualified session (a default playground exports nothing). */
  const handleExportCapture = ({ kind, blob }: { kind: 'image' | 'clip'; blob: Blob }) => {
    if (!mementoTrackerRef.current.isQualified()) return
    void saveCurrentCreation(kind, kind === 'clip' ? blob : undefined)
  }

  /** Default coalesce key from the patch contents: single scalar fields use
   *  their name; nested motion/ambient use `<field>.<changed subfield>`; an
   *  in-place palette recolor uses `glyphPalette.<index>`. Multi-field or
   *  structural patches return null (never coalesced). */
  const deriveConfigHistoryKey = (
    prev: PlaygroundConfig,
    patch: Partial<PlaygroundConfig>,
  ): string | null => {
    const keys = Object.keys(patch) as (keyof PlaygroundConfig)[]
    if (keys.length !== 1) return null
    const key = keys[0]
    if ((key === 'motion' || key === 'ambient') && patch[key]) {
      const prevNested = prev[key] as unknown as Record<string, unknown>
      const nextNested = patch[key] as unknown as Record<string, unknown>
      const changed = Object.keys(nextNested).filter(
        (field) => JSON.stringify(nextNested[field]) !== JSON.stringify(prevNested[field]),
      )
      return changed.length === 1 ? `${key}.${changed[0]}` : key
    }
    if (
      key === 'glyphPalette' &&
      patch.glyphPalette &&
      patch.glyphPalette.length === prev.glyphPalette.length
    ) {
      const diffs = patch.glyphPalette.filter((color, i) => color !== prev.glyphPalette[i])
      if (diffs.length === 1) {
        return `glyphPalette.${patch.glyphPalette.findIndex(
          (color, i) => color !== prev.glyphPalette[i],
        )}`
      }
      return 'glyphPalette'
    }
    return key
  }

  // Animation-facing sequence state: updated every RAF tick for smooth progress.
  const sequenceRef = useRef<IntroSequenceSnapshot>(
    evaluateIntroSequence(0, portfolioIntroPreset.timing),
  )

  // Throttled diagnostic state: drives text readouts only.
  const [diagnostics, setDiagnostics] = useState<SequenceDiagnostics>({
    phase: 'logo-scale',
    elapsedMs: 0,
    phaseProgress: 0,
    overallProgress: 0,
    logoScale: 0,
    optionsProgress: 0,
    optionsVisible: false,
    optionsReady: false,
    optionItemProgress: Array(PRIMARY_ACTION_COUNT).fill(0),
    effectiveOptionStaggerMs: portfolioIntroPreset.timing.optionStagger,
    effectiveOptionItemDurationMs: 0,
    timingFallbackActive: false,
    actionsInert: true,
    speed: 1,
    documentHidden: false,
    targetCount: 0,
  })

  // Latest engine-side scene diagnostics snapshot (throttled push from the
  // canvas while the debug UI is active); feeds the tuning panel readouts.
  const [sceneDiagnostics, setSceneDiagnostics] = useState<SceneDiagnosticsSnapshot>(() =>
    createDefaultDiagnosticsSnapshot(),
  )

  // Private Pond (session-only): the physics config (editable only through
  // the debug-only Pond panel) plus the visitor-facing enable toggle and
  // swimming-body character. None of this enters PlaygroundConfig, presets,
  // unified history, URL sharing, or analytics.
  const [pondConfig, setPondConfig] = useState<PondConfig>(() => ({ ...POND_DEFAULTS }))
  const [pondEnabled, setPondEnabled] = useState(false)
  const [pondCharacter, setPondCharacter] = useState<PondCharacter>('source')
  // Ref mirrors for the async creations save path (same convention as
  // playgroundConfigRef/paintToolRef): a saved piece records whether the pond
  // was on so it can reopen that way (engine/vibeMemento.ts `pond` field).
  const pondEnabledRef = useRef(pondEnabled)
  const pondCharacterRef = useRef(pondCharacter)
  useEffect(() => {
    pondEnabledRef.current = pondEnabled
    scheduleVibeSessionPersist()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pondEnabled])
  useEffect(() => {
    pondCharacterRef.current = pondCharacter
    scheduleVibeSessionPersist()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pondCharacter])
  const handlePondChange = (next: PondConfig) => {
    setPondConfig(clampPondConfig(next))
  }
  // POND_DEFAULTS ships disabled; the visitor toggle (or the debug panel's
  // own enable checkbox) is the enable bit, so the canvas only ever sees an
  // enabled config while the pond is on. Memoized: SceneCanvas re-runs its
  // pond mirror effect on prop identity.
  const activePondConfig = useMemo<PondConfig>(
    () => ({ ...pondConfig, enabled: true }),
    [pondConfig],
  )

  // Visual Sonification (session-only): the scanner reads the live canvas and
  // plays a tonal score, driven by the Sound control. It never enters
  // PlaygroundConfig, presets, unified history, URL sharing, analytics, or
  // uploaded-source state. Enabled throughout Vibe Mode so clip recording can
  // drive it too; no AudioContext exists until a user gesture (Sound Play, or
  // Record clip).
  const sonification = useSonification({
    enabled: displayed === 'vibe',
    sceneCanvasRef,
    qualityTier: (sceneDiagnostics.qualityTier >= 0 && sceneDiagnostics.qualityTier <= 3
      ? sceneDiagnostics.qualityTier
      : 0) as QualityTier,
    backgroundColor1: playgroundConfig.backgroundColor1,
    backgroundColor2: playgroundConfig.backgroundColor2,
    ambient: playgroundConfig.ambient,
  })

  // 15/10/5-second vibe clips: canvas captureStream + sonification
  // soundtrack. The dev-only ?clipTestMs= query param (clamped 500–15000)
  // OVERRIDES any chosen duration for automated verification; production has
  // no override and always honors the chooser's 5/10/15s selection.
  const clipDurationOverrideMs = useMemo(() => {
    if (process.env.NODE_ENV !== 'development' || typeof window === 'undefined') {
      return null
    }
    const raw = new URLSearchParams(window.location.search).get('clipTestMs')
    const parsed = raw ? Number(raw) : NaN
    return Number.isFinite(parsed)
      ? Math.min(CLIP_DURATION_DEFAULT_MS, Math.max(500, parsed))
      : null
  }, [])
  const clipRecorder = useClipRecorder({
    enabled: displayed === 'vibe',
    sceneCanvasRef,
    beginCapture: sonification.beginCapture,
    durationOverrideMs: clipDurationOverrideMs,
  })

  /* Floating vibe controls (Sound/Pond FABs + pills) vs the centered toolbar
     capsule: publishes the measured capsule half-width and per-side
     horizontal/vertical pill layout so nothing overlaps at mid-size widths. */
  useVibeControlLayout(displayed === 'vibe' && vibeControlsOpen)

  const controllerRef = useRef<SequenceController>({
    startTime: 0,
    pausedElapsed: 0,
    paused: false,
    speed: 1,
    wasPlayingBeforeHidden: false,
  })
  // Re-arm hook for the intro rAF loop: the loop parks itself once the
  // sequence completes, and any controller mutation (play/replay/jump/speed)
  // or a return to the landing restarts it through this ref.
  const introLoopRestartRef = useRef<(() => void) | null>(null)
  const restartIntroLoop = () => introLoopRestartRef.current?.()
  // Last phase the tick saw — lets the tick skip re-pushing the static
  // settled output when a re-armed parked loop fires (see the tick's push).
  const introPrevPhaseRef = useRef<IntroPhase>('logo-scale')

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const ctrl = controllerRef.current

    ctrl.startTime = performance.now()
    if (reducedMotionQuery.matches) {
      ctrl.pausedElapsed = getTotalDuration(timingRef.current)
      ctrl.paused = true
    }

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      if (!event.matches) return
      const controller = controllerRef.current
      controller.pausedElapsed = getTotalDuration(timingRef.current)
      controller.paused = true
    }

    reducedMotionQuery.addEventListener('change', handleReducedMotionChange)

    let raf: number | null = null
    let lastDiagnosticTick = 0

    // Pure option-progress computation for the diagnostics readouts. The
    // landing options are no longer gated on the sequence (homepage-redesign
    // phase 2): the homepage renders and navigates immediately, so nothing
    // here touches the DOM anymore.
    const computeOptionMeta = (sequence: IntroSequenceSnapshot) => {
      const optionsReady = sequence.optionsReady
      const timing = timingRef.current
      const { optionsTransitionDuration, optionStagger } = timing

      const itemProgresses = getPrimaryActionProgresses(
        sequence,
        PRIMARY_ACTION_COUNT,
        timing,
      )

      let timingFallbackActive = false
      if (!optionsReady) {
        const { effectiveStaggerMs, itemDurationMs } = getStaggeredItemProgress({
          phaseElapsedMs: sequence.phaseElapsedMs,
          groupDurationMs: optionsTransitionDuration,
          staggerMs: optionStagger,
          itemIndex: 0,
          itemCount: PRIMARY_ACTION_COUNT,
        })
        timingFallbackActive =
          effectiveStaggerMs !== optionStagger ||
          itemDurationMs !==
            Math.max(
              0,
              optionsTransitionDuration - optionStagger * (PRIMARY_ACTION_COUNT - 1),
            )
      }

      return { itemProgresses, timingFallbackActive }
    }

    const tick = (now: number) => {
      const ctrl = controllerRef.current
      const elapsed = ctrl.paused
        ? ctrl.pausedElapsed
        : ctrl.pausedElapsed + (now - ctrl.startTime) * ctrl.speed
      const timing = timingRef.current
      const next = evaluateIntroSequence(elapsed, timing)
      sequenceRef.current = next

      // Full-rate visual update path: apply directly to the canvas without
      // React re-render — the logo scale goes to the canvas imperatively.
      // Once the sequence IS complete and WAS complete last tick its output
      // is static — skip the push so a re-armed parked loop (return Home)
      // never stomps a freshly triggered field reveal with the settled
      // scale. The completing frame itself still pushes the final 1.
      if (!(next.phase === 'complete' && introPrevPhaseRef.current === 'complete')) {
        sceneCanvasRef.current?.setLandingLogoScale(next.logoScale)
      }
      introPrevPhaseRef.current = next.phase
      const actionMeta = computeOptionMeta(next)

      // Throttle diagnostic React state updates to ~10fps. The completing
      // frame always pushes so the settled state lands before the loop parks.
      if (next.phase === 'complete' || now - lastDiagnosticTick > 100) {
        const optionsProgress = next.optionsVisible ? next.optionsProgress : 0
        const { itemProgresses, timingFallbackActive } = actionMeta
        const totalDuration = getTotalDuration(timing)
        const { effectiveStaggerMs, itemDurationMs } = getStaggeredItemProgress({
          phaseElapsedMs: next.phaseElapsedMs,
          groupDurationMs: timing.optionsTransitionDuration,
          staggerMs: timing.optionStagger,
          itemIndex: 0,
          itemCount: PRIMARY_ACTION_COUNT,
        })
        setDiagnostics((prev) => ({
          ...prev,
          phase: next.phase,
          elapsedMs: next.elapsedMs,
          phaseProgress: next.phase === 'complete' ? 1 : next.phaseProgress,
          overallProgress: clamp(next.elapsedMs / totalDuration, 0, 1),
          logoScale: next.logoScale,
          optionsProgress,
          optionsVisible: next.optionsVisible,
          optionsReady: next.optionsReady,
          optionItemProgress: itemProgresses,
          effectiveOptionStaggerMs: effectiveStaggerMs,
          effectiveOptionItemDurationMs: itemDurationMs,
          timingFallbackActive,
          actionsInert: !next.optionsReady,
          speed: ctrl.speed,
          // targetCount is reported by SceneCanvas diagnostics and should not be overwritten here.
        }))
        lastDiagnosticTick = now
      }

      // Once complete the sequence output is static — park the loop instead
      // of rewriting identical DOM state and diagnostics every frame. Any
      // controller mutation (play/replay/jumpToPhase/speed) or a return to
      // the landing re-arms it via introLoopRestartRef.
      if (next.phase === 'complete') {
        raf = null
        return
      }
      raf = requestAnimationFrame(tick)
    }

    // Restart a parked loop (no-op while it is already running).
    const ensureLoopRunning = () => {
      if (raf === null) raf = requestAnimationFrame(tick)
    }
    introLoopRestartRef.current = ensureLoopRunning

    raf = requestAnimationFrame(tick)
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      introLoopRestartRef.current = null
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange)
    }
  }, [])

  // Freeze sequence while the tab is hidden to avoid large deltas.
  useEffect(() => {
    const handleVisibility = () => {
      const ctrl = controllerRef.current
      const hidden = document.hidden

      if (hidden) {
        if (!ctrl.paused) {
          ctrl.wasPlayingBeforeHidden = true
          ctrl.pausedElapsed += (performance.now() - ctrl.startTime) * ctrl.speed
          ctrl.paused = true
        }
      } else {
        if (ctrl.wasPlayingBeforeHidden) {
          ctrl.startTime = performance.now()
          ctrl.paused = false
          ctrl.wasPlayingBeforeHidden = false
        }
      }

      setDiagnostics((prev) => ({ ...prev, documentHidden: hidden }))
    }

    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  // Mode switches re-arm the (possibly parked) intro loop so its next tick
  // refreshes the diagnostics readouts for the tuning panel.
  useEffect(() => {
    restartIntroLoop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed])

  // --- Homepage navigation state (homepage-redesign phase 2) ----------------
  // Home is NOT an engine scene: it's the root landing (`/`) with in-page
  // sections at `#home/<section>`. Homepage history entries carry a
  // namespaced `jhHome` record (engine/homeNavigation.ts) with the entry key
  // and the visitor's scroll position, so back/forward restores position.

  /** Current homepage history entry key, null off Home. */
  const homeEntryKeyRef = useRef<string | null>(null)
  /** Idempotency token for the popstate/hashchange resolver — a traversal
   *  can fire both events for one location change. */
  const lastResolvedTokenRef = useRef<string | null>(null)
  /** Scroll/focus work waiting for Home to be mounted (the transition delays
   *  `displayed`, so scene → home-section navigation must wait for the swap).
   *  The nonce re-fires the consuming effect when `displayed` doesn't change. */
  const pendingHomeScrollRef = useRef<
    | { kind: 'restore'; scrollY: number }
    | { kind: 'section'; section: HomeSectionId; smooth: boolean; focus: boolean }
    | null
  >(null)
  const [homeScrollNonce, setHomeScrollNonce] = useState(0)
  /** Hero element reported up from HomePage: sizes the canvas viewport on
   *  Home (ResizeObserver) and feeds hero visibility (IntersectionObserver). */
  const [heroNode, setHeroNode] = useState<HTMLElement | null>(null)
  const sceneViewportRef = useRef<HTMLDivElement | null>(null)
  // Hero visibility drives canvas suspension on Home (phase 3): while the
  // hero is scrolled off screen the frame loop parks entirely. Phase 5 adds
  // menu-covered suspension as another OR condition on the same prop.
  // A fragment or restored history entry can land several screens below the
  // hero. Don't start its WebGL jobs before the first visibility measurement.
  const [heroVisible, setHeroVisible] = useState(false)
  const isHome = displayed === 'intro'
  // Full-screen menu (phase 5): reported up from SiteHeader so the shell can
  // suspend the canvas and the hero parallax while the menu covers them
  // (opening/closing must never disturb canvas composition or scroll).
  const [menuOpen, setMenuOpen] = useState(false)

  /** Stamp the current history entry with the live scroll position while it
   *  is a homepage entry (no-op elsewhere). */
  const recordHomeScrollPosition = () => {
    const key = homeEntryKeyRef.current
    if (key === null || typeof window === 'undefined') return
    writeHomeHistoryEntry({ key, scrollY: window.scrollY })
  }

  const navigateTo = (key: ExperienceSceneKey | null): void => {
    if (key === 'collaborate') {
      handleSiteNavigate({ kind: 'home', section: 'collaborate' })
      return
    }
    const doNavigate = () => {
      // Leaving the full chat page via the nav retains the conversation as
      // the companion (wide) or the minimized resume bar (narrow).
      const leavingChatPage =
        COLLABORATE_AI_GUIDE && displayed === 'collaborate' && collaborateView === 'chat'
      const hasConversation = (guideStateRef.current?.turns.length ?? 0) > 0
      if (leavingChatPage && hasConversation) {
        setGuidePresentation(resolveGuideExitPresentation(window.innerWidth))
        setGuideOverlayOpen(false)
      }
      setExperience(key ?? 'intro')
      // Home (null): the scene-adoption effect skips the intro mode, so the
      // landing's behavior/layout are restored explicitly here — otherwise
      // the canvas would keep the last section's descriptor behind the
      // logotype.
      if (key === null) {
        setSceneConfig({ ...APPROVED_SCENE_DEFAULTS })
        setSourceLayout({ ...APPROVED_SOURCE_LAYOUT_DEFAULTS })
      }
      // Home strips the hash entirely (pathname + search) instead of
      // introducing a #home sentinel, so `/` stays the canonical landing URL.
      const nextUrl = key
        ? formatExperienceHash(key)
        : `${window.location.pathname}${window.location.search}`
      if (
        typeof window !== 'undefined' &&
        (key === null ? window.location.hash !== '' : window.location.hash !== nextUrl)
      ) {
        // pushState (not location.hash assignment) so no hashchange event fires;
        // the listener below owns back/forward navigation only. Every state
        // update simply replaces the previous one, so rapid navigation always
        // resolves to the last selected mode. Final scroll record for the
        // outgoing homepage entry (the scroll listener keeps it fresh
        // continuously; this catches the synchronous gap).
        recordHomeScrollPosition()
        if (key === null) {
          const homeState = createHomeHistoryState(0)
          window.history.pushState(homeState, '', nextUrl)
          homeEntryKeyRef.current = homeState.jhHome.key
        } else {
          window.history.pushState(null, '', nextUrl)
          homeEntryKeyRef.current = null
        }
      }
    }
    // Leaving vibe keeps the visitor's paint and undo history for the whole
    // session: the mode-change effect stashes the paint overlay (so it never
    // bleeds onto other modes' scenes) and restores it on return.
    doNavigate()
  }

  /** Header home mark: back to the landing, explicitly at the top of page. */
  const handleHomeSelect = () => {
    const alreadyHome = experienceRef.current === 'intro'
    navigateTo(null)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, left: 0, behavior: alreadyHome && !reduced ? 'smooth' : 'instant' })
  }

  /** Full-screen menu navigation (phase 5): the typed destinations from
   *  SITE_NAVIGATION resolved through the existing navigation coordinator —
   *  scene links run the full navigation lifecycle (scene adoption, chat
   *  presentation, hash), home links reuse the landing/section scroll
   *  machinery. Distinct from the homepage hero cards, which scroll to the
   *  section previews instead of opening the full experiences. */
  const handleSiteNavigate = (target: SiteDestination) => {
    switch (target.kind) {
      case 'home':
        if (target.section) {
          if (target.section === 'collaborate') {
            setGuidePresentation('page')
            setGuideOverlayOpen(false)
            setGuideUnseenAnswer(false)
          }
          const hash = `#home/${target.section}`
          if (typeof window !== 'undefined' && window.location.hash !== hash) {
            recordHomeScrollPosition()
            lastResolvedTokenRef.current = null
            const homeState = createHomeHistoryState(0)
            window.history.pushState(homeState, '', `/${hash}`)
            homeEntryKeyRef.current = homeState.jhHome.key
          }
          if (experienceRef.current !== 'intro') {
            setExperience('intro')
            setSceneConfig({ ...APPROVED_SCENE_DEFAULTS })
            setSourceLayout({ ...APPROVED_SOURCE_LAYOUT_DEFAULTS })
          }
          pendingHomeScrollRef.current = {
            kind: 'section',
            section: target.section,
            smooth: true,
            focus: true,
          }
          setHomeScrollNonce((n) => n + 1)
          return
        }
        handleHomeSelect()
        return
      case 'work':
        if (target.storyId) {
          const index = WORK_SLIDES.findIndex(
            (slide) => slide.kind === 'project' && slide.story.id === target.storyId,
          )
          if (index >= 0) {
            navigateTo('work')
            setWorkSlideIndex(index)
            const hash = `#work/${target.storyId}`
            if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
            return
          }
        }
        navigateTo('work')
        return
      case 'scene':
        navigateTo(target.key)
        return
      case 'route':
        // Plain route links (/gallery) navigate natively — the menu never
        // intercepts them.
        return
    }
  }

  /** Homepage hero/section links: intercept unmodified primary clicks only —
   *  modified clicks (cmd/ctrl/middle) stay ordinary anchors. Pushes a fresh
   *  homepage history entry, then scrolls smoothly (unless reduced motion)
   *  and focuses the section heading once Home is mounted. */
  const handleHomeSectionLink = (
    event: ReactMouseEvent<HTMLAnchorElement>,
    section: HomeSectionId,
  ) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const hash = `#home/${section}`
    if (window.location.hash !== hash) {
      recordHomeScrollPosition()
      const homeState = createHomeHistoryState(0)
      window.history.pushState(homeState, '', `/${hash}`)
      homeEntryKeyRef.current = homeState.jhHome.key
    }
    pendingHomeScrollRef.current = { kind: 'section', section, smooth: true, focus: true }
    setHomeScrollNonce((n) => n + 1)
  }

  // Deep links: resolve the initial hash (skipping the intro) and keep the
  // mode in sync with back/forward navigation. `#home/<section>` is checked
  // BEFORE the experience parser (homepage sections, not scenes — 'home' is
  // not a scene key, so the two never collide). `#work/<storyId>` deep links
  // also select that story's project slide; unknown story ids degrade to the
  // bare work mode (slide untouched). `#collaborate/chat` deep links open the
  // chat subview while a conversation exists in memory; without turns (e.g. a
  // direct load or reload — page memory only) the hash canonicalizes to the
  // homepage `#home/collaborate` section via replaceState. An EMPTY hash is the
  // canonical home URL: back/forward onto `/` settles the landing (without
  // replaying the intro) and restores the landing scene defaults. Unrecognized
  // non-empty hashes (e.g. `#main-content` from the skip link) stay untouched.
  // popstate and hashchange share ONE idempotent resolver (a traversal can
  // fire both): the token collapses the duplicate. `history.scrollRestoration`
  // is manual while the root experience is mounted — homepage entries restore
  // their recorded scroll positions themselves.
  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    const applyHash = (trigger: 'mount' | 'traverse') => {
      let hash = window.location.hash
      const redirect = collaborateHomeRedirect(hash, (guideStateRef.current?.turns.length ?? 0) > 0)
      if (redirect) {
        window.history.replaceState(window.history.state, '', redirect)
        hash = redirect
      }
      const homeEntry = readHomeHistoryEntry(window.history.state)
      const token = `${hash}::${homeEntry?.key ?? ''}`
      if (token === lastResolvedTokenRef.current) return
      // Fragment-only same-document navigations CLONE the outgoing entry's
      // history state onto the new entry — recognizable by the unchanged
      // entry key. Those are fresh homepage entries (scroll to the section /
      // keep position), not back/forward traversals (restore the recorded
      // position).
      const isOwnHomeEntry =
        homeEntry !== null && homeEntry.key !== homeEntryKeyRef.current
      const homeSection = parseHomeSection(hash)
      if (homeSection) {
        if (homeSection === 'collaborate') {
          setGuidePresentation('page')
          setGuideOverlayOpen(false)
          setGuideUnseenAnswer(false)
        }
        lastResolvedTokenRef.current = token
        // Home section navigation waits until Home is mounted before
        // scrolling/focusing: settle the landing, then the pending-scroll
        // effect below consumes the request after the swap.
        if (experienceRef.current !== 'intro') {
          setExperience('intro')
          setSceneConfig({ ...APPROVED_SCENE_DEFAULTS })
          setSourceLayout({ ...APPROVED_SOURCE_LAYOUT_DEFAULTS })
        }
        if (isOwnHomeEntry && homeEntry) {
          homeEntryKeyRef.current = homeEntry.key
          // Traversals and reloads restore the entry's recorded position.
          pendingHomeScrollRef.current = { kind: 'restore', scrollY: homeEntry.scrollY }
        } else {
          const fresh = createHomeHistoryState(window.scrollY)
          writeHomeHistoryEntry(fresh.jhHome)
          homeEntryKeyRef.current = fresh.jhHome.key
          // Direct loads land on the section immediately (native fragment
          // scroll already honors the section's scroll-margin — this is
          // the fallback).
          pendingHomeScrollRef.current = {
            kind: 'section',
            section: homeSection,
            smooth: false,
            focus: false,
          }
        }
        setHomeScrollNonce((n) => n + 1)
        return
      }
      const target = parseExperienceHashTarget(hash)
      if (target) {
        lastResolvedTokenRef.current = token
        homeEntryKeyRef.current = null
        setExperience(target.key)
        if (target.key === 'work' && target.storyId) {
          const index = WORK_SLIDES.findIndex(
            (slide) => slide.kind === 'project' && slide.story.id === target.storyId,
          )
          if (index >= 0) setWorkSlideIndex(index)
        }
        if (target.key === 'collaborate') {
          setCollaborateView('chat')
          // Legacy landing URLs have already resolved to Home above.
          if (target.subview === 'chat') {
            setGuidePresentation('page')
            setGuideOverlayOpen(false)
            setGuideUnseenAnswer(false)
          }
        }
      } else if (hash.replace(/^#/, '').trim() === '') {
        // Home (/): stamp a homepage history entry when none exists (first
        // load), and restore the recorded position on traversals/reloads.
        if (isOwnHomeEntry && homeEntry) {
          homeEntryKeyRef.current = homeEntry.key
          lastResolvedTokenRef.current = token
          pendingHomeScrollRef.current = { kind: 'restore', scrollY: homeEntry.scrollY }
          setHomeScrollNonce((n) => n + 1)
        } else {
          const fresh = createHomeHistoryState(window.scrollY)
          writeHomeHistoryEntry(fresh.jhHome)
          homeEntryKeyRef.current = fresh.jhHome.key
        }
        // Raw settle (same pattern as the deep-link branch above), skipped
        // when the landing is already showing so the intro's first paint
        // never sees a fresh sceneConfig identity mid-sequence.
        if (experienceRef.current === 'intro') return
        lastResolvedTokenRef.current = token
        setExperience('intro')
        setSceneConfig({ ...APPROVED_SCENE_DEFAULTS })
        setSourceLayout({ ...APPROVED_SOURCE_LAYOUT_DEFAULTS })
      }
    }
    applyHash('mount')
    const onTraverse = () => applyHash('traverse')
    window.addEventListener('hashchange', onTraverse)
    window.addEventListener('popstate', onTraverse)
    return () => {
      window.removeEventListener('hashchange', onTraverse)
      window.removeEventListener('popstate', onTraverse)
      window.history.scrollRestoration = previousScrollRestoration
    }
  }, [])

  // Pending homepage scroll/focus work, consumed once Home is mounted.
  // Explicit clicks scroll smoothly (unless reduced motion) and focus the
  // section heading (focus without scroll, then scrollIntoView — the
  // introduction's scroll-margin-top supplies the header clearance); direct loads
  // and history restoration scroll immediately and never move focus.
  useEffect(() => {
    if (displayed !== 'intro') return
    const pending = pendingHomeScrollRef.current
    if (!pending) return
    pendingHomeScrollRef.current = null
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (pending.kind === 'restore') {
      window.scrollTo({ top: pending.scrollY, left: 0, behavior: 'instant' })
      reassertAfterFontsSettle({ kind: 'restore', scrollY: pending.scrollY })
      return
    }
    const sectionEl = document.getElementById(`home/${pending.section}`)
    if (!sectionEl) return
    if (pending.focus) {
      document.getElementById(`home-${pending.section}-heading`)?.focus({ preventScroll: true })
    }
    const smooth = pending.smooth && !reduced
    sectionEl.scrollIntoView({ behavior: smooth ? 'smooth' : 'instant', block: 'start' })
    // Font-swap drift (phase-2 known issue): the instant scroll lands before
    // the self-hosted fonts finish, then the swap shifts content a few
    // hundred px. Re-assert the target once fonts settle — never for
    // user-initiated smooth scrolls, and never after the visitor scrolls.
    if (!smooth) {
      reassertAfterFontsSettle({ kind: 'section', section: pending.section })
    }
  }, [displayed, homeScrollNonce])

  /** Re-assert an instant homepage scroll target after the self-hosted
   *  fonts finish swapping (font-swap drift moved the landing ~200px on
   *  direct `#home/*` loads). Canceled the moment the visitor scrolls —
   *  this never fights the user. */
  const reassertAfterFontsSettle = (
    target: { kind: 'restore'; scrollY: number } | { kind: 'section'; section: HomeSectionId },
  ) => {
    let settled = false
    let userScrolled = false
    const markUserScrolled = () => {
      userScrolled = true
    }
    const reassert = () => {
      if (settled) return
      settled = true
      cleanup()
      if (userScrolled) return
      if (target.kind === 'restore') {
        window.scrollTo({ top: target.scrollY, left: 0, behavior: 'instant' })
        return
      }
      document
        .getElementById(`home/${target.section}`)
        ?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    const cleanup = () => {
      window.removeEventListener('wheel', markUserScrolled)
      window.removeEventListener('touchmove', markUserScrolled)
      window.removeEventListener('keydown', markUserScrolled)
    }
    window.addEventListener('wheel', markUserScrolled, { passive: true })
    window.addEventListener('touchmove', markUserScrolled, { passive: true })
    window.addEventListener('keydown', markUserScrolled)
    const fontsReady: Promise<unknown> =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready
        : Promise.resolve()
    // A hanging font load must never wedge the landing: the re-assert fires
    // when fonts settle, or after a 1.6s cap, whichever comes first —
    // unless the visitor scrolled in the meantime, which always wins.
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 1600))
    Promise.race([fontsReady, timeout]).then(() => {
      reassert()
    })
  }

  // Homepage scroll positions are recorded into the current history entry
  // at a bounded rate, with a final write on page exit — so
  // back/forward onto any homepage entry restores where the visitor was.
  useEffect(() => {
    if (displayed !== 'intro') return
    const recorder = createHomeScrollRecorder(recordHomeScrollPosition)
    window.addEventListener('scroll', recorder.schedule, { passive: true })
    window.addEventListener('scrollend', recorder.flush)
    window.addEventListener('pagehide', recorder.flush)
    return () => {
      window.removeEventListener('scroll', recorder.schedule)
      window.removeEventListener('scrollend', recorder.flush)
      window.removeEventListener('pagehide', recorder.flush)
      recorder.flush()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed])

  // Viewport-bound modes never carry the homepage's document scroll — reset
  // before the mode settles (the homepage keeps its own positions via the
  // history entries above).
  useEffect(() => {
    if (displayed !== 'intro') window.scrollTo(0, 0)
  }, [displayed])

  // On Home the canvas viewport is exactly the hero's height (below it the
  // page is document background); elsewhere it fills the viewport-bound
  // shell. The height is written to the wrapper imperatively, never rebuilt
  // per scroll — only real hero resizes (fonts, breakpoints) re-measure.
  useEffect(() => {
    const viewport = sceneViewportRef.current
    if (!viewport) return
    if (displayed !== 'intro' || !heroNode) {
      viewport.style.height = ''
      return
    }
    const measure = () => {
      viewport.style.height = `${Math.round(heroNode.getBoundingClientRect().height)}px`
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    // The canvas observes its own bounds. Writing its height during the
    // hero's resize notification can invalidate that same pass in WebKit.
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    })
    observer.observe(heroNode)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [displayed, heroNode])

  // Share the same visibility gate for the glyph field and the model queue.
  useEffect(() => {
    if (displayed !== 'intro' || !heroNode) return
    if (typeof IntersectionObserver === 'undefined') { setHeroVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting))
    observer.observe(heroNode)
    return () => observer.disconnect()
  }, [displayed, heroNode])

  // Scene switch: adopt the active scene's behavior and source layout so the
  // canvas morphs to the new descriptor. The SceneCanvas instance itself
  // stays mounted — only its props change. In work mode the descriptor is the
  // active story's resolved scene, and in collaborate mode the selected
  // starter's resolved scene, so those changes re-run this adoption too.
  useEffect(() => {
    if (displayed === 'intro') return
    const scene =
      displayed === 'work'
        ? workDescriptor
        : displayed === 'collaborate'
          ? collaborateDescriptor
          : EXPERIENCE_SCENES[displayed]
    setSceneConfig({ ...scene.behavior })
    setSourceLayout({ ...scene.sourceLayout })
    // Mode entry RE-RENDERS the field (rise + per-mode staggered fade from
    // the rise pose) — the outgoing scene vanishes at progress 0 and the new
    // scene renders in place instead of spring-morphing across the viewport.
    sceneCanvasRef.current?.beginFieldReveal()
    // Vibe entry: adopt the curated default composition so the mode is
    // visually complete before the dock is opened — unless the visitor has
    // already made their own edits, which survive mode switches. Resolved
    // against the active theme (the untouched default follows the system).
    if (displayed === 'vibe' && !vibeTouchedRef.current) {
      setPlaygroundConfig(resolveVibeDefault(themeRef.current))
    }
  }, [displayed, workDescriptor, collaborateDescriptor])

  // Returning Home is a page change too: re-render the field (center-out).
  // The cold-load landing intro drives its own progress stream, so only
  // transitions BACK to the landing trigger this.
  const prevDisplayedRef = useRef<ExperienceMode | null>(null)
  useEffect(() => {
    if (
      prevDisplayedRef.current !== null &&
      prevDisplayedRef.current !== 'intro' &&
      displayed === 'intro'
    ) {
      sceneCanvasRef.current?.beginFieldReveal()
    }
    prevDisplayedRef.current = displayed
  }, [displayed])

  // Paint stash: the visitor's paint and undo history survive mode switches
  // for the whole session. Leaving vibe stashes the overlay and clears the
  // canvas (paint must never bleed onto work/collaborate scenes — the canvas
  // stays mounted); returning to vibe restores it. The undo history and
  // lastPaintSnapshotRef are deliberately left intact.
  useEffect(() => {
    const canvas = sceneCanvasRef.current
    if (displayed === 'vibe') {
      const stash = stashedPaintRef.current
      stashedPaintRef.current = null
      if (stash && stash.strokes.length > 0 && canvas) {
        canvas.restorePaintState(stash)
        lastPaintSnapshotRef.current = clonePaintSnapshot(stash)
      }
      return
    }
    if (!canvas || displayed === 'intro') return
    if (canvas.getPaintStatus().strokeCount > 0) {
      stashedPaintRef.current = canvas.capturePaintState()
      canvas.clearPaint()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed])

  // Focus management: move focus to the mode heading whenever the settled
  // mode (or collaborate subview) changes. The collaborate chat view focuses
  // its own heading instead; returning to the landing refocuses the mode
  // heading. Focus is never moved to individual guide answers. The work and
  // collaborate subtrees load on demand (next/dynamic), so on a first visit
  // the heading mounts after the swap — retry briefly instead of dropping
  // the focus move.
  useEffect(() => {
    if (displayed === 'intro') return
    const headingNode = () =>
      displayed === 'collaborate' && collaborateView === 'chat'
        ? chatHeadingRef.current
        : modeHeadingRef.current
    let raf: number | null = null
    const deadline = performance.now() + 2000
    const tryFocus = () => {
      const node = headingNode()
      if (node) {
        node.focus({ preventScroll: true })
        return
      }
      if (performance.now() < deadline) raf = requestAnimationFrame(tryFocus)
    }
    tryFocus()
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
    }
  }, [displayed, collaborateView])

  // Titles: a meaningful document.title for the settled mode. The collaborate
  // chat view retitles from the locked conversation heading once the first
  // answer arrives; the landing keeps the normal Collaborate title.
  useEffect(() => {
    if (displayed === 'intro') {
      document.title = BASE_DOCUMENT_TITLE
      return
    }
    const scene = EXPERIENCE_SCENES[displayed]
    const guideHeading =
      displayed === 'collaborate' && collaborateView === 'chat' ? guideState?.heading : null
    document.title = `${BASE_DOCUMENT_TITLE} — ${guideHeading ?? scene.copy.documentTitle}`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed, collaborateView, guideState?.heading])

  // --- Guide conversation actions (chat view; controller is pure) -----------

  const navigateToCollaborateChat = () => {
    setGuidePresentation('page')
    setGuideOverlayOpen(false)
    setGuideUnseenAnswer(false)
    setCollaborateView('chat')
    if (typeof window !== 'undefined' && window.location.hash !== COLLABORATE_CHAT_HASH) {
      // pushState (not location.hash assignment) so no hashchange event fires;
      // the listener above owns back/forward navigation only.
      window.history.pushState(null, '', COLLABORATE_CHAT_HASH)
      lastResolvedTokenRef.current = null
    }
  }

  const returnToHomeCollaborate = () => {
    handleSiteNavigate({ kind: 'home', section: 'collaborate' })
  }

  // --- Guide presentation actions (companion / minimized / overlay) ---------

  /** Pop out/minimize the full chat over the homepage Collaborate section. */
  const exitGuideChatPage = () => {
    handleSiteNavigate({ kind: 'home', section: 'collaborate' })
    setGuidePresentation(resolveGuideExitPresentation(window.innerWidth))
    setGuideOverlayOpen(false)
  }

  /** Intentional internal source navigation: a validated `#work/<storyId>`
   *  source card clicked with an unmodified primary click. Selects the story,
   *  updates the hash, and docks (wide) or minimizes (narrow) the chat. From
   *  the narrow overlay this also restores the resume bar. */
  const handleGuideSourceNavigate = (storyId: string) => {
    const target = resolveGuideSourceTarget(`#work/${storyId}`)
    if (!target) return
    const doNavigate = () => {
      const nextPresentation = resolveGuideExitPresentation(window.innerWidth)
      setGuidePresentation(nextPresentation)
      setGuideOverlayOpen(false)
      setExperience('work')
      setWorkSlideIndex(target.slideIndex)
      // Same-story re-click while Work is already settled: the slide-change
      // focus effect will not fire, so move focus to the Work heading here.
      if (target.slideIndex === workSlideIndex && displayed === 'work') {
        modeHeadingRef.current?.focus({ preventScroll: true })
      }
      const hash = `#work/${target.storyId}`
      if (typeof window !== 'undefined' && window.location.hash !== hash) {
        window.history.pushState(null, '', hash)
      }
      trackEvent({
        name: 'collaborate_guide_navigation',
        params: { story_id: target.storyId, presentation: nextPresentation },
      })
    }
    // Leaving vibe keeps the visitor's paint (session persistence); the
    // mode-change effect stashes the overlay and restores it on return.
    doNavigate()
  }

  /** Companion "Open full conversation" (and any path back to the chat page):
   *  the hash returns to #collaborate/chat so Back restores the page. */
  const openGuideFullConversation = () => {
    const doOpen = () => {
      setGuidePresentation('page')
      setGuideOverlayOpen(false)
      setGuideUnseenAnswer(false)
      setExperience('collaborate')
      setCollaborateView('chat')
      if (typeof window !== 'undefined' && window.location.hash !== COLLABORATE_CHAT_HASH) {
        recordHomeScrollPosition()
        window.history.pushState(null, '', COLLABORATE_CHAT_HASH)
        homeEntryKeyRef.current = null
        // A browser Back to the original section must resolve again even
        // if it was the last hash processed before this programmatic push.
        lastResolvedTokenRef.current = null
      }
    }
    if (displayed === 'vibe') {
      withPaintConfirmation(() => {
        sceneCanvasRef.current?.clearPaint()
        doOpen()
      })
      return
    }
    doOpen()
  }

  /** Companion "Minimize": collapse to the resume pill and return focus to
   *  it once mounted. */
  const minimizeGuideCompanion = () => {
    guideMinimizeFocusRef.current = true
    setGuidePresentation('minimized')
  }

  /** Resume control: wide viewports reopen the docked companion (focus moves
   *  to its heading); narrow viewports open the full-viewport modal overlay
   *  over the current site without changing its hash. */
  const handleGuideResume = () => {
    setGuideUnseenAnswer(false)
    if (window.innerWidth >= GUIDE_COMPANION_MIN_WIDTH_PX) {
      guideResumeFocusRef.current = true
      setGuidePresentation('companion')
    } else {
      setGuideOverlayOpen(true)
    }
  }

  /** Overlay minimize control / Escape: back to the resume bar with focus. */
  const closeGuideOverlay = () => {
    guideOverlayRestoreFocusRef.current = true
    setGuideOverlayOpen(false)
  }

  // Focus delivery for the companion/minimize transitions above: the flags
  // are set by the user action and consumed once the destination is mounted.
  useEffect(() => {
    if (guidePresentation === 'companion' && guideResumeFocusRef.current) {
      guideResumeFocusRef.current = false
      chatHeadingRef.current?.focus({ preventScroll: true })
    }
    if (guidePresentation === 'minimized' && guideMinimizeFocusRef.current) {
      guideMinimizeFocusRef.current = false
      guideResumeRef.current?.focus({ preventScroll: true })
    }
  }, [guidePresentation])

  /** Optimistically append the visitor message, navigate to the chat, and
   *  send the full transcript. A starter id also applies its canvas glyph
   *  treatment (existing behavior). */
  const sendGuideMessage = (raw: string, starterId?: string, stayInline = false) => {
    const current = guideStateRef.current
    if (!current) return
    const begun = beginTurn(current, raw, guideDepsRef.current)
    if (!begun.ok) return
    applyGuideState(begun.state)
    if (starterId) setCollaborateStarterId(starterId)
    // Sending from the docked companion or the narrow overlay keeps the
    // visitor where they are; only a page-context send opens the chat view.
    if (guidePresentation === 'page' && !stayInline) navigateToCollaborateChat()
    void completeGuideTurn(begun.state)
  }

  /** The network half of a send. Every state resolution carries the turn's
   *  generation, so a response arriving after a reset is rejected as stale
   *  and never populates the new conversation. */
  const completeGuideTurn = async (pendingState: GuideConversationState) => {
    const generation = pendingState.generation
    try {
      const res = await fetch('/api/collaborate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Role + content only — never timestamps (guideMessagesForApi strips
        // them) and never anything but the transcript and session id.
        body: JSON.stringify({
          sessionId: pendingState.sessionId,
          messages: guideMessagesForApi(pendingState.turns),
        }),
      })
      const data: unknown = await res.json().catch(() => null)
      if (!res.ok) {
        const failed = failTurn(
          guideStateRef.current ?? pendingState,
          generation,
          res.status === 503 ? 'offline' : 'generic',
        )
        if (failed) applyGuideState(failed)
        return
      }
      const payload = parseGuideAnswer(data)
      const resolved = resolveTurn(
        guideStateRef.current ?? pendingState,
        generation,
        payload,
        guideDepsRef.current,
      )
      if (!resolved) return // stale: a reset replaced this conversation
      applyGuideState(resolved.state)
      setCollaborateGuideTopic(resolved.topic)
      trackEvent({
        name: 'collaborate_guide_answered',
        params: { topic: resolved.topic, model_class: payload.modelClass },
      })
      // If the transcript isn't on screen (minimized), flag the new answer
      // for the resume chrome — never transcript text, just the status.
      if (!guideTranscriptVisibleRef.current) setGuideUnseenAnswer(true)
    } catch {
      // Roll the optimistic visitor turn back so nothing is lost; the typed
      // draft is restored and the error card offers retry + email.
      const failed = failTurn(guideStateRef.current ?? pendingState, generation, 'generic')
      if (failed) applyGuideState(failed)
    }
  }

  const retryGuideMessage = () => {
    const lastAttempt = guideStateRef.current?.lastAttempt
    if (lastAttempt) sendGuideMessage(lastAttempt)
  }

  const popOutHomeGuide = () => {
    setGuideUnseenAnswer(false)
    if (window.innerWidth >= GUIDE_COMPANION_MIN_WIDTH_PX) {
      guideResumeFocusRef.current = true
      setGuidePresentation('companion')
      setGuideOverlayOpen(false)
    } else {
      setGuidePresentation('minimized')
      setGuideOverlayOpen(true)
    }
  }

  /** Confirmed "start new conversation": clears turns, heading, draft,
   *  errors, share state, and the canvas starter/topic treatments, and bumps
   *  the generation so any in-flight response is rejected as stale. */
  const resetGuide = () => {
    const current = guideStateRef.current
    if (!current) return
    applyGuideState(resetGuideConversation(current, guideDepsRef.current))
    setCollaborateStarterId(null)
    setCollaborateGuideTopic(null)
    setGuidePresentation('page')
    setGuideOverlayOpen(false)
    setGuideUnseenAnswer(false)
  }

  const handleGuideDraftChange = (draft: string) => {
    const current = guideStateRef.current
    if (current) applyGuideState(setGuideDraft(current, draft))
  }

  /** Consented share of the transcript. The reply email goes only to the
   *  share endpoint — never to the guide endpoint or analytics. */
  const shareGuideConversation = async (replyEmail: string) => {
    const current = guideStateRef.current
    if (!current) return
    const generation = current.generation
    const sending = beginGuideShare(current, generation)
    if (!sending) return
    applyGuideState(sending)
    try {
      const lastAssistant = latestAssistantTurn(current.turns)
      const res = await fetch('/api/collaborate/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: guideMessagesForApi(current.turns),
          consentVersion: 'v1',
          ...(replyEmail.trim() ? { replyEmail: replyEmail.trim() } : {}),
          ...(lastAssistant
            ? {
                modelRoute: {
                  modelClass: lastAssistant.modelClass,
                  profileVersion: lastAssistant.profileVersion,
                },
              }
            : {}),
        }),
      })
      const data: unknown = await res.json().catch(() => null)
      const body = (typeof data === 'object' && data !== null ? data : {}) as Record<
        string,
        unknown
      >
      if (!res.ok || body.ok !== true || typeof body.receiptId !== 'string') {
        throw new Error('share failed')
      }
      const next = resolveGuideShare(guideStateRef.current ?? current, generation, body.receiptId)
      if (next) applyGuideState(next)
    } catch {
      const next = failGuideShare(guideStateRef.current ?? current, generation)
      if (next) applyGuideState(next)
    }
  }

  const play = () => {
    const ctrl = controllerRef.current
    if (ctrl.paused) {
      ctrl.paused = false
      ctrl.startTime = performance.now()
    }
    restartIntroLoop()
  }

  const pause = () => {
    const ctrl = controllerRef.current
    if (!ctrl.paused) {
      ctrl.paused = true
      ctrl.pausedElapsed += performance.now() - ctrl.startTime
    }
  }

  const replay = () => {
    const ctrl = controllerRef.current
    ctrl.paused = false
    ctrl.startTime = performance.now()
    ctrl.pausedElapsed = 0
    const timing = timingRef.current
    sequenceRef.current = evaluateIntroSequence(0, timing)
    // Force the scale-in to restart immediately: the canvas snaps the glyph
    // population to the logo center before the next RAF.
    sceneCanvasRef.current?.setLandingLogoScale(0)
    setDiagnostics((prev) => ({
      ...prev,
      phase: 'logo-scale',
      elapsedMs: 0,
      phaseProgress: 0,
      overallProgress: 0,
      logoScale: 0,
      optionsProgress: 0,
      optionsVisible: false,
      optionsReady: false,
      optionItemProgress: Array(PRIMARY_ACTION_COUNT).fill(0),
      actionsInert: true,
    }))
    restartIntroLoop()
  }

  const jumpToPhase = (phase: IntroPhase) => {
    const ctrl = controllerRef.current
    const timing = timingRef.current
    const targetTime = getPhaseStartTime(phase, timing)
    // Always pause after a jump so the phase can be inspected.
    ctrl.paused = true
    ctrl.pausedElapsed = targetTime
    ctrl.wasPlayingBeforeHidden = false
    const next = evaluateIntroSequence(targetTime, timing)
    sequenceRef.current = next

    sceneCanvasRef.current?.setLandingLogoScale(next.logoScale)

    setDiagnostics((prev) => ({
      ...prev,
      phase,
      elapsedMs: targetTime,
      phaseProgress: phase === 'complete' ? 1 : next.phaseProgress,
      logoScale: next.logoScale,
      optionsProgress: next.optionsVisible ? next.optionsProgress : 0,
      optionsVisible: next.optionsVisible,
      optionsReady: next.optionsReady,
      optionItemProgress: getPrimaryActionProgresses(
        next,
        PRIMARY_ACTION_COUNT,
        timing,
      ),
      actionsInert: !next.optionsReady,
    }))
    restartIntroLoop()
  }

  const handleSpeedChange = (value: number) => {
    // Preserve elapsed time across rate changes by adjusting the start-time baseline.
    const ctrl = controllerRef.current
    if (!ctrl.paused) {
      ctrl.pausedElapsed += (performance.now() - ctrl.startTime) * ctrl.speed
      ctrl.startTime = performance.now()
    }
    ctrl.speed = value
    setDiagnostics((prev) => ({ ...prev, speed: value }))
    restartIntroLoop()
  }

  const handleSceneConfigChange = (key: keyof SceneConfig, value: number) => {
    setSceneConfig((prev) => ({ ...prev, [key]: value }))
  }

  const resetSceneConfig = () => {
    setSceneConfig({ ...APPROVED_SCENE_DEFAULTS })
  }

  const handleSourceLayoutChange = (key: keyof SourceLayoutConfig, value: number | string) => {
    setSourceLayout((prev: SourceLayoutConfig) => ({ ...prev, [key]: value }))
  }

  const resetSourceLayout = () => {
    setSourceLayout({ ...APPROVED_SOURCE_LAYOUT_DEFAULTS })
  }

  // Hero fan tuning (homepage-redesign): a session working copy of the
  // shipped fan geometry (tuningConfig.ts APPROVED_HERO_FAN_DEFAULTS), same
  // convention as sceneConfig/sourceLayout. The effect below writes the CSS
  // custom properties inline on the hero element — no React re-render of the
  // canvas, and the transform composition (position element) never fights
  // the parallax (motion element).
  const [heroFan, setHeroFan] = useState<HeroFanConfig>(() => ({
    spread: APPROVED_HERO_FAN_DEFAULTS.spread,
    top: APPROVED_HERO_FAN_DEFAULTS.top,
    angle: { ...APPROVED_HERO_FAN_DEFAULTS.angle },
    scale: { ...APPROVED_HERO_FAN_DEFAULTS.scale },
    rotation: { ...APPROVED_HERO_FAN_DEFAULTS.rotation },
    portraitTop: APPROVED_HERO_FAN_DEFAULTS.portraitTop,
    portraitScale: APPROVED_HERO_FAN_DEFAULTS.portraitScale,
  }))

  const handleHeroFanChange = (change: HeroFanChange) => {
    setHeroFan((prev) => {
      switch (change.kind) {
        case 'spread':
          return { ...prev, spread: change.value }
        case 'top':
          return { ...prev, top: change.value }
        case 'angle':
          return { ...prev, angle: { ...prev.angle, [change.slot]: change.value } }
        case 'scale':
          return { ...prev, scale: { ...prev.scale, [change.slot]: change.value } }
        case 'rotation':
          return {
            ...prev,
            rotation: {
              ...prev.rotation,
              [change.slot]: { ...prev.rotation[change.slot], [change.axis]: change.value },
            },
          }
        case 'portraitTop':
          return { ...prev, portraitTop: change.value }
        case 'portraitScale':
          return { ...prev, portraitScale: change.value }
      }
    })
  }

  const resetHeroFan = () => {
    setHeroFan({
      spread: APPROVED_HERO_FAN_DEFAULTS.spread,
      top: APPROVED_HERO_FAN_DEFAULTS.top,
      angle: { ...APPROVED_HERO_FAN_DEFAULTS.angle },
      scale: { ...APPROVED_HERO_FAN_DEFAULTS.scale },
      rotation: { ...APPROVED_HERO_FAN_DEFAULTS.rotation },
      portraitTop: APPROVED_HERO_FAN_DEFAULTS.portraitTop,
      portraitScale: APPROVED_HERO_FAN_DEFAULTS.portraitScale,
    })
  }

  /** "Copy values" — the CSS custom-property block, ready to bake into
   *  globals.css (the permanence path for tuned geometry). */
  const copyHeroFanValues = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(formatHeroFanCss(heroFan)).catch(() => {})
    }
  }

  useEffect(() => {
    const hero = heroNode
    if (!hero) return
    const props = heroFanCssProperties(heroFan)
    for (const [key, value] of Object.entries(props)) {
      hero.style.setProperty(key, value)
    }
  }, [heroFan, heroNode])

  /** Tuning panel edits the ACTIVE mode's reveal config; every change replays
   *  the reveal (landing via the intro replay, other modes via a fresh
   *  mode-entry reveal) so dialing is immediately visible. */
  const handleFieldRevealChange = (
    mode: FieldRevealMode,
    patch: Partial<FieldRevealConfig>,
  ) => {
    setFieldRevealConfig((prev) => ({ ...prev, [mode]: { ...prev[mode], ...patch } }))
    if (displayed === 'intro') replay()
    else sceneCanvasRef.current?.beginFieldReveal()
  }

  const resetFieldRevealConfig = () => {
    setFieldRevealConfig({
      landing: { ...portfolioIntroPreset.reveal },
      work: { ...FIELD_REVEAL_DEFAULTS.work },
      vibe: { ...FIELD_REVEAL_DEFAULTS.vibe },
      collaborate: { ...FIELD_REVEAL_DEFAULTS.collaborate },
    })
    if (displayed === 'intro') replay()
    else sceneCanvasRef.current?.beginFieldReveal()
  }

  const handleCopyConfiguration = () => {
    const payload = {
      timing: { ...portfolioIntroPreset.timing },
      scene: { ...sceneConfig },
      sourceLayout: { ...sourceLayout },
      fieldReveal: {
        landing: { ...fieldRevealConfig.landing },
        work: { ...fieldRevealConfig.work },
        vibe: { ...fieldRevealConfig.vibe },
        collaborate: { ...fieldRevealConfig.collaborate },
      },
    }
    const json = JSON.stringify(payload, null, 2)
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(json).catch(() => {})
    }
  }

  const handlePlaygroundConfigChange = (
    patch: Partial<PlaygroundConfig>,
    historyKey?: string,
  ) => {
    vibeTouchedRef.current = true
    const key = historyKey ?? deriveConfigHistoryKey(playgroundConfigRef.current, patch)
    // Parametric transitions (enter/leave) and variant swaps replace the
    // target field's identity, so they discard paint — with confirmation.
    if (patch.motion) {
      const prevMotion = playgroundConfigRef.current.motion
      const nextMotion = patch.motion
      const destructive =
        (prevMotion.mode !== nextMotion.mode &&
          (prevMotion.mode === 'parametric-creature' ||
            nextMotion.mode === 'parametric-creature')) ||
        (prevMotion.mode === 'parametric-creature' &&
          nextMotion.mode === 'parametric-creature' &&
          prevMotion.variant !== nextMotion.variant)
      if (destructive) {
        withPaintConfirmation(() => {
          const before = captureVibeSnapshot()
          sceneCanvasRef.current?.clearPaint()
          lastPaintSnapshotRef.current =
            sceneCanvasRef.current?.capturePaintState() ?? createEmptyPaintSnapshot()
          setPlaygroundConfig((prev) => ({ ...prev, ...patch }))
          playgroundConfigRef.current = { ...playgroundConfigRef.current, ...patch }
          recordVibeTransaction('config', key, before, captureVibeSnapshot())
        })
        return
      }
    }
    const before = captureVibeSnapshot()
    setPlaygroundConfig((prev) => ({ ...prev, ...patch }))
    playgroundConfigRef.current = { ...playgroundConfigRef.current, ...patch }
    recordVibeTransaction('config', key, before, captureVibeSnapshot())
  }

  // Ambient scene carousel: one history transaction per step (undo/redo
  // restores scenes immediately — no wipe on replay). The outgoing canvas is
  // captured BEFORE the new scene config applies; when beginAmbientWipe
  // declines (reduced motion / wipe already running) it still fires
  // onAmbientWipeEnd via microtask, so the nav lock always releases.
  const handleAmbientNavigate = (direction: 'next' | 'prev') => {
    if (ambientWipeActive) return
    mementoTrackerRef.current.touchElement('carousel')
    scheduleMementoAutosave()
    const current = resolveAmbientSceneId(playgroundConfigRef.current.ambient)
    const next = nextAmbientSceneId(current, direction)
    if (sceneCanvasRef.current?.beginAmbientWipe(direction)) {
      setAmbientWipeActive(true)
    }
    handlePlaygroundConfigChange({ ambient: buildSceneAmbientConfig(next) }, 'ambient.scene')
    const index = ambientSceneIndex(next)
    setAmbientSceneLabel(`${AMBIENT_SCENES[index].label} · ${index + 1} of ${AMBIENT_SCENE_COUNT}`)
    if (ambientSceneLabelTimeoutRef.current !== null) {
      window.clearTimeout(ambientSceneLabelTimeoutRef.current)
    }
    ambientSceneLabelTimeoutRef.current = window.setTimeout(() => {
      setAmbientSceneLabel(null)
      ambientSceneLabelTimeoutRef.current = null
    }, 1800)
  }

  // The wipe completed (or never started): release the nav lock.
  const handleAmbientWipeEnd = () => setAmbientWipeActive(false)

  // Sound control: the transport locks out while a clip records (same gate as
  // the toolbar's Reset/Share), and the direction button cycles the sweep.
  const clipRecordingActive =
    clipRecorder.phase === 'recording' || clipRecorder.phase === 'processing'
  const SOUND_DIRECTION_CYCLE: readonly SonificationDirection[] = [
    'left-to-right',
    'top-to-bottom',
    'right-to-left',
    'bottom-to-top',
  ]
  const handleSoundPlay = () => {
    if (clipRecordingActive) return
    sonification.play()
  }
  const handleSoundPause = () => {
    if (clipRecordingActive) return
    sonification.pause()
  }
  const handleSoundDisable = () => {
    sonification.stop()
    setSoundExpanded(false)
  }
  const handleSoundCycleDirection = () => {
    const current = sonification.config.direction
    const index = SOUND_DIRECTION_CYCLE.indexOf(current)
    const next = SOUND_DIRECTION_CYCLE[(index + 1) % SOUND_DIRECTION_CYCLE.length]
    sonification.updateConfig({ direction: next })
  }

  // Leaving vibe (or closing the control dock) stops the sonification scanner
  // and collapses the sound control — playback never outlives its UI. The
  // hook's own `enabled` gate already stops the engine on leaving vibe; this
  // also covers the dock closing in place.
  useEffect(() => {
    if (displayed === 'vibe' && vibeControlsOpen) return
    setSoundExpanded(false)
    sonification.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed, vibeControlsOpen])

  // The scene label chip never outlives vibe mode or the session.
  useEffect(() => {
    if (displayed !== 'vibe') {
      if (ambientSceneLabelTimeoutRef.current !== null) {
        window.clearTimeout(ambientSceneLabelTimeoutRef.current)
        ambientSceneLabelTimeoutRef.current = null
      }
      setAmbientSceneLabel(null)
      setAmbientWipeActive(false)
    }
  }, [displayed])
  useEffect(
    () => () => {
      if (ambientSceneLabelTimeoutRef.current !== null) {
        window.clearTimeout(ambientSceneLabelTimeoutRef.current)
      }
    },
    [],
  )

  // Glyph text commits as ONE transaction per editing session (the panel
  // normalizes and commits on blur), so undo restores the previous text.
  const handleCommitGlyphText = (text: string) => {
    vibeTouchedRef.current = true
    const before = captureVibeSnapshot()
    setPlaygroundConfig((prev) => ({ ...prev, glyphText: text }))
    playgroundConfigRef.current = { ...playgroundConfigRef.current, glyphText: text }
    recordVibeTransaction('text', null, before, captureVibeSnapshot())
  }

  // Reset restores EVERYTHING to the curated default composition: the full
  // editable config (text, palette, background, font, color mode, scale,
  // motion), the paint tool, and the source (any uploaded image is cleared
  // back to the built-in default). Full Reset is immediate — no confirmation
  // — and deliberately NOT undoable: the history is dropped and every object
  // URL the session still references is released.
  const handleResetPlaygroundConfig = () => {
    vibeTouchedRef.current = false
    // The sonification scanner stops on reset; the visitor presses Play again.
    sonification.stop()
    // Reset restores the CURRENT themed default (feature/light-dark) and —
    // by clearing the touched flag — resumes following the system theme.
    const defaultConfig = resolveVibeDefault(themeRef.current)
    setPlaygroundConfig(clonePlaygroundConfig(defaultConfig))
    playgroundConfigRef.current = cloneVibeConfig(defaultConfig)
    sceneCanvasRef.current?.clearPaint()
    lastPaintSnapshotRef.current = createEmptyPaintSnapshot()
    stashedPaintRef.current = null
    const defaultPaintTool: PaintToolConfig = {
      enabled: false,
      tool: 'paint',
      glyphColor: PAINT_DEFAULT_GLYPH_COLOR,
      backgroundColor: 'none',
      brushDiameter: PAINT_BRUSH_DIAMETER_DEFAULT,
    }
    setPaintTool(defaultPaintTool)
    paintToolRef.current = defaultPaintTool
    // History is dropped without per-entry release; the registry revokes
    // every owned URL at once (history-retained and live alike), exactly once.
    clearVibeHistory(vibeHistoryRef.current)
    setUploadedSource(null)
    uploadedSourceRef.current = null
    urlRegistryRef.current.releaseOrphans(new Set())
    setUploadError(null)
    syncVibeHistoryFlags()
    // Reset starts a fresh engagement session: the stored mirror is dropped,
    // any pending autosave is cancelled, and the tracker must re-qualify
    // before the archive row sees the next composition.
    clearVibeSession(window.sessionStorage)
    if (mementoSaveTimeoutRef.current !== null) {
      window.clearTimeout(mementoSaveTimeoutRef.current)
      mementoSaveTimeoutRef.current = null
    }
    mementoSaveDirtyRef.current = false
    mementoTrackerRef.current = createVibeMementoTracker()
    lastCreationHashRef.current = null
    creationToastShownRef.current = false
  }

  const handlePaintToolChange = (patch: Partial<PaintToolConfig>, historyKey?: string) => {
    const before = captureVibeSnapshot()
    // Off→on selects BOTH paint targets at their defaults, so enabling paint
    // is immediately usable. Later target toggles are honored unchanged, and
    // enabling never clears the existing paint overlay.
    const applied =
      patch.enabled === true && !paintToolRef.current.enabled
        ? {
            ...patch,
            glyphColor: PAINT_DEFAULT_GLYPH_COLOR,
            backgroundColor: PAINT_DEFAULT_BACKGROUND_COLOR,
          }
        : patch
    setPaintTool((prev) => ({ ...prev, ...applied }))
    paintToolRef.current = { ...paintToolRef.current, ...applied }
    const key = historyKey ?? Object.keys(applied).sort().join(',')
    recordVibeTransaction('paint-tool', key, before, captureVibeSnapshot())
  }

  // A completed stroke is one transaction: the before snapshot was captured
  // after the previous paint-affecting event, the after comes from the canvas.
  const handlePaintStrokeEnd = () => {
    const canvas = sceneCanvasRef.current
    if (!canvas) return
    const before = captureVibeSnapshot()
    lastPaintSnapshotRef.current = canvas.capturePaintState()
    recordVibeTransaction('paint-stroke', null, before, captureVibeSnapshot())
  }

  // Clear paint (Paint popout action): a compound before/after paint swap.
  const handleClearPaint = () => {
    const canvas = sceneCanvasRef.current
    if (!canvas || canvas.getPaintStatus().strokeCount === 0) return
    const before = captureVibeSnapshot()
    canvas.clearPaint()
    lastPaintSnapshotRef.current = canvas.capturePaintState()
    recordVibeTransaction('clear-paint', null, before, captureVibeSnapshot())
  }

  // Apply a history snapshot in either direction: config, paint tool, paint
  // overlay, and upload reference. No analytics fire here — events belong to
  // the forward action only.
  const applyVibeSnapshot = (snapshot: VibeStateSnapshot) => {
    vibeTouchedRef.current = true
    if (snapshot.config.ambient.mode !== playgroundConfigRef.current.ambient.mode) {
      vibeAmbientHistoryAppliesRef.current += 1
    }
    setPlaygroundConfig(cloneVibeConfig(snapshot.config))
    playgroundConfigRef.current = cloneVibeConfig(snapshot.config)
    setPaintTool({ ...snapshot.paintTool })
    paintToolRef.current = { ...snapshot.paintTool }
    sceneCanvasRef.current?.restorePaintState(snapshot.paint)
    lastPaintSnapshotRef.current = clonePaintSnapshot(snapshot.paint)
    const nextSource = snapshot.upload ? { ...snapshot.upload } : null
    setUploadedSource(nextSource)
    uploadedSourceRef.current = nextSource
    setUploadError(null)
  }

  const handleUndoVibe = () => {
    if (!canUndoVibe(vibeHistoryRef.current, uploadPendingRef.current)) return
    const transaction = undoTransaction(vibeHistoryRef.current)
    if (!transaction) return
    applyVibeSnapshot(transaction.before)
    syncVibeHistoryFlags()
  }

  const handleRedoVibe = () => {
    if (!canRedoVibe(vibeHistoryRef.current, uploadPendingRef.current)) return
    const transaction = redoTransaction(vibeHistoryRef.current)
    if (!transaction) return
    applyVibeSnapshot(transaction.after)
    syncVibeHistoryFlags()
  }

  // Cmd/Ctrl+Z undoes, Cmd/Ctrl+Shift+Z (or Cmd/Ctrl+Y) redoes — scoped to
  // vibe mode and never intercepted inside editable fields, where native
  // text undo wins.
  useEffect(() => {
    const handleHistoryKeys = (event: KeyboardEvent) => {
      if (displayed !== 'vibe') return
      const tag = (event.target as HTMLElement | null)?.tagName.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return
      if (!(event.metaKey || event.ctrlKey)) return
      const key = event.key.toLowerCase()
      if (key === 'z' && event.shiftKey) {
        event.preventDefault()
        handleRedoVibe()
      } else if (key === 'z') {
        event.preventDefault()
        handleUndoVibe()
      } else if (key === 'y') {
        event.preventDefault()
        handleRedoVibe()
      }
    }
    window.addEventListener('keydown', handleHistoryKeys)
    return () => window.removeEventListener('keydown', handleHistoryKeys)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayed])

  // Session restore (vibe session store): the visitor's in-progress composition
  // is mirrored to sessionStorage on every change, so remounting (SPA
  // navigation away and back within the tab) rehydrates it. A manual full-page
  // refresh deliberately starts fresh (reload clears the mirror); an explicit
  // `?memento=<id>` link wins over the stored session. No history transaction
  // is recorded and no mode switch is forced — the work is simply there when
  // the visitor returns to vibe.
  const vibeSessionRestoreAttemptedRef = useRef(false)
  useEffect(() => {
    if (vibeSessionRestoreAttemptedRef.current) return
    vibeSessionRestoreAttemptedRef.current = true
    if (new URLSearchParams(window.location.search).get('memento')) return
    const nav = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined
    if (nav?.type === 'reload') {
      clearVibeSession(window.sessionStorage)
      return
    }
    const record = readVibeSession(window.sessionStorage)
    if (!record) return
    let canceled = false
    const restore = async () => {
      const snapshot = mementoToVibeSnapshot(record.memento)
      // A live in-session upload persisted as its blob: URL; if the URL no
      // longer resolves (a fresh document in the same tab), drop the upload —
      // the rest of the composition still restores.
      if (record.upload && record.memento.source.kind === 'upload') {
        try {
          if (!(await fetch(record.upload.url)).ok) throw new Error('dead blob URL')
          snapshot.upload = { ...record.upload }
        } catch {
          snapshot.upload = null
        }
        if (canceled) return
      }
      applyVibeSnapshot(snapshot)
      // A piece composed with the pond on comes back with the pond on.
      if (record.memento.pond?.enabled) {
        setPondEnabled(true)
        if (record.memento.pond.character) setPondCharacter(record.memento.pond.character)
      }
    }
    void restore()
    return () => {
      canceled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Open-in-playground (feature/vibe-creations): a `?memento=<id>` link loads
  // the archived composition over the default playground — one 'preset'
  // history transaction (undo returns to the default), paint strokes restored
  // through the canvas handle via applyVibeSnapshot, then vibe mode with the
  // control dock open. Runs once per page load; any failure falls through to
  // the normal page silently.
  useEffect(() => {
    // Each effect setup owns its request: Strict Mode can cancel and replay
    // setup in development without suppressing the successful restore.
    const id = new URLSearchParams(window.location.search).get('memento')
    if (!id) return
    let canceled = false
    const restore = async () => {
      try {
        const memento = await fetchCreationState(id)
        if (!memento || canceled) return
        const snapshot = mementoToVibeSnapshot(memento)
        // An archived upload source is served as bytes: reify it into an
        // object URL so the field samples it like a fresh upload.
        if (memento.source.kind === 'upload' && snapshot.upload) {
          const response = await fetch(snapshot.upload.url)
          if (!response.ok) return
          const blob = await response.blob()
          if (canceled) return
          snapshot.upload = { ...snapshot.upload, url: URL.createObjectURL(blob) }
        }
        if (canceled) return
        const before = captureVibeSnapshot()
        recordVibeTransaction('preset', null, before, snapshot)
        applyVibeSnapshot(snapshot)
        // A piece saved with the pond on reopens with the pond on.
        if (memento.pond?.enabled) {
          setPondEnabled(true)
          if (memento.pond.character) setPondCharacter(memento.pond.character)
        }
        setExperience('vibe')
        setVibeControlsOpen(true)
        const vibeHash = formatExperienceHash('vibe')
        if (window.location.hash !== vibeHash) {
          window.history.pushState(null, '', vibeHash)
        }
      } catch {
        /* silent — the normal page is the fallback */
      }
    }
    void restore()
    return () => {
      canceled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Presets apply a complete authored composition, resolved against the
  // ACTIVE theme at selection time (feature/light-dark) — the resolution
  // sticks: later system changes never overwrite an applied preset. A preset
  // with a sourceUrl swaps the field's source to that built-in SVG; one
  // without clears any upload back to the default source. Paint is discarded
  // (with confirmation). The whole swap is ONE compound transaction: undo
  // restores the previous config, paint, and upload together.
  const handleApplyVibePreset = (id: string) => {
    const preset = getVibePreset(id)
    if (!preset) return
    withPaintConfirmation(() => {
      const before = captureVibeSnapshot()
      sceneCanvasRef.current?.clearPaint()
      lastPaintSnapshotRef.current =
        sceneCanvasRef.current?.capturePaintState() ?? createEmptyPaintSnapshot()
      vibeTouchedRef.current = true
      const resolvedPreset = resolvePlaygroundConfig(preset.config, themeRef.current)
      setPlaygroundConfig(clonePlaygroundConfig(resolvedPreset))
      playgroundConfigRef.current = cloneVibeConfig(resolvedPreset)
      setUploadError(null)
      const nextSource: UploadedSourceState | null = preset.sourceUrl
        ? { kind: 'svg', url: preset.sourceUrl, filename: `${preset.label} source` }
        : null
      setUploadedSource(nextSource)
      uploadedSourceRef.current = nextSource
      recordVibeTransaction('preset', null, before, captureVibeSnapshot())
      trackEvent({ name: 'preset_change', params: { preset_id: preset.id } })
      trackEvent({ name: 'source_change', params: { source: preset.sourceUrl ? 'preset' : 'builtin' } })
    })
  }

  const handleUploadSource = (file: File) => {
    withPaintConfirmation(() => {
      // Capture the pre-upload state up front so a promoted candidate's undo
      // restores the paint and the previous source together. The confirmed
      // paint discard itself is DEFERRED to promotion: a failed upload is a
      // no-op transaction that leaves the field (and its paint) untouched.
      const before = captureVibeSnapshot()
      void performUploadSource(file, before)
    })
  }

  // Transactional upload (mobile SVG-loading hardening): the current artwork
  // stays on the field while the candidate validates (phase 1) and proves it
  // decodes to a field with visible targets (phase 2); only then is it
  // promoted and recorded in history (phase 3). Any failure retains the prior
  // source and field, revokes the candidate's Blob URL exactly once
  // (registry), stops the pending state, and shows the friendly error copy.
  const performUploadSource = async (file: File, before: VibeStateSnapshot) => {
    vibeTouchedRef.current = true
    const requestId = ++uploadRequestRef.current
    setUploadPending(true)
    setUploadError(null)

    // Phase 1 — validate. Routing never trusts an exact MIME match (mobile
    // pickers report empty/generic values); the SVG parse or the raster
    // magic-byte sniff is the real check. The Blob URL is minted from the
    // sanitized, size-normalized markup and registry-owned from creation.
    const route = resolveUploadRoute(file)
    let candidate: UploadedSourceState | null = null
    let candidateOwnedUrl: string | null = null
    let failure: string | null = null

    if (route === 'svg') {
      const svgResult = await readUploadedSvg(file)
      if (svgResult.ok) {
        const url = createSvgObjectUrl(svgResult.markup)
        urlRegistryRef.current.own(url)
        candidate = { kind: 'svg', url, filename: svgResult.filename }
        candidateOwnedUrl = url
      } else {
        failure = svgResult.error
      }
    } else if (route === 'raster') {
      const rasterResult = await readUploadedRaster(file)
      if (rasterResult.ok) {
        urlRegistryRef.current.own(rasterResult.url)
        candidate = { kind: 'raster', url: rasterResult.url, filename: rasterResult.filename }
        candidateOwnedUrl = rasterResult.url
      } else {
        failure = rasterResult.error
      }
    } else {
      failure = UNSUPPORTED_SOURCE_TYPE_ERROR
    }

    // Phase 2 — probe: decode and sample the candidate BEFORE promoting it.
    // The decode cache (engine/svgTargetSource) dedupes this with the
    // renderer's own rebuild, so promotion never triggers a second decode
    // that could fail or flash the fallback.
    if (candidate && !failure) {
      const probe = await loadSvgTargets({
        url: candidate.url,
        kind: candidate.kind,
        bounds: {
          width: Math.max(1, window.innerWidth),
          height: Math.max(1, window.innerHeight),
        },
        samplingStep: sourceLayout.samplingStep,
        alphaThreshold: sourceLayout.alphaThreshold,
        margin: sourceLayout.margin,
        fit: sourceLayout.fit,
      })
      const decision = resolveSourcePromotion(
        { ok: probe.ok, targetCount: probe.x.length, error: probe.error },
        candidate.kind,
      )
      if (!decision.promote) failure = decision.error
    }

    if (requestId !== uploadRequestRef.current) {
      // A newer upload took over mid-flight: release this attempt's URL and
      // leave the pending/error state (and the field) to the winner.
      if (candidateOwnedUrl) urlRegistryRef.current.release(candidateOwnedUrl)
      return
    }

    if (candidate && !failure) {
      // Phase 3 — promote: only now does the source swap, the confirmed paint
      // discard happen, and history record the transaction (undo restores the
      // previous source and paint together).
      sceneCanvasRef.current?.clearPaint()
      lastPaintSnapshotRef.current =
        sceneCanvasRef.current?.capturePaintState() ?? createEmptyPaintSnapshot()
      setUploadedSource(candidate)
      uploadedSourceRef.current = candidate
      setUploadError(null)
      recordVibeTransaction('source', null, before, captureVibeSnapshot())
      trackEvent({ name: 'upload_result', params: { mime_type: file.type || 'unknown', ok: true } })
      trackEvent({ name: 'source_change', params: { source: 'upload' } })
    } else {
      // Rejection: the prior source and field stay live; the failed
      // candidate's URL is released exactly once.
      if (candidateOwnedUrl) urlRegistryRef.current.release(candidateOwnedUrl)
      setUploadError(getFriendlyUploadError(failure ?? UNSUPPORTED_SOURCE_TYPE_ERROR))
      trackEvent({ name: 'upload_result', params: { mime_type: file.type || 'unknown', ok: false } })
    }
    setUploadPending(false)
  }

  // Leaving vibe settles back to the closed-card presentation; if the
  // invitation card remounts, return keyboard focus to its "Make it yours"
  // CTA.
  useEffect(() => {
    if (!vibeControlsOpen && vibeControlsWasOpenRef.current) {
      vibeCtaRef.current?.focus()
    }
    vibeControlsWasOpenRef.current = vibeControlsOpen
  }, [vibeControlsOpen])

  // Leaving vibe always settles back to the closed-card presentation.
  useEffect(() => {
    if (displayed !== 'vibe') setVibeControlsOpen(false)
  }, [displayed])

  // The scene's source selection: the landing is ALWAYS the responsive
  // landing variant — SceneCanvas resolves logotype (desktop) vs monogram
  // (mobile) at build time from its own measured canvas width, so a cold
  // mobile load never briefly builds the desktop source. Work/collaborate
  // sample their resolved static SVGs; vibe samples the uploaded image or
  // the built-in monogram. (The animated Black-hole provider is retained in
  // engine/animatedSource.ts but is not a selectable production option —
  // nothing here can construct it.)
  const sceneSource = useMemo<SceneSourceSelection>(() => {
    if (displayed === 'intro') {
      return { kind: 'responsive-landing' }
    }
    if (displayed === 'work') {
      if (!workDescriptor.sourceUrl) return { kind: 'builtin' }
      // Theme-aware source (feature/light-dark): a slide/story may carry an
      // optional lightSourceUrl twin (e.g. a wordmark that would vanish on
      // the light field). Absent = the base source in both themes.
      const activeSlide = getWorkSlide(workSlideIndex)
      const lightSourceUrl =
        activeSlide.kind === 'intro'
          ? (activeSlide as { lightSourceUrl?: string }).lightSourceUrl
          : (activeSlide.story as { lightSourceUrl?: string }).lightSourceUrl
      return {
        kind: 'static',
        url: resolveThemedSourceUrl(workDescriptor.sourceUrl, lightSourceUrl, theme),
        sourceKind: workDescriptor.sourceKind ?? 'svg',
      }
    }
    if (displayed === 'collaborate') {
      return collaborateDescriptor.sourceUrl
        ? { kind: 'static', url: collaborateDescriptor.sourceUrl, sourceKind: 'svg' }
        : { kind: 'builtin' }
    }
    if (uploadedSource) {
      return { kind: 'static', url: uploadedSource.url, sourceKind: uploadedSource.kind }
    }
    return { kind: 'builtin' }
  }, [displayed, workDescriptor, collaborateDescriptor, uploadedSource, workSlideIndex, theme])

  // The landing keeps Clear's drifting motes, themed gradient and glyph field. Other
  // scenes resolve their own themed baselines; Vibe owns its effect choices.
  const scenePlayground = useMemo<PlaygroundConfig>(() => {
    if (displayed === 'work') return resolveScenePlayground(workDescriptor, theme)
    if (displayed === 'collaborate') return resolveScenePlayground(collaborateDescriptor, theme)
    if (displayed === 'intro') {
      return {
        ...playgroundConfig,
        backgroundColor1: LANDING_CANVAS_GRADIENT[theme].color1,
        backgroundColor2: LANDING_CANVAS_GRADIENT[theme].color2,
        // The landing field spells the site URL and takes its colors from the
        // recolored source field (the themed landing gradient, applied in
        // SceneCanvas) — never the ROYGBV image-gradient palette.
        glyphText: 'joelhoke.me.',
        glyphColorMode: 'source-colors',
        ambient: DEFAULT_HERO_AMBIENT,
      }
    }
    return playgroundConfig
  }, [displayed, workDescriptor, collaborateDescriptor, playgroundConfig, theme])

  // Vibe surface status: a subtle indicator for the upload lifecycle, kept
  // visible even if the visitor hides the control dock mid-processing.
  const vibeStatus: VibeSurfaceStatus | null = uploadPending
    ? { state: 'processing', message: VIBE_UPLOAD_PENDING_LABEL }
    : uploadError
      ? { state: 'error', message: uploadError }
      : null

  // The collaborate chat shell is on screen (guide flag on, chat subview):
  // on mobile this hides the persistent nav to reclaim vertical space.
  const collaborateChatActive =
    COLLABORATE_AI_GUIDE && displayed === 'collaborate' && collaborateView === 'chat'

  // Guide companion chrome: the conversation off the full chat page. The
  // docked companion (wide), the minimized resume bar/pill, and the narrow
  // modal overlay are mutually exclusive; each requires a live conversation
  // and none appears on the chat page itself.
  const guideConversationActive =
    COLLABORATE_AI_GUIDE && !!guideState &&
    (guideState.turns.length > 0 || guidePresentation !== 'page' || guideOverlayOpen)
  const guideChromeOffPage = guideConversationActive && !collaborateChatActive
  const guideCompanionVisible = guideChromeOffPage && guidePresentation === 'companion'
  const guideOverlayVisible =
    guideChromeOffPage && guidePresentation === 'minimized' && guideOverlayOpen
  const guideMinimizedVisible =
    guideChromeOffPage && guidePresentation === 'minimized' && !guideOverlayOpen
  const guideResumeStatus = guideMinimizedVisible
    ? resolveGuideMinimizedStatus(guideState, guideUnseenAnswer)
    : null

  // Whether the transcript is on screen (page, companion, or overlay) —
  // answers arriving while it is hidden flag the resume chrome instead.
  const guideTranscriptVisibleRef = useRef(true)
  useEffect(() => {
    guideTranscriptVisibleRef.current =
      collaborateChatActive || guideCompanionVisible || guideOverlayVisible ||
      (isHome && guidePresentation === 'page' && !menuOpen)
  })

  // Narrow modal overlay: focus containment, Escape back to the resume bar,
  // and inert background content (nav, canvas, foreground) while it is open.
  useEffect(() => {
    if (!guideOverlayVisible) return
    const overlay = guideOverlayRef.current
    const shell = overlay?.parentElement
    if (!overlay || !shell) return
    const background = Array.from(shell.children).filter((el) => el !== overlay)
    background.forEach((el) => el.setAttribute('inert', ''))
    chatHeadingRef.current?.focus({ preventScroll: true })
    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        guideOverlayRestoreFocusRef.current = true
        setGuideOverlayOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusables = Array.from(
        overlay.querySelectorAll<HTMLElement>(focusableSelector),
      ).filter((el) => el.getClientRects().length > 0)
      if (focusables.length === 0) {
        event.preventDefault()
        return
      }
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !overlay.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !overlay.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      background.forEach((el) => el.removeAttribute('inert'))
      document.removeEventListener('keydown', onKeyDown, true)
      if (guideOverlayRestoreFocusRef.current) {
        guideOverlayRestoreFocusRef.current = false
        guideResumeRef.current?.focus({ preventScroll: true })
      }
    }
  }, [guideOverlayVisible])

  return (
    <div
      className={`portfolio-shell${guideCompanionVisible ? ' portfolio-shell--guide-companion' : ''}${
        guideMinimizedVisible ? ' portfolio-shell--guide-minimized' : ''
      }${guideOverlayVisible ? ' portfolio-shell--guide-overlay' : ''}`}
      data-view={displayed}
    >
      {/* Canvas viewport: fills the viewport-bound shell on the scene modes;
          on Home it's measured to the hero's height (effect above) so the
          canvas sits behind the hero only and the rest of the page is
          document background. CanvasFallback's artwork is scoped to this
          wrapper. The SceneCanvas instance keeps a stable React tree position
          across mode changes — never keyed by mode, never duplicated. */}
      <div className="scene-viewport" ref={sceneViewportRef}>
        {/* Static branded layer behind the canvas: visible only while the
            canvas has not painted (no JS / no 2D context). */}
        <CanvasFallback />
        <SceneCanvas
        ref={sceneCanvasRef}
        theme={theme}
        tuningMode={tuningMode}
        sequenceDiagnostics={diagnostics}
        experience={displayed}
        fieldReveal={fieldRevealConfig}
        // Phase 3: on Home the loop parks while the hero is scrolled off
        // screen, and touch belongs to native page scrolling (tap fires an
        // impulse on release); every scene mode keeps the full-canvas
        // contract. Phase 5 adds menu-covered suspension to the same prop.
        suspended={isHome && (!heroVisible || menuOpen)}
        interactionMode={isHome ? 'page' : 'canvas'}
        sceneId={
          displayed === 'work'
            ? `work/${getWorkSlideId(getWorkSlide(workSlideIndex))}`
            : displayed === 'collaborate'
              ? `collaborate/${collaborateStarterId ?? 'default'}${
                  collaborateGuideTopic ? `/${collaborateGuideTopic}` : ''
                }`
              : displayed
        }
        mouseR={sceneConfig.mouseR}
        particleRepel={sceneConfig.particleRepel}
        weatherRepelMult={sceneConfig.weatherRepelMult}
        clickImpulseRadius={sceneConfig.clickImpulseRadius}
        clickImpulseForce={sceneConfig.clickImpulseForce}
        dragInfluenceMult={sceneConfig.dragInfluenceMult}
        rippleStrength={sceneConfig.rippleStrength}
        sourceLayout={sourceLayout}
        source={sceneSource}
        targetRegion={displayed === 'work' ? workTargetRegion : null}
        playgroundConfig={scenePlayground}
        paintTool={displayed === 'vibe' ? paintTool : undefined}
        onPaintStatusChange={setPaintStatus}
        onPaintStrokeEnd={handlePaintStrokeEnd}
        qualityTierOverride={qualityTierOverride}
        onQualityTierChange={(from, to) =>
          trackEvent({ name: 'tier_transition', params: { from_tier: from, to_tier: to } })
        }
        pond={
          displayed === 'vibe' && (pondEnabled || (tuningMode && pondConfig.enabled))
            ? activePondConfig
            : undefined
        }
        pondCharacter={pondCharacter}
        onAmbientWipeEnd={handleAmbientWipeEnd}
        onDiagnosticsUpdate={(snapshot) => {
          setSceneDiagnostics(snapshot)
          if (snapshot.targetCount !== diagnostics.targetCount) {
            setDiagnostics((prev) => ({ ...prev, targetCount: snapshot.targetCount }))
          }
        }}
      />
      </div>
      {/* Persistent frame (homepage-redesign phase 5): always rendered — on
          the landing and inside every section — the home mark and the menu
          are one click away from anywhere. Sits above the canvas (z-index
          contract in globals.css .site-header); the menu itself renders in
          the native top layer. */}
      <SiteHeader
        active={isHome ? 'home' : displayed}
        onNavigate={handleSiteNavigate}
        onMenuOpenChange={setMenuOpen}
      />
      <AnalyticsConsent onClient={(client) => (analyticsClientRef.current = client)} />
      <main
        id="main-content"
        tabIndex={-1}
        className={`foreground-layer${
          displayed === 'collaborate' ? ' foreground-layer--collaborate' : ''
        }${collaborateChatActive ? ' foreground-layer--chat' : ''}`}
      >
        <ExperienceTransition phase={transitionPhase}>
          <div
            className={`foreground-content${
              collaborateChatActive ? ' foreground-content-chat' : ''
            }`}
          >
            {displayed === 'intro' ? (
              // The homepage (homepage-redesign phases 1–2): hero fan over
              // the live glyph field, statement, and the four destination
              // sections. Rendered as static HTML — the LCP candidate, not
              // the canvas — and available immediately; the intro reveal
              // runs independently behind it (no options gating).
              <HomePage
                onSectionLink={handleHomeSectionLink}
                heroRef={setHeroNode}
                heroParallaxEnabled={heroVisible && !menuOpen}
                heroRotations={heroFan.rotation}
                galleryProjects={galleryProjects}
                sectionsEnabled={!menuOpen}
                guide={{
                  state: guideState,
                  getState: () => guideStateRef.current,
                  inline: guidePresentation === 'page',
                  onSend: (message) => sendGuideMessage(message, undefined, true),
                  onStartStarter: (starterId) => {
                    const starter = getCollaborateStarter(starterId)
                    if (!starter) return
                    setGuidePresentation('page')
                    setGuideOverlayOpen(false)
                    setGuideUnseenAnswer(false)
                    sendGuideMessage(starter.prompt, starter.id, true)
                  },
                  onRetry: () => {
                    const last = guideStateRef.current?.lastAttempt
                    if (last) sendGuideMessage(last, undefined, true)
                  },
                  onDraftChange: handleGuideDraftChange,
                  onExpand: openGuideFullConversation,
                  onPopOut: popOutHomeGuide,
                  onReturn: () => {
                    setGuidePresentation('page')
                    setGuideOverlayOpen(false)
                    setGuideUnseenAnswer(false)
                  },
                }}
              />
            ) : displayed === 'work' ? (
              <div className="work-layout">
                {/* Glyph stage: its measured rect positions the hero (fit per
                    the active slide's hero policy — 'viewport' samples at
                    full-viewport size centered on the stage, 'stage' is
                    contained inside the stage bounds) and marks the
                    canvas-dedicated gesture area. Empty and
                    pointer-transparent — the fixed canvas beneath stays
                    interactive. Its geometry does not change when the card
                    expands, so expansion never morphs the canvas. */}
                <div className="work-glyph-stage" aria-hidden="true" ref={glyphStageRef} />
                <WorkExperience
                  slides={WORK_SLIDES}
                  activeIndex={workSlideIndex}
                  onIndexChange={setWorkSlideIndex}
                  headingRef={modeHeadingRef}
                  titleBase={BASE_DOCUMENT_TITLE}
                  modeTitle={EXPERIENCE_SCENES.work.copy.documentTitle}
                  expansionProgress={workExpansionProgress}
                  onExpansionProgressChange={setWorkExpansionProgress}
                  onExpansionMetricsChange={(metrics) => {
                    workOverflowEligibleRef.current = metrics.eligible
                    workExpansionRangeRef.current = metrics.rangePx
                  }}
                  onTrackEvent={trackEvent}
                />
              </div>
            ) : displayed === 'collaborate' ? (
              <CollaborateExperience
                selectedStarterId={collaborateStarterId}
                onSelectStarter={setCollaborateStarterId}
                headingRef={modeHeadingRef}
                guide={
                  guideState
                    ? {
                        view: collaborateView,
                        state: guideState,
                        chatHeadingRef,
                        onSend: sendGuideMessage,
                        onRetry: retryGuideMessage,
                        onReset: resetGuide,
                        onShare: shareGuideConversation,
                        onDraftChange: handleGuideDraftChange,
                        onNavigateToChat: navigateToCollaborateChat,
                        onNavigateToHomeSection: returnToHomeCollaborate,
                        onPopOut: exitGuideChatPage,
                        popOutLabel: guideWideViewport
                          ? COLLABORATE_GUIDE_POP_OUT_LABEL
                          : COLLABORATE_GUIDE_MINIMIZE_LABEL,
                        onSourceNavigate: handleGuideSourceNavigate,
                      }
                    : undefined
                }
              />
            ) : (
              <VibeExperience
                headingRef={modeHeadingRef}
                status={vibeControlsOpen ? null : vibeStatus}
                controlsOpen={vibeControlsOpen}
                onOpenControls={() => setVibeControlsOpen(true)}
                ctaRef={vibeCtaRef}
                controlsId={vibeToolbarId}
              />
            )}
          </div>
        </ExperienceTransition>
      </main>
      {/* Docked companion (wide viewports): a nonmodal complementary region
          alongside Work/Vibe. Rendered at the shell level — inside the
          foreground layers a fixed panel would be trapped by the work panel's
          backdrop-filter containing block (same trap as the media lightbox). */}
      {guideCompanionVisible && guideState && (
        <aside className="guide-companion" role="complementary" aria-label="Joel’s guide conversation">
          <ChatShell
            variant="companion"
            heading={guideState.heading}
            state={guideState}
            headingRef={chatHeadingRef}
            onSend={(content) => sendGuideMessage(content)}
            onRetry={retryGuideMessage}
            onDraftChange={handleGuideDraftChange}
            onShare={shareGuideConversation}
            onMinimize={minimizeGuideCompanion}
            minimizeLabel={COLLABORATE_GUIDE_MINIMIZE_LABEL}
            onExpand={openGuideFullConversation}
            onSourceNavigate={handleGuideSourceNavigate}
          />
        </aside>
      )}
      {/* Narrow modal overlay: the full-viewport conversation over the current
          site (hash untouched). Focus is contained and the background is inert
          while it is open (effect above). */}
      {guideOverlayVisible && guideState && (
        <div
          className="guide-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Conversation with Joel’s guide"
          ref={guideOverlayRef}
        >
          <ChatShell
            variant="modal"
            heading={guideState.heading}
            state={guideState}
            headingRef={chatHeadingRef}
            onSend={(content) => sendGuideMessage(content)}
            onRetry={retryGuideMessage}
            onDraftChange={handleGuideDraftChange}
            onShare={shareGuideConversation}
            onMinimize={closeGuideOverlay}
            minimizeLabel={COLLABORATE_GUIDE_MINIMIZE_LABEL}
            onSourceNavigate={handleGuideSourceNavigate}
          />
        </div>
      )}
      {/* Minimized chrome: the guide title plus pending/new-answer status —
          never transcript text. A bottom bar on narrow screens (safe-area
          aware), a compact pill on desktop. */}
      {guideMinimizedVisible && guideState && (
        <div className="guide-resume">
          <button
            type="button"
            className="guide-resume-button"
            ref={guideResumeRef}
            onClick={handleGuideResume}
          >
            <span className="guide-resume-title">
              {guideState.heading ?? COLLABORATE_GUIDE_PENDING_HEADING}
            </span>
            {guideResumeStatus && (
              <span className="guide-resume-status" role="status">
                {guideResumeStatus === 'pending'
                  ? COLLABORATE_GUIDE_RESUME_PENDING_STATUS
                  : COLLABORATE_GUIDE_RESUME_UNSEEN_STATUS}
              </span>
            )}
            <span className="visually-hidden"> — {COLLABORATE_GUIDE_RESUME}</span>
          </button>
        </div>
      )}
      {/* Crawlable work digest: the interactive work surface only mounts after
          client-side hash/navigation state resolves, so the static export
          carries the full story content here instead. Visually hidden but
          semantic; unmounted while the work surface itself is on screen to
          avoid duplicated content for assistive tech. Links are tabIndex={-1}:
          they exist for crawlers and AT browse mode, and must NOT sit in the
          keyboard tab order — a tab stop on an invisible, unfocusable-looking
          target is a WCAG 2.4.7 (Focus Visible) failure. */}
      {displayed !== 'work' && (
        <section className="visually-hidden" aria-label="Work case studies">
          <h2>Work</h2>
          {WORK_SLIDES.map((slide) =>
            slide.kind === 'intro' ? (
              <article key={slide.id}>
                <h3>{slide.title}</h3>
                <p>{slide.copy}</p>
              </article>
            ) : (
              <article key={slide.story.id}>
                <h3>{slide.story.title}</h3>
                <p>{slide.story.thesis}</p>
                <p>
                  {slide.story.role} — {slide.story.context}
                </p>
                <p>{slide.story.outcome}</p>
                {slide.story.access === 'protected' ? (
                  <a href={`/protected-work?story=${slide.story.protectedId}`} tabIndex={-1}>
                    View this confidential case study
                  </a>
                ) : (
                  <>
                    <a href={`#work/${slide.story.id}`} tabIndex={-1}>
                      View this case study
                    </a>
                    {slide.story.links.map((link) => (
                      <a key={link.url} href={link.url} tabIndex={-1}>
                        {link.label}
                      </a>
                    ))}
                  </>
                )}
              </article>
            ),
          )}
        </section>
      )}
      {/* Crawlable collaborate digest: same rationale as the work digest
          above — the interactive surface only mounts after client-side
          navigation resolves, so the static export carries the invitation
          copy and the mailto route here. Visually hidden but semantic;
          unmounted while the collaborate surface itself is on screen. */}
      {displayed !== 'collaborate' && (
        <section className="visually-hidden" aria-label="Collaborate">
          <h2>Collaborate</h2>
          <p>{COLLABORATE_HEADLINE}</p>
          <p>{COLLABORATE_ENERGIZING_STATEMENT}</p>
          {COLLABORATE_SHOW_STARTERS && (
            <ul>
              {CONVERSATION_STARTERS.map((starter) => (
                <li key={starter.id}>
                  {starter.label} {starter.response}
                </li>
              ))}
            </ul>
          )}
          <a href={COLLABORATE_CONTACT.mailtoUrl} tabIndex={-1}>
            {COLLABORATE_CONTACT.primaryLabel}
          </a>
        </section>
      )}
      {/* Crawlable vibe digest: same rationale as the work digest above — the
          interactive surface only mounts after client-side navigation
          resolves, so the static export carries the invitation copy, the
          privacy note, and the preset names here. Visually hidden but
          semantic; unmounted while the vibe surface itself is on screen. */}
      {displayed !== 'vibe' && (
        <section className="visually-hidden" aria-label="Vibe">
          <h2>Vibe</h2>
          <p>{VIBE_INVITATION}</p>
          <p>{VIBE_PRIVACY_NOTE}</p>
          <ul>
            {VIBE_PRESETS.map((preset) => (
              <li key={preset.id}>{preset.label}</li>
            ))}
          </ul>
        </section>
      )}
      {displayed === 'vibe' && (
        <VibeToolbar
          id={vibeToolbarId}
          open={vibeControlsOpen}
          config={playgroundConfig}
          onChange={handlePlaygroundConfigChange}
          onCommitGlyphText={handleCommitGlyphText}
          presets={VIBE_PRESETS}
          onSelectPreset={handleApplyVibePreset}
          onUpload={handleUploadSource}
          privacyNote={VIBE_PRIVACY_NOTE}
          uploadPending={uploadPending}
          uploadPendingLabel={VIBE_UPLOAD_PENDING_LABEL}
          uploadError={uploadError}
          uploadedFilename={uploadedSource?.filename ?? DEFAULT_UPLOADED_SVG_FILENAME}
          paintTool={paintTool}
          onPaintToolChange={handlePaintToolChange}
          paintStatus={paintStatus}
          canUndo={vibeCanUndo}
          canRedo={vibeCanRedo}
          onUndo={handleUndoVibe}
          onRedo={handleRedoVibe}
          onReset={handleResetPlaygroundConfig}
          onClearPaint={handleClearPaint}
          canvasRef={sceneCanvasRef}
          debugMode={tuningMode}
          pond={pondConfig}
          onPondChange={handlePondChange}
          sound={{
            config: sonification.config,
            playback: sonification.playback,
            error: sonification.error,
          }}
          onSoundConfigChange={sonification.updateConfig}
          onSoundPlay={sonification.play}
          onSoundPause={sonification.pause}
          clip={clipRecorder}
          onExportCapture={handleExportCapture}
        />
      )}
      {displayed === 'vibe' && vibeControlsOpen && (
        <>
          <AmbientCarousel
            onPrevious={() => handleAmbientNavigate('prev')}
            onNext={() => handleAmbientNavigate('next')}
            disabled={ambientWipeActive}
            label={ambientSceneLabel}
          />
          <PondControl
            enabled={pondEnabled}
            character={pondCharacter}
            onToggle={() => setPondEnabled((prev) => !prev)}
            onSelect={setPondCharacter}
            onInteract={() => {
              mementoTrackerRef.current.touchElement('pond')
              scheduleMementoAutosave()
            }}
          />
          <SoundControl
            expanded={soundExpanded}
            playback={sonification.playback}
            error={sonification.error}
            direction={sonification.config.direction}
            onExpand={() => setSoundExpanded(true)}
            onDisable={handleSoundDisable}
            onPlay={handleSoundPlay}
            onPause={handleSoundPause}
            onCycleDirection={handleSoundCycleDirection}
            onInteract={() => {
              mementoTrackerRef.current.touchElement('music')
              scheduleMementoAutosave()
            }}
          />
        </>
      )}
      {displayed === 'vibe' && (
        <SonificationOverlay
          active={sonification.playback === 'playing' || sonification.playback === 'paused'}
          getSweepPosition={sonification.getSweepPosition}
          getActiveDirection={sonification.getActiveDirection}
        />
      )}
      <CreationToast open={creationToastOpen} onDismiss={() => setCreationToastOpen(false)} />
      {tuningMode && (
        <TuningPanel
          speed={diagnostics.speed}
          onSpeedChange={handleSpeedChange}
          sceneConfig={sceneConfig}
          onSceneConfigChange={handleSceneConfigChange}
          onResetSceneConfig={resetSceneConfig}
          sourceLayout={sourceLayout}
          onSourceLayoutChange={handleSourceLayoutChange}
          onResetSourceLayout={resetSourceLayout}
          fieldReveal={fieldRevealConfig}
          activeRevealMode={displayed === 'intro' ? 'landing' : displayed}
          onFieldRevealChange={handleFieldRevealChange}
          onResetFieldReveal={resetFieldRevealConfig}
          targetCount={diagnostics.targetCount}
          sceneDiagnostics={sceneDiagnostics}
          qualityTierOverride={qualityTierOverride}
          onQualityTierOverrideChange={setQualityTierOverride}
          onCopyConfiguration={handleCopyConfiguration}
          heroFan={heroFan}
          onHeroFanChange={handleHeroFanChange}
          onResetHeroFan={resetHeroFan}
          onCopyHeroFanValues={copyHeroFanValues}
          onPlay={play}
          onPause={pause}
          onReplay={replay}
          onPrevPhase={() => jumpToPhase(previousPhase(diagnostics.phase, timingRef.current))}
          onNextPhase={() => jumpToPhase(nextPhase(diagnostics.phase, timingRef.current))}
          totalDurationMs={getTotalDuration(portfolioIntroPreset.timing)}
          effectiveOptionStaggerMs={diagnostics.effectiveOptionStaggerMs}
          effectiveOptionItemDurationMs={diagnostics.effectiveOptionItemDurationMs}
          timingFallbackActive={diagnostics.timingFallbackActive}
        />
      )}
      {pendingPaintAction && (
        <div
          className="paint-confirm-overlay"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.stopPropagation()
              cancelPendingPaintAction()
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="paint-confirm-title"
            aria-describedby="paint-confirm-desc"
            className="paint-confirm-dialog"
          >
            <h2 id="paint-confirm-title" className="paint-confirm-title">
              Discard your painting?
            </h2>
            <p id="paint-confirm-desc" className="paint-confirm-body">
              This clears the paint you added to the field. The base image stays
              untouched, but the paint can&apos;t be recovered.
            </p>
            <div className="paint-confirm-actions">
              <button
                ref={paintConfirmCancelRef}
                type="button"
                className="paint-confirm-button"
                onClick={cancelPendingPaintAction}
              >
                Keep painting
              </button>
              <button
                type="button"
                className="paint-confirm-button paint-confirm-button-danger"
                onClick={confirmPendingPaintAction}
              >
                Discard and continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
