import { type GradientDocument } from "./core/model";
export type GallerySettings = {
    document: GradientDocument;
};
export declare function createGalleryEngine(canvas: HTMLCanvasElement, settings: GallerySettings, onChange: (document: GradientDocument, previous: GradientDocument) => void, fail: (s: string) => void): Promise<{
    update(s: GallerySettings): void;
    render(delta: number, running: boolean): void;
    dispose(): void;
}>;
