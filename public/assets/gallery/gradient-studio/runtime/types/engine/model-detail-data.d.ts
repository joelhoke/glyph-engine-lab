import { type BufferGeometry } from "three";
import { type MaterialMaps } from "./model-materials";
import type { ModelDetail } from "./model-detail";
export declare function prepareModelDetail(geometry: BufferGeometry, materials: MaterialMaps[], warnings: Set<string>, signal?: AbortSignal): Promise<ModelDetail | undefined>;
