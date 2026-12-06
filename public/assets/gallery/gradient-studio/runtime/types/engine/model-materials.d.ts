import type { Vector2 } from "three";
export type ImageSource = () => Promise<Blob>;
export interface DetailMap {
    source: ImageSource;
    label: string;
    texCoord: number;
    offset: [number, number];
    scale: [number, number];
    rotation: number;
    wrap: number;
    amount: number;
    bump?: boolean;
}
export type MaterialMaps = {
    color?: DetailMap;
    normal?: DetailMap;
    occlusion?: DetailMap;
};
export declare const mapSlots: readonly ["color", "normal", "occlusion"];
export declare function transformDetailUV(target: Vector2, u: number, v: number, map: DetailMap, fromOBJ?: boolean): void;
interface TextureInfo {
    index: number;
    texCoord?: number;
    scale?: number;
    strength?: number;
    extensions?: {
        KHR_texture_transform?: {
            rotation?: number;
            offset?: number[];
            scale?: number[];
            texCoord?: number;
        };
    };
}
export interface GltfMaterialData {
    textures?: {
        source?: number;
        sampler?: number;
    }[];
    images?: {
        name?: string;
        uri?: string;
        bufferView?: number;
        mimeType?: string;
    }[];
    samplers?: {
        wrapS?: number;
        wrapT?: number;
    }[];
    materials?: {
        pbrMetallicRoughness?: {
            baseColorTexture?: TextureInfo;
        };
        normalTexture?: TextureInfo;
        occlusionTexture?: TextureInfo;
    }[];
    bufferViews?: {
        buffer: number;
        byteOffset?: number;
        byteLength: number;
    }[];
}
export declare function gltfMaterials(doc: GltfMaterialData, buffers: Uint8Array[], files: File[], warnings: Set<string>): MaterialMaps[];
export declare function objMaterials(obj: string, files: File[], warnings: Set<string>): Promise<{
    materials: MaterialMaps[];
    ids: Map<string, number>;
}>;
export {};
