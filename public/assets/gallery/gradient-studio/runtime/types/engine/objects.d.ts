import { BufferGeometry } from "three";
export declare const OBJECT_OPTIONS: readonly [{
    readonly id: "cube";
    readonly label: "Cube";
}, {
    readonly id: "cuboid";
    readonly label: "Cuboid";
}, {
    readonly id: "pyramid";
    readonly label: "Square-based pyramid";
}, {
    readonly id: "cone";
    readonly label: "Cone";
}, {
    readonly id: "cylinder";
    readonly label: "Cylinder";
}, {
    readonly id: "sphere";
    readonly label: "Sphere";
}, {
    readonly id: "frustum";
    readonly label: "Square frustum";
}, {
    readonly id: "pentagonal-prism";
    readonly label: "Pentagonal prism";
}, {
    readonly id: "triangular-prism";
    readonly label: "Triangular prism";
}, {
    readonly id: "torus";
    readonly label: "Torus";
}, {
    readonly id: "hemisphere";
    readonly label: "Hemisphere";
}, {
    readonly id: "ring";
    readonly label: "Ring";
}];
export type ObjectShape = (typeof OBJECT_OPTIONS)[number]["id"];
export declare function createObjectGeometry(shape: ObjectShape): BufferGeometry;
