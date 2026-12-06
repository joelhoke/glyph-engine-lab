import { type GradientDocument } from "./model";
export declare const migrationNotice: () => "" | "Updated older artwork to version 3. Original JSON is available in My projects → Original backups.";
export declare const storage: {
    save(d: GradientDocument): Promise<void>;
    list(): Promise<GradientDocument[]>;
    last(): Promise<GradientDocument | null>;
    presets(): Promise<GradientDocument[]>;
    preset(d: GradientDocument): Promise<GradientDocument>;
    setDefault(d: GradientDocument): Promise<void>;
    default(): Promise<GradientDocument | null>;
    importProject(text: string): Promise<GradientDocument>;
    backups(): Promise<{
        id: string;
        name: string;
        original: unknown;
    }[]>;
    remove(id: string, store?: string): Promise<void>;
};
export declare function createHandoff(d: GradientDocument): Promise<string>;
export declare function readHandoff(id: string): Promise<GradientDocument>;
