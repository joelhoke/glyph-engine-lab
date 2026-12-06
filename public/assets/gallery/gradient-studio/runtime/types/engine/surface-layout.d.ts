import { BufferGeometry, type IUniform } from "three";
import type { ObjectShape } from "./objects";
export { surfaceLookupGLSL } from "./surface-layout-shader";
export declare function surfacePrintExtent(geometry: BufferGeometry): number;
export declare function makeSurfaceLayout(source: BufferGeometry, shape?: ObjectShape): BufferGeometry<import("three").NormalBufferAttributes, import("three").BufferGeometryEventMap>;
/** Original arrays and materials remain with the caller. Termination interrupts
 * CPU sampling immediately, even while the worker is inside a large triangle mesh. */
export declare function prepareSurfaceLayout(source: BufferGeometry, signal?: AbortSignal): Promise<BufferGeometry>;
export declare function createSurfaceUniforms(): Record<string, IUniform>;
export declare function bindSurfaceLayout(uniforms: Record<string, IUniform>, geometry: BufferGeometry): void;
