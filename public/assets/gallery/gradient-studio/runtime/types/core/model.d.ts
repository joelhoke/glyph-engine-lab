export type GradientKind = "linear" | "radial" | "mesh";
export type BlendMode = "normal" | "multiply" | "screen" | "overlay";
export declare const surfaceKinds: readonly ["soft", "smoke", "silk", "ribbed-glass", "halftone", "pixels", "tiles", "dither", "organic-lines", "straight-lines", "hatching"];
export type SurfaceKind = typeof surfaceKinds[number];
export declare const surfaceLabels: Record<SurfaceKind, string>;
export declare function isLineSurface(kind: SurfaceKind): kind is "organic-lines" | "straight-lines" | "hatching";
export declare function needsSurfaceLayout(kind: SurfaceKind): kind is "halftone" | "pixels" | "tiles" | "dither";
export declare function isTextureSurface(kind: SurfaceKind): kind is "smoke" | "silk" | "ribbed-glass";
export declare function spacingKey(surface: Layer["surface"]): "pixelSize" | "bandSpacing" | "spacing";
export type Vec = {
    x: number;
    y: number;
};
export type Stop = {
    id: string;
    color: string;
    opacity: number;
    position: number;
};
export type ColorPoint = Vec & {
    id: string;
    color: string;
    opacity: number;
    radius: number;
    radiusY: number;
    rotation: number;
    influence: number;
    falloff: number;
};
export type GestureSample = Vec & {
    t: number;
    pressure: number;
    active: boolean;
};
export interface Layer {
    id: string;
    name: string;
    kind: GradientKind;
    visible: boolean;
    locked: boolean;
    opacity: number;
    blend: BlendMode;
    start: Vec;
    end: Vec;
    center: Vec;
    radius: Vec;
    stops: Stop[];
    points: ColorPoint[];
    motion: {
        spin: number;
        drift: number;
        wave: number;
        ripple: number;
        stir: number;
        flow: number;
        scale: number;
        direction: number;
        phase: number;
    };
    interaction: {
        radius: number;
        strength: number;
        decay: number;
    };
    surface: {
        kind: SurfaceKind;
        halftoneMode: "bands" | "dots" | "overlay";
        textureScale: number;
        textureStrength: number;
        textureAngle: number;
        pixelSize: number;
        bandSpacing: number;
        dotSize: number;
        ink: number;
        lineAngle: number;
        spacingResponse: number;
        grain: number;
        dither: number;
        glow: number;
        edge: number;
        minCell: number;
        maxCell: number;
        detail: number;
        blackCutoff: number;
        spacing: number;
        contrast: number;
        retention: number;
        gap: number;
        numerals: boolean;
    };
    gesture: GestureSample[];
}
export interface GradientDocument {
    version: 3;
    variation: "free" | "bounded";
    id: string;
    name: string;
    seed: number;
    aspect: number;
    duration: number;
    background: string | null;
    layers: Layer[];
}
export declare const LIMITS: {
    layers: number;
    points: number;
    stops: number;
    samples: number;
    fileBytes: number;
};
export declare const uid: () => `${string}-${string}-${string}-${string}-${string}`;
export declare const clone: <T>(value: T) => T;
export declare function makeLayer(kind?: GradientKind): Layer;
export declare function blankDocument(): GradientDocument;
/** Neutral starting geometry for the first layer of a blank project. */
export declare function makeFirstLayer(kind: GradientKind): Layer;
export declare function startingDocument(): GradientDocument;
export declare function color(v: unknown): string;
/** Upgrade authored data only; storage preserves the original before saving. */
export declare function migrateDocument(input: unknown): unknown;
export declare function isLegacyDocument(input: unknown): boolean;
export declare function validateDocument(input: unknown): GradientDocument;
export declare function parseProject(text: string): GradientDocument;
export declare function freshDocument(d: GradientDocument): GradientDocument;
export declare function duplicateLayer(l: Layer): Layer;
export declare function random(seed: number): () => number;
export declare function vary(d: GradientDocument): GradientDocument;
