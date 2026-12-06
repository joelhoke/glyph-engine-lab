import { BufferGeometry } from "three";
import type { ModelDetail } from "./model-detail";
export interface ImportedObject {
    detail?: ModelDetail;
    warnings: string[];
    geometry: BufferGeometry;
    name: string;
    hasUVs: boolean;
    triangleCount: number;
}
export declare function parseObjectFiles(files: File[], signal?: AbortSignal): Promise<ImportedObject>;
