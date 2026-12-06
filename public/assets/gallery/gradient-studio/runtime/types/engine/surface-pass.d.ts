import * as THREE from "three";
import type { GradientDocument, Layer } from "../core/model";
import type { ObjectShape } from "./objects";
type Hit = THREE.Intersection;
/** Geometry, field textures and screen-space composition owned exclusively by the 3D print preview. */
export declare function createSurfacePass(gl: THREE.WebGLRenderer, layerUniforms: Record<string, THREE.IUniform>, redraw: () => void, onError?: (message: string) => void): {
    selectGeometry: (geometry: THREE.BufferGeometry, shape: ObjectShape | "custom", needsMarks: boolean) => void;
    suspend(): void;
    /** Drop the derived layout before the borrowed input geometry is released. */
    forgetImported(geometry: THREE.BufferGeometry | undefined): void;
    whenReady: () => Promise<void>;
    updateFields: (doc: GradientDocument, draw: (layer: Layer, target: THREE.WebGLRenderTarget) => void) => void;
    pickMaterial: THREE.ShaderMaterial;
    draw(doc: GradientDocument, camera: THREE.Camera, width: number, height: number, setLayer: (l: Layer) => void): THREE.Texture<unknown, THREE.TextureEventMap>;
    intersect(ray: THREE.Raycaster): THREE.Intersection<THREE.Object3D<THREE.Object3DEventMap>> | undefined;
    texturePosition(hit: Hit): {
        x: number;
        y: number;
    };
    beginPick(hit: Hit): boolean;
    bindPickField(id: string): boolean;
    rememberHit(layerId: string, site: THREE.Vector4): void;
    highlight(enabled: boolean): void;
    dispose(): void;
};
export {};
