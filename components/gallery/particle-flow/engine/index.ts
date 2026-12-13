import type { EngineFactory } from '../../playground/usePlayground'
import type { ParticleConfig } from './config'

export type { Formation, ParticleConfig } from './config'
export type ParticleSettings = Partial<ParticleConfig>

interface Effect {
  update(config: ParticleConfig): void
  advance(seconds: number): void
  getStats(): { simulationSupported: boolean }
  destroy(): void
}
interface ParticleModule {
  createParticleFlow(host: HTMLElement, settings: ParticleSettings, options: object, canvas: HTMLCanvasElement): Effect
  validateConfig(settings: ParticleSettings): ParticleConfig
  randomizeConfig(settings: ParticleConfig, seed: number): ParticleConfig
}

// Both gallery and studio load the same self-contained renderer on demand.
const url = '/assets/gallery/particle-flow-studio/embed/particle-flow.js?v=138176c'
let loadedRuntime: ParticleModule | undefined

/** The gallery enables Randomize once its renderer is ready. */
export function randomizeParticleSettings(settings: ParticleSettings, seed: number): ParticleConfig {
  if (!loadedRuntime) throw new Error('The particle renderer is still loading.')
  return loadedRuntime.randomizeConfig(loadedRuntime.validateConfig(settings), seed)
}

export const createParticleEngine: EngineFactory<ParticleSettings> = async (canvas, initial, fail) => {
  const runtime: ParticleModule = loadedRuntime ?? await import(/* webpackIgnore: true */ url)
  loadedRuntime = runtime
  const host = canvas.parentElement
  if (!host) throw new Error('Particle Flow needs a canvas in the preview.')
  const effect = runtime.createParticleFlow(host, initial, {}, canvas)
  if (initial.mode !== 'loop' && !effect.getStats().simulationSupported) {
    fail('Interactive particle forces need floating-point WebGL 2. Try a browser with hardware acceleration.')
  }
  return {
    update(settings) { effect.update(runtime.validateConfig(settings)) },
    render(delta, running) { if (running && delta > 0) effect.advance(delta) },
    dispose() { effect.destroy() },
  }
}
