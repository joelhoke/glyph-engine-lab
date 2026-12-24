// The gallery only creates studies with the studio's built-in palettes.
declare module '*/inkblot-studio/src/core/study.js' {
  export type Drop = {
    kind: 'drop'
    t: number
    seed: number
    ink: number
    palette: number
    x: number
    y: number
    path: [number, number, number][]
  }
  export type Edit = Drop | { kind: 'fold'; pressure: number; t: number } | { kind: 'dry' }
  export type Study = { id: string; palette: number; time: number; actions: Edit[] }
  export function fresh(): Study
  export function sample(): Study
  export function readStudy(text: string): Study
  export function uniqueSeed(): number
  export class History {
    constructor(study: Study)
    study: Study
    load(study: Study): void
    now(): number
    snapshot(): Study
    commit(edit: Edit): void
    undo(): void
  }
}

declare module '*/inkblot-studio/src/core/paper.js' {
  import type { Drop } from '*/inkblot-studio/src/core/study.js'
  export const W: number, H: number, HALF: number
  export const palettes: { name: string; method: string; wells: [string, string][]; colors: string[] }[]
  export function clamp(value: number, min?: number, max?: number): number
  export function deposits(drop: Drop): { x: number; y: number; r: number }[]
}
