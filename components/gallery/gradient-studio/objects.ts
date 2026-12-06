// Basic objects from GradientBuilder c4f6677; rendered by its original engine.
export const OBJECT_OPTIONS = [
  { id: "cube", label: "Cube" },
  { id: "cuboid", label: "Cuboid" },
  { id: "pyramid", label: "Square-based pyramid" },
  { id: "cone", label: "Cone" },
  { id: "cylinder", label: "Cylinder" },
  { id: "sphere", label: "Sphere" },
  { id: "frustum", label: "Square frustum" },
  { id: "pentagonal-prism", label: "Pentagonal prism" },
  { id: "triangular-prism", label: "Triangular prism" },
  { id: "torus", label: "Torus" },
  { id: "hemisphere", label: "Hemisphere" },
  { id: "ring", label: "Ring" },
] as const;
export type ObjectShape = (typeof OBJECT_OPTIONS)[number]["id"];
