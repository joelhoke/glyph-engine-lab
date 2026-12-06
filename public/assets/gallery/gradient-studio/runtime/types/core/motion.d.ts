import type { GestureSample, Layer } from "./model";
export declare const phaseAt: (seconds: number, duration: number) => number;
export type PointerSample = {
    x: number;
    y: number;
    dx: number;
    dy: number;
    pressure: number;
    time: number;
};
export declare function sampleGesture(samples: GestureSample[], t: number): GestureSample | null;
export declare function recordedTrail(layer: Layer, time: number, duration: number): PointerSample[];
