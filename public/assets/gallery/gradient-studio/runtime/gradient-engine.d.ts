export interface SampleColor {
    hex: string;
    rgb: [
        number,
        number,
        number
    ];
    hsl: [
        number,
        number,
        number
    ];
    alpha: number;
    css: string;
}
export interface SampleHit {
    layerId: string;
    color: SampleColor;
    layerColor: SampleColor;
    position: {
        x: number;
        y: number;
    };
    bounds?: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    mark?: "circle" | "rectangle";
    mesh?: {
        /** Source coordinates after motion and gesture deformation. */
        position: {
            x: number;
            y: number;
        };
        /** Interpolated mesh before surface effects or layer opacity. */
        color: SampleColor;
        /** Fractions of visible point color, largest first. */
        contributors: {
            pointId: string;
            weight: number;
        }[];
    };
}
export interface SampleOptions {
    layerId?: string;
}
export type GradientKind = "linear" | "radial" | "mesh";
export type BlendMode = "normal" | "multiply" | "screen" | "overlay";
export declare const surfaceKinds: readonly [
    "soft",
    "smoke",
    "silk",
    "ribbed-glass",
    "halftone",
    "pixels",
    "tiles",
    "dither",
    "organic-lines",
    "straight-lines",
    "hatching"
];
export type SurfaceKind = typeof surfaceKinds[number];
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
export declare function blankDocument(): GradientDocument;
export declare function startingDocument(): GradientDocument;
export declare function validateDocument(input: unknown): GradientDocument;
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