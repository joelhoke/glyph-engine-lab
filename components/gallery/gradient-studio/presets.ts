import chromaticCode from "./presets/chromatic-code.gradient.json";
import {
  startingDocument,
  validateDocument,
  freshDocument,
  type GradientDocument,
  type Layer,
  type ColorPoint,
  uid,
} from "./model";
export const palettes = [
  { name: "Afterglow", colors: ["#23285c", "#8a9fbb", "#f0b598", "#e36944"] },
  { name: "Tidal", colors: ["#101a32", "#297d91", "#a5d6c5", "#e9e0a3"] },
  { name: "Orchid", colors: ["#291d4a", "#8d63ac", "#e597c5", "#f3dbc3"] },
  { name: "Solar", colors: ["#341739", "#c63c3a", "#f4a34d", "#f7e4b8"] },
  { name: "Electric", colors: ["#11124b", "#5358ec", "#95e4cb", "#eef2c1"] },
  { name: "Graphite", colors: ["#111315", "#50545a", "#a3a4a1", "#f0eee5"] },
];
export function applyPalette(layer: Layer, colors: string[]) {
  layer.points.forEach((p, i) => (p.color = colors[i % colors.length]));
  layer.stops.forEach(
    (s, i) =>
      (s.color =
        colors[
          Math.round((i / (layer.stops.length - 1)) * (colors.length - 1))
        ]),
  );
}
const definitions: {
  name: string;
  description: string;
  colors: string[];
  setup: (l: Layer) => void;
}[] = [
  {
    name: "Afterglow",
    description: "A slow conversation in color",
    colors: palettes[0].colors,
    setup: () => {},
  },
  {
    name: "Undertow",
    description: "Pull a current through the field",
    colors: palettes[1].colors,
    setup: (l) => {
      l.motion.stir = 0.65;
      l.motion.wave = 0.18;
      l.motion.drift = 0.2;
    },
  },
  {
    name: "Orbit",
    description: "Color turning around a quiet center",
    colors: palettes[2].colors,
    setup: (l) => {
      l.motion.spin = 0.7;
      l.motion.stir = 0;
      l.motion.drift = 0.18;
    },
  },
  {
    name: "Soft signal",
    description: "A field of color, printed in dots",
    colors: palettes[2].colors,
    setup: (l) => {
      l.surface.kind = "halftone";
      l.surface.spacing = 18;
      l.surface.dotSize = 0.9;
      l.surface.contrast = 0.64;
      l.surface.retention = 1;
      l.surface.grain = 0;
      l.surface.edge = 0;
      l.motion.drift = 0.3;
      l.motion.stir = 0.15;
    },
  },
  {
    name: "Chromatic code",
    description: "A mosaic of little signals",
    colors: chromaticCode.layers[0].points.map(point => point.color),
    setup: () => {},
  },
  {
    name: "Daybreak",
    description: "A simple horizon, softly moving",
    colors: palettes[3].colors,
    setup: (l) => {
      l.kind = "linear";
      l.motion = { ...l.motion, stir: 0, drift: 0, wave: 0.12 };
      l.stops = [
        { ...l.stops[0], color: "#23285c" },
        { ...l.stops[1], color: "#f4b893" },
      ];
    },
  },
  {
    name: "Pulse",
    description: "Ripples from a luminous center",
    colors: palettes[1].colors,
    setup: (l) => {
      l.kind = "radial";
      l.motion.stir = 0;
      l.motion.drift = 0;
      l.motion.ripple = 0.45;
    },
  },
];
// Both reaches use canvas-height units. These are ordinary editable mesh points.
function windowPoint(x: number, y: number, color: string, radius: number,
  radiusY: number, rotation = 0, influence = 1, falloff = 2): ColorPoint {
  return { id: uid(), x, y, color, radius, radiusY, rotation, influence, falloff, opacity: 1 };
}

function windowDocument(warm: boolean): GradientDocument {
  const d = startingDocument();
  d.aspect = 3 / 4;
  d.variation = "bounded";
  d.name = warm ? "Ember Window" : "Spectral Window";
  const field = d.layers[0];
  field.name = d.name;
  field.surface = { ...field.surface, grain: 0.006, glow: 0.025, edge: 0 };
  field.motion = { ...field.motion, drift: 0, stir: 0, wave: 0.021, scale: 1.6 };

  const colors = warm ? {
    crown: "#516c87", upper: "#809bb1", mist: "#b5b4ad",
    center: "#ff8e43", lower: "#f56347", foot: "#f15c9c",
    left: "#def57b", right: "#d9eb5b", rim: "#322638",
  } : {
    crown: "#111734", upper: "#304c77", mist: "#38bed5",
    center: "#c0dfb7", lower: "#ed57cc", foot: "#dc277c",
    left: "#d9f575", right: "#dded68", rim: "#0a0b21",
  };
  field.points = [
    windowPoint(.48, .035, colors.crown, .75, .14, -1, 1.4),
    windowPoint(.46, .18, colors.upper, .69, .16, -2),
    windowPoint(.54, warm ? .28 : .365, colors.mist, .69, warm ? .09 : .16, 2),
    windowPoint(.45, warm ? .48 : .57, colors.center, .72, warm ? .24 : .115, -2, 1.1),
    windowPoint(.55, warm ? .68 : .77, colors.lower, .68, .20, 2),
    windowPoint(.49, .95, colors.foot, .7, .16, -1, 1.2),
    windowPoint(.053, .52, colors.left, .038, .62, -0.6, 3.3, 2.7),
    windowPoint(.953, .58, colors.right, .032, .59, 0.5, 3.1, 2.7),
    windowPoint(.007, .5, colors.rim, .021, .95, 0, 6, 3),
    windowPoint(.993, .52, colors.rim, .018, .97, 0, 6, 3),
    windowPoint(.47, .009, colors.rim, .66, .03, 0, warm ? .85 : 3.3),
    windowPoint(.51, .995, colors.rim, .65, .026, 0, warm ? .8 : 1.6),
  ];
  return d;
}
export const presets = [
  ...definitions.map((p, index) => {
    const d = startingDocument();
    d.name = p.name;
    d.seed = 421 + index * 97;
    applyPalette(d.layers[0], p.colors);
    p.setup(d.layers[0]);
    d.layers[0].name = p.name;
    if (p.name === "Soft signal") d.background = "#11101e";
    if (p.name === "Chromatic code") {
      Object.assign(d, validateDocument(chromaticCode));
    }
    return {
      id: p.name.toLowerCase().replace(/ /g, "-"),
      name: p.name,
      description: p.description,
      colors: p.colors,
      document: d,
    };
  }),
  ...[false, true].map((warm) => {
    const d = windowDocument(warm);
    return {
      id: warm ? "ember-window" : "spectral-window",
      name: d.name,
      description: warm
        ? "A coral field held in luminous edges"
        : "Cyan, lime, and magenta in a soft dark frame",
      colors: [...new Set(d.layers[0].points.map((p) => p.color))],
      document: d,
    };
  }),
];
export const fromPreset = (id: string | number): GradientDocument => {
  const p =
    typeof id === "number" ? presets[id] : presets.find((p) => p.id === id);
  if (!p) throw Error("Unknown preset.");
  return freshDocument(p.document);
};
