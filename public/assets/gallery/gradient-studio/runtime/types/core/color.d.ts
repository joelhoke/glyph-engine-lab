export interface SampleColor {
    hex: string;
    rgb: [number, number, number];
    hsl: [number, number, number];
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
export declare function describeColor(rgba: number[]): SampleColor;
/** Same straight-alpha, sRGB compositing as the shader. */
export declare function composite(b: number[], raw: number[], opacity: number, mode: string): number[];
