import { type GradientDocument, type Layer } from "./model";
export declare const palettes: {
    name: string;
    colors: string[];
}[];
export declare function applyPalette(layer: Layer, colors: string[]): void;
export declare const presets: {
    id: string;
    name: string;
    description: string;
    colors: string[];
    document: GradientDocument;
}[];
export declare const fromPreset: (id: string | number) => GradientDocument;
