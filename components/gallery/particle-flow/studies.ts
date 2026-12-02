import { CANVAS_THEMES } from '../../../engine/theme'
import scatterTrip from '../../../public/assets/gallery/particle-flow-studio/presets/scattertrip.json'
import vortex from '../../../public/assets/gallery/particle-flow-studio/presets/vortex-stir.json'
import ladder from './presets/ladder.json'
import triforce from './presets/triforce-v2.json'
import twistedRibs from './presets/twisted-ribs.json'
import type { ParticleConfig, ParticleSettings } from './engine'

export const studyNames = ['Vortex', 'ScatterTrip', 'Tidal', 'Ladder', 'Triforce', 'TwistedRibs'] as const
export type Study = (typeof studyNames)[number]
export const particleStops = ['colorA', 'colorB', 'colorC'] as const
export const meshStops = ['background', 'backgroundEnd', 'backgroundAccent'] as const
export type ColorStop = (typeof particleStops)[number] | (typeof meshStops)[number]
type Colors = Record<ColorStop, string>
type StudyConfig = ParticleSettings & Colors

// Tidal is a built-in studio preset. The other patterns use studio JSON exports.
const studies: Record<Study, StudyConfig> = {
  Vortex: vortex as StudyConfig,
  ScatterTrip: scatterTrip as StudyConfig,
  Tidal: {
    formation: 'waves', colorA: '#f2deb6', colorB: '#d7a16e', colorC: '#668e88',
    background: '#102323', backgroundEnd: '#276071', backgroundAccent: '#866347',
    amplitude: .65, depth: 1.2, tiltX: 38, tiltY: -18, gradient: 'height', frequency: 4, turbulence: .2,
  },
  Ladder: ladder as StudyConfig,
  Triforce: triforce as StudyConfig,
  TwistedRibs: twistedRibs as StudyConfig,
}

const lightColors: Record<Study, Colors> = {
  Vortex: {
    colorA: CANVAS_THEMES.light.accent, colorB: '#128584', colorC: '#474b99',
    background: CANVAS_THEMES.light.canvas, backgroundEnd: '#bce9e3', backgroundAccent: '#d0c6ec',
  },
  ScatterTrip: {
    colorA: '#8b328b', colorB: '#305e91', colorC: '#3f215d',
    background: '#e1ebfa', backgroundEnd: '#efc8d7', backgroundAccent: '#d4b8e8',
  },
  Tidal: {
    colorA: '#97612c', colorB: '#8b673c', colorC: '#245f62',
    background: '#edf5ed', backgroundEnd: '#b7dad8', backgroundAccent: '#e7d7af',
  },
  Ladder: {
    colorA: '#a15224', colorB: '#187680', colorC: '#182850',
    background: '#f6f4f0', backgroundEnd: '#cce4de', backgroundAccent: '#ebcfd3',
  },
  Triforce: {
    colorA: CANVAS_THEMES.light.accent, colorB: '#087e86', colorC: '#474b99',
    background: CANVAS_THEMES.light.canvas, backgroundEnd: '#c0e4e3', backgroundAccent: '#d8bde7',
  },
  TwistedRibs: {
    colorA: '#14746d', colorB: '#57792c', colorC: '#a4493e',
    background: '#f7f5f4', backgroundEnd: '#ccd6e8', backgroundAccent: '#e8cedf',
  },
}

export type FlowEdits = {
  study: Study
  generated: ParticleConfig | null
  pointer: 'attract' | 'repel'
  fill: ParticleConfig['backgroundMode']
  mesh: 'off' | 'formation' | 'stir'
  gradientMotion: 'off' | 'formation'
  mapping: ParticleConfig['gradient'] | null
  speed: number
  colors: Partial<Colors>
}

export const initialEdits: FlowEdits = {
  study: 'Vortex', generated: null, pointer: 'attract', fill: 'mesh', mesh: 'stir',
  gradientMotion: 'formation', mapping: null, speed: 1, colors: {},
}

export function particleSettings(edits: FlowEdits, light: boolean) {
  const study = studies[edits.study]
  const source = edits.generated ?? study
  // A discovery inherits the named study's palette, including its live theme.
  const palette = light ? lightColors[edits.study] : study
  const motion = edits.fill === 'mesh' ? edits.mesh : edits.gradientMotion
  return {
    ...source, mode: 'flow', pointer: edits.pointer, pointerStrength: 6.4, pointerRadius: 3.2,
    backgroundMode: edits.fill, backgroundMotion: edits.fill === 'solid' ? 'off' : motion,
    backgroundRipples: edits.fill === 'mesh' && motion === 'stir',
    gradient: edits.mapping ?? source.gradient ?? 'radius',
    speed: Math.min(2, (source.speed ?? .65) * edits.speed),
    colorA: edits.colors.colorA ?? palette.colorA,
    colorB: edits.colors.colorB ?? palette.colorB,
    colorC: edits.colors.colorC ?? palette.colorC,
    background: edits.colors.background ?? palette.background,
    backgroundEnd: edits.colors.backgroundEnd ?? palette.backgroundEnd,
    backgroundAccent: edits.colors.backgroundAccent ?? palette.backgroundAccent,
  } satisfies StudyConfig
}
