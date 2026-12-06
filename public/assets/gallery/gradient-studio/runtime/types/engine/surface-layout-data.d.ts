export interface SurfaceInput {
    positions: Float32Array;
    normals: Float32Array;
    shape?: string;
    extent: number;
}
export interface SurfaceData {
    sheet: Float32Array;
    mode: Float32Array;
    normals: Float32Array;
    atlas: Float32Array;
    hashSize: number;
    basePitch: number;
}
export declare const layoutLevels = 7;
export declare const layoutTextureWidth = 1024;
export declare function buildSurfaceData(input: SurfaceInput): SurfaceData;
