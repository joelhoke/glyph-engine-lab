import chromaticCode from "./presets/chromatic-code.gradient.json";
import {
  blankDocument,
  startingDocument,
  makeFirstLayer,
  validateDocument,
  freshDocument,
  type GradientDocument,
  type Layer,
  type ColorPoint,
  type Vec,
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
      l.surface.halftoneMode = "dots";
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
function meshPoint(x: number, y: number, color: string, radius: number,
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
    meshPoint(.48, .035, colors.crown, .75, .14, -1, 1.4),
    meshPoint(.46, .18, colors.upper, .69, .16, -2),
    meshPoint(.54, warm ? .28 : .365, colors.mist, .69, warm ? .09 : .16, 2),
    meshPoint(.45, warm ? .48 : .57, colors.center, .72, warm ? .24 : .115, -2, 1.1),
    meshPoint(.55, warm ? .68 : .77, colors.lower, .68, .20, 2),
    meshPoint(.49, .95, colors.foot, .7, .16, -1, 1.2),
    meshPoint(.053, .52, colors.left, .038, .62, -0.6, 3.3, 2.7),
    meshPoint(.953, .58, colors.right, .032, .59, 0.5, 3.1, 2.7),
    meshPoint(.007, .5, colors.rim, .021, .95, 0, 6, 3),
    meshPoint(.993, .52, colors.rim, .018, .97, 0, 6, 3),
    meshPoint(.47, .009, colors.rim, .66, .03, 0, warm ? .85 : 3.3),
    meshPoint(.51, .995, colors.rim, .65, .026, 0, warm ? .8 : 1.6),
  ];
  return d;
}
function organicLinesPreset() {
  const document = startingDocument();
  const layer = makeFirstLayer("mesh");
  document.layers = [layer];
  document.name = layer.name = "Organic lines";
  document.aspect = 1;
  document.seed = 421;
  layer.points = [
    meshPoint(.224, .5, "#ffdc8b", .32, .32, 0, 2.7),
    meshPoint(.12, .1, "#6686ed", .56, .56),
    meshPoint(.83, .17, "#cd92fc", .54, .54),
    meshPoint(.12, .78, "#ef699d", .49, .49),
    meshPoint(.78, .9, "#fe634e", .53, .53),
  ];
  layer.surface = {
    ...layer.surface, kind: "organic-lines", spacing: 13, spacingResponse: 1,
    ink: .46, lineAngle: -18, blackCutoff: .04,
  };
  layer.motion.spin = .04;
  return {
    id: "organic-lines",
    name: document.name,
    description: "Move the gold point to gather the lines around it",
    colors: layer.points.map(p => p.color),
    document,
  };
}

type SurfaceStudy = {
  id: "halftone" | "paper-halftone" | "smoke" | "ribbed-glass" | "silk" | "pixels";
  name: string;
  description: string;
  gradient: { kind: "linear"; start: Vec; end: Vec } | { kind: "radial"; center: Vec; radius: Vec };
  stops: [position: number, color: string][];
  motion: Partial<Layer["motion"]>;
  surface: Partial<Layer["surface"]>;
};

function surfacePreset({ id, name, description, gradient, stops, motion, surface }: SurfaceStudy) {
  const document = blankDocument();
  const layer = makeFirstLayer(gradient.kind);
  document.name = layer.name = name;
  document.layers = [layer];
  document.variation = "bounded";
  Object.assign(layer, gradient);
  layer.stops = stops.map(([position, color]) => ({ id: uid(), position, color, opacity: 1 }));
  const colors = layer.stops.map(stop => stop.color);
  document.background = gradient.kind === "radial" ? colors[colors.length - 1] : colors[0];
  Object.assign(layer.motion, motion);
  Object.assign(layer.surface, surface, { kind: id === "paper-halftone" ? "halftone" : id });
  return { id, name, description, colors, document };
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
  organicLinesPreset(),
  surfacePreset({
    id: "halftone", name: "Color halftone",
    description: "Citron and mint dots curl through deep green ink",
    gradient: { kind: "linear", start: { x: .2, y: .12 }, end: { x: .77, y: .83 } },
    stops: [
      [0, "#051d22"], [.22, "#007e79"], [.39, "#5dffce"], [.53, "#062120"],
      [.71, "#e5ff2b"], [.9, "#00b56e"], [1, "#044337"],
    ],
    motion: { phase: .17, stir: .54, drift: .2, wave: .38, scale: 1.8 },
    surface: { bandSpacing: 21, contrast: .14 },
  }),
  surfacePreset({
    id: "paper-halftone", name: "Paper halftone",
    description: "A saffron sun dissolves into vermilion dots on cream paper",
    gradient: { kind: "radial", center: { x: .58, y: .38 }, radius: { x: .48, y: .65 } },
    stops: [
      [0, "#fffbac"], [.21, "#ffba1a"], [.4, "#ff7212"], [.55, "#ff3518"],
      [.7, "#ce1435"], [1, "#fff0d2"],
    ],
    motion: { phase: .39, wave: .12, drift: .37, ripple: .24, scale: 1.25 },
    surface: { bandSpacing: 20, contrast: .06, grain: .038 },
  }),
  surfacePreset({
    id: "smoke", name: "Iris smoke",
    description: "A pale lilac plume rises through deep violet",
    gradient: { kind: "linear", start: { x: .18, y: .4 }, end: { x: .84, y: .59 } },
    stops: [
      [0, "#08071d"], [.25, "#230869"], [.43, "#683bff"], [.54, "#c798ff"],
      [.61, "#d3fbff"], [.68, "#4242d9"], [.84, "#110c54"], [1, "#030412"],
    ],
    motion: { phase: .25, flow: .32, stir: .32, drift: .34, wave: .28, scale: 2.1 },
    surface: { textureScale: .86, textureStrength: 1.64 },
  }),
  surfacePreset({
    id: "ribbed-glass", name: "Ribbed glass",
    description: "Arctic blue and turquoise light through tilted glass",
    gradient: { kind: "radial", center: { x: .45, y: .49 }, radius: { x: .55, y: .71 } },
    stops: [
      [0, "#dcfff5"], [.23, "#76ffe5"], [.36, "#04e9de"], [.48, "#0862f3"],
      [.65, "#021150"], [.8, "#0d68e5"], [.91, "#7dfce9"], [1, "#e4fff9"],
    ],
    motion: { phase: .6, stir: .19, wave: .44, drift: .36, scale: 1.3 },
    surface: { textureScale: .9, textureStrength: 1.19, textureAngle: -16 },
  }),
  surfacePreset({
    id: "silk", name: "Rose silk",
    description: "Pearl highlights spill across folds of rose and burgundy",
    gradient: { kind: "linear", start: { x: .16, y: .9 }, end: { x: .91, y: .16 } },
    stops: [
      [0, "#280721"], [.22, "#8a1036"], [.34, "#ff586b"], [.44, "#ffbb9b"],
      [.55, "#e22f5d"], [.69, "#570622"], [.87, "#f37c99"], [1, "#6a062e"],
    ],
    motion: { phase: .57, wave: .42, drift: .2, flow: .23, stir: .24, scale: 1.4 },
    surface: { textureScale: 1.13, textureAngle: 66, textureStrength: 1.3 },
  }),
  surfacePreset({
    id: "pixels", name: "Arcade pixels",
    description: "Blocks of hot pink, tangerine and electric purple",
    gradient: { kind: "radial", center: { x: .54, y: .46 }, radius: { x: .68, y: .85 } },
    stops: [
      [0, "#fcff73"], [.13, "#ffe419"], [.25, "#ff5320"], [.42, "#ff30ac"],
      [.57, "#8449ff"], [.73, "#220757"], [.93, "#6e45ff"], [1, "#83edff"],
    ],
    motion: { phase: .31, flow: .69, wave: .22, drift: .15, scale: 3.32 },
    surface: { pixelSize: 39 },
  }),
];
export const fromPreset = (id: string | number): GradientDocument => {
  const p =
    typeof id === "number" ? presets[id] : presets.find((p) => p.id === id);
  if (!p) throw Error("Unknown preset.");
  return freshDocument(p.document);
};
