import { type GradientDocument } from "../core/model";
import type { SampleOptions, SampleHit } from "../core/color";
export type { SampleColor, SampleHit, SampleOptions } from "../core/color";
export { createRenderer } from "./renderer";
export { validateDocument, startingDocument, blankDocument, surfaceKinds } from "../core/model";
export type { GradientDocument, Layer, GradientKind, SurfaceKind } from "../core/model";
export { presets, fromPreset } from "../core/presets";
export { createHandoff, readHandoff } from "../core/storage";
export interface GradientOptions {
    autoplay?: boolean;
    pointer?: boolean;
    pixelRatio?: number;
    onError?: (message: string) => void;
}
export declare function createGradient(container: HTMLElement, document: GradientDocument, options?: GradientOptions): {
    update(next: GradientDocument): void;
    play(): void;
    pause(): void;
    seek(seconds: number): void;
    restart(): void;
    getDocument(): GradientDocument;
    pointer: (x: number, y: number, pressure?: number, down?: boolean, id?: string | undefined) => void;
    sample(x: number, y: number, options?: SampleOptions): SampleHit | null;
    renderAt(seconds: number): void;
    destroy(): void;
};
export { createGalleryEngine } from "../gallery";
