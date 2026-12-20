// The playground and the standalone Blox editor share these browser modules.
declare module '*/blox-studio/painting.js' {
  export type Stroke = {
    kind: 'brush' | 'wash'
    color: number
    opacity: number
    radius: number
    pts: number[]
  }
  export type Block = {
    kind: 'frame' | 'rect'
    color: number
    opacity: number
    box: number[]
  }
  export type Edit = Stroke | Block
  export type Changes = {
    palette?: number
    softness: number
    bloom: number
    grain: number
    clear: boolean
    ops: Edit[]
  }
  export type Painting = Omit<Changes, 'clear' | 'ops'> & { palette: number; grid: number; ops: readonly unknown[] }
  export const PALETTES: { name: string; ink: string[] }[]
  export function starter(dark?: boolean): Painting
  export function applyEdits(base: Painting, changes: Changes): Painting
  export function rectangle(n: number, x: number, y: number, w: number, h: number, color: number, opacity: number, frame: boolean): Block
  export function clamp(value: number): number
}

declare module '*/blox-studio/render.js' {
  import type { Edit, Painting } from '*/blox-studio/painting.js'
  export class Renderer {
    render(canvas: HTMLCanvasElement, doc: Painting, size: number, live: Edit | null): void
    reset(): void
  }
}
