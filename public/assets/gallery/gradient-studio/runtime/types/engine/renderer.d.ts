import * as THREE from "three";
import { type SampleHit, type SampleOptions } from "../core/color";
import { type GradientDocument } from "../core/model";
import { type PointerSample } from "../core/motion";
import { type ObjectShape } from "./objects";
import type { ImportedObject } from "./import-object";
import { type ModelMapping } from "./model-projection";
export type ObjectView = "2d" | ObjectShape | "custom";
export type { ModelMapping } from "./model-projection";
export interface RenderInput {
    layerId: string;
    samples: PointerSample[];
    time: number;
}
export interface RendererOptions {
    onError?: (message: string) => void;
    onRestored?: () => void;
}
export declare function createRenderer(canvas: HTMLCanvasElement, initial: GradientDocument, options?: RendererOptions): {
    canvas: HTMLCanvasElement;
    maxSize: number;
    update(d: GradientDocument): void;
    resize: (w: number, h: number) => void;
    render: (time?: number, input?: RenderInput) => void;
    sample: (x: number, y: number, options?: SampleOptions) => SampleHit | null;
    sampleObject: (x: number, y: number, options?: SampleOptions) => SampleHit | null;
    texturePosition: (x: number, y: number) => {
        x: number;
        y: number;
    } | null;
    whenSurfaceReady: () => Promise<void>;
    setSurfacePrint(enabled: boolean): void;
    setTextureDetail(amount: number): void;
    /** Borrows the geometry. Its owner disposes it after replacing or detaching the model. */
    setImportedObject(model: ImportedObject | null, nextMapping?: ModelMapping): void;
    setView(next: ObjectView): void;
    setLighting(lit: boolean): void;
    getCamera: () => THREE.Vector3Tuple;
    setCamera(eye: number[]): void;
    resetCamera(): void;
    setHighlight(bounds: SampleHit["bounds"], mark?: SampleHit["mark"]): void;
    readonly lost: boolean;
    readPixels(): Uint8Array;
    dispose(): void;
};
export type GradientRenderer = ReturnType<typeof createRenderer>;
