export type GradientKind = "linear" | "radial" | "mesh";
export type BlendMode = "normal" | "multiply" | "screen" | "overlay";
export const surfaceKinds = [
  "soft", "smoke", "silk", "ribbed-glass", "halftone", "pixels",
  "tiles", "dither", "organic-lines", "straight-lines", "hatching",
] as const;
export type SurfaceKind = typeof surfaceKinds[number];
export const surfaceLabels: Record<SurfaceKind, string> = {
  soft: "Soft field", halftone: "Halftone", tiles: "Tiles", dither: "Dither",
  smoke: "Smoke", "ribbed-glass": "Ribbed glass", silk: "Silk", pixels: "Pixels",
  "organic-lines": "Organic lines", "straight-lines": "Straight lines", hatching: "Hatching",
};
export function isLineSurface(kind: SurfaceKind) {
  return kind === "organic-lines" || kind === "straight-lines" || kind === "hatching";
}
export function needsSurfaceLayout(kind: SurfaceKind) {
  return kind === "halftone" || kind === "tiles" || kind === "dither" || kind === "pixels";
}
export function isTextureSurface(kind: SurfaceKind) {
  return kind === "smoke" || kind === "ribbed-glass" || kind === "silk";
}
// Changing the scale of a coarse print must not overwrite a fine dither grid.
export function spacingKey(surface: Layer["surface"]) {
  if (surface.kind === "pixels") return "pixelSize";
  if (surface.kind === "halftone" && surface.halftoneMode === "bands") return "bandSpacing";
  return "spacing";
}
const textureDefaults = {
  textureScale: 1, textureStrength: 1, textureAngle: 0, pixelSize: 42, bandSpacing: 16,
};
const defaultInk = 0.5;
const defaultLineAngle = -30;
const defaultSpacingResponse = 1;
export type Vec = { x: number; y: number };
export type Stop = {
  id: string;
  color: string;
  opacity: number;
  position: number;
};
export type ColorPoint = Vec & {
  id: string;
  color: string;
  opacity: number;
  radius: number;
  radiusY: number;
  rotation: number;
  influence: number;
  falloff: number;
};
export type GestureSample = Vec & {
  t: number;
  pressure: number;
  active: boolean;
};
export interface Layer {
  id: string;
  name: string;
  kind: GradientKind;
  visible: boolean;
  locked: boolean;
  opacity: number;
  blend: BlendMode;
  start: Vec;
  end: Vec;
  center: Vec;
  radius: Vec;
  stops: Stop[];
  points: ColorPoint[];
  motion: {
    spin: number;
    drift: number;
    wave: number;
    ripple: number;
    stir: number;
    flow: number;
    scale: number;
    direction: number;
    phase: number;
  };
  interaction: { radius: number; strength: number; decay: number };
  surface: {
    kind: SurfaceKind;
    halftoneMode: "bands" | "dots" | "overlay";
    textureScale: number;
    textureStrength: number;
    textureAngle: number;
    pixelSize: number;
    bandSpacing: number;
    dotSize: number;
    ink: number;
    lineAngle: number;
    spacingResponse: number;
    grain: number;
    dither: number;
    glow: number;
    edge: number;
    minCell: number;
    maxCell: number;
    detail: number;
    blackCutoff: number;
    spacing: number;
    contrast: number;
    retention: number;
    gap: number;
    numerals: boolean;
  };
  gesture: GestureSample[];
}
export interface GradientDocument {
  version: 3;
  variation: "free" | "bounded";
  id: string;
  name: string;
  seed: number;
  aspect: number;
  duration: number;
  background: string | null;
  layers: Layer[];
}
export const LIMITS = {
  layers: 8,
  points: 16,
  stops: 8,
  samples: 3600,
  fileBytes: 2_000_000,
};
export const uid = () => crypto.randomUUID();
export const clone = <T>(value: T): T => structuredClone(value);
export function makeLayer(kind: GradientKind = "mesh"): Layer {
  const colors = ["#23285c", "#8a9fbb", "#f0b598", "#e36944"];
  const radii = [0.6, 0.48, 0.48, 0.4];
  return {
    id: uid(),
    name:
      kind === "mesh"
        ? "Color field"
        : kind === "linear"
          ? "Linear gradient"
          : "Radial glow",
    kind,
    visible: true,
    locked: false,
    opacity: 1,
    blend: "normal",
    start: { x: 0.15, y: 0.8 },
    end: { x: 0.85, y: 0.2 },
    center: { x: 0.5, y: 0.5 },
    radius: { x: 0.55, y: 0.55 },
    stops: [
      { id: uid(), color: colors[0], opacity: 1, position: 0 },
      { id: uid(), color: colors[2], opacity: 1, position: 1 },
    ],
    points: colors.map((color, i) => ({
      id: uid(),
      color,
      opacity: 1,
      x: [0.14, 0.66, 0.33, 0.83][i],
      y: [0.24, 0.12, 0.72, 0.8][i],
      radius: radii[i],
      radiusY: radii[i],
      rotation: 0,
      influence: 1,
      falloff: 2,
    })),
    motion: {
      spin: 0,
      drift: 0.13,
      wave: 0,
      ripple: 0,
      stir: 0.24,
      flow: 0,
      scale: 2,
      direction: 1,
      phase: 0,
    },
    interaction: { radius: 0.27, strength: 0.8, decay: 1 },
    surface: {
      kind: "soft",
      halftoneMode: "bands",
      ...textureDefaults,
      dotSize: 0.84,
      ink: defaultInk,
      lineAngle: defaultLineAngle,
      spacingResponse: defaultSpacingResponse,
      grain: 0.025,
      dither: 1,
      glow: 0.05,
      edge: 0.12,
      minCell: 4,
      maxCell: 32,
      detail: 0.6,
      blackCutoff: 0.04,
      spacing: 6,
      contrast: 0.55,
      retention: 1,
      gap: 1.5,
      numerals: false,
    },
    gesture: [],
  };
}
export function blankDocument(): GradientDocument {
  return {
    version: 3,
    variation: "free",
    id: uid(),
    name: "Untitled study",
    seed: 421,
    aspect: 4 / 3,
    duration: 12,
    background: null,
    layers: [],
  };
}
/** Neutral starting geometry for the first layer of a blank project. */
export function makeFirstLayer(kind: GradientKind): Layer {
  const layer = makeLayer(kind);
  layer.points = [{
    ...layer.points[0],
    x: 0.35,
    y: 0.5,
    color: "#808080",
    radius: 0.36,
    radiusY: 0.36,
  }];
  layer.stops[0].color = "#444444";
  layer.stops[1].color = "#cccccc";
  layer.motion = { ...layer.motion, stir: 0, drift: 0 };
  layer.surface = { ...layer.surface, grain: 0, dither: 0, glow: 0, edge: 0 };
  return layer;
}
export function startingDocument(): GradientDocument {
  return { ...blankDocument(), background: "#11131c", layers: [makeLayer()] };
}
function record(v: unknown, label: string): Record<string, unknown> {
  if (!v || typeof v !== "object" || Array.isArray(v))
    throw Error(`${label} must be an object.`);
  return v as Record<string, unknown>;
}
function num(v: unknown, min: number, max: number, label: string): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw Error(`${label} must be between ${min} and ${max}.`);
  return v;
}
function str(v: unknown, label: string, max = 120): string {
  if (typeof v !== "string" || !v.trim() || v.length > max)
    throw Error(`${label} is missing or too long.`);
  return v;
}
function bool(v: unknown): boolean {
  if (typeof v !== "boolean") throw Error("Invalid boolean setting.");
  return v;
}
function choice<T extends string>(v: unknown, values: readonly T[]): T {
  if (!values.includes(v as T))
    throw Error(`Unsupported setting: ${String(v).slice(0, 40)}.`);
  return v as T;
}
export function color(v: unknown): string {
  if (typeof v !== "string" || !/^#[\da-f]{6}$/i.test(v))
    throw Error("Colors must be six-digit hex values.");
  return v.toLowerCase();
}
function vec(v: unknown, min = -2, max = 3): Vec {
  const o = record(v, "Position");
  return { x: num(o.x, min, max, "X"), y: num(o.y, min, max, "Y") };
}
function arr(v: unknown, min: number, max: number, label: string): unknown[] {
  if (!Array.isArray(v) || v.length < min || v.length > max)
    throw Error(`${label} must contain ${min}–${max} items.`);
  return v;
}
/** Upgrade authored data only; storage preserves the original before saving. */
export function migrateDocument(input: unknown): unknown {
  const raw = record(input, "Project");
  if (raw.version !== 1 && raw.version !== 2) return input;
  const d = clone(raw);
  d.version = 3;
  d.variation = "free";
  d.layers = arr(d.layers, 1, LIMITS.layers, "Layers").map((rawLayer) => {
    const l = record(rawLayer, "Layer"),
      m = record(l.motion, "Motion"),
      s = record(l.surface, "Surface");
    let surface = s;
    if (raw.version === 1) {
      const { folds: _folds, depth: _depth, ...rest } = s;
      surface = {
        ...rest, kind: s.kind === "fold" ? "soft" : s.kind,
        minCell: 4, maxCell: 32, detail: 0.6, blackCutoff: 0.04,
        gap: Math.min(3.2, Number(s.gap) * Number(s.spacing)),
      };
    }
    return {
      ...l,
      motion: raw.version === 1 ? { ...m, flow: 0 } : m,
      points: arr(l.points, 1, LIMITS.points, "Mesh points").map((rawPoint) => {
        const p = record(rawPoint, "Point");
        return { ...p, radiusY: p.radius, rotation: 0, influence: 1 };
      }),
      surface: {
        ...surface,
        halftoneMode: s.kind === "halftone" ? "overlay" : "dots",
        dotSize: 0.84,
      },
    };
  });
  return d;
}
export function isLegacyDocument(input: unknown): boolean {
  return (
    !!input &&
    typeof input === "object" &&
    [1, 2].includes((input as { version: number }).version)
  );
}
export function validateDocument(input: unknown): GradientDocument {
  const d = record(migrateDocument(input), "Project");
  if (d.version !== 3)
    throw Error("Unsupported project version. Expected version 1, 2 or 3.");
  const ids = new Set<string>();
  const id = (v: unknown) => {
    const s = str(v, "ID");
    if (ids.has(s)) throw Error("Duplicate project object ID.");
    ids.add(s);
    return s;
  };
  return {
    version: 3,
    variation: choice(d.variation, ["free", "bounded"]),
    id: id(d.id),
    name: str(d.name, "Project name"),
    seed: num(d.seed, 0, 2147483647, "Seed"),
    aspect: num(d.aspect, 0.25, 4, "Aspect ratio"),
    duration: num(d.duration, 2, 60, "Duration"),
    background: d.background === null ? null : color(d.background),
    layers: arr(d.layers, 0, LIMITS.layers, "Layers").map((raw) => {
      const l = record(raw, "Layer"),
        m = record(l.motion, "Motion"),
        s = record(l.surface, "Surface"),
        i = record(l.interaction, "Interaction");
      let last = -1;
      return {
        id: id(l.id),
        name: str(l.name, "Layer name"),
        kind: choice(l.kind, ["linear", "radial", "mesh"]),
        visible: bool(l.visible),
        locked: bool(l.locked),
        opacity: num(l.opacity, 0, 1, "Opacity"),
        blend: choice(l.blend, ["normal", "multiply", "screen", "overlay"]),
        start: vec(l.start),
        end: vec(l.end),
        center: vec(l.center),
        radius: vec(l.radius, 0.01, 3),
        stops: arr(l.stops, 2, 8, "Color stops")
          .map((raw) => {
            const a = record(raw, "Stop");
            return {
              id: id(a.id),
              color: color(a.color),
              opacity: num(a.opacity, 0, 1, "Stop opacity"),
              position: num(a.position, 0, 1, "Stop position"),
            };
          })
          .sort((a, b) => a.position - b.position),
        points: arr(l.points, 1, 16, "Mesh points").map((raw) => {
          const a = record(raw, "Point");
          return {
            id: id(a.id),
            ...vec(a),
            color: color(a.color),
            opacity: num(a.opacity, 0, 1, "Point opacity"),
            radius: num(a.radius, 0.01, 2, "Horizontal spread"),
            radiusY: num(a.radiusY, 0.01, 2, "Vertical spread"),
            rotation: num(a.rotation, -180, 180, "Point rotation"),
            influence: num(a.influence, 0.1, 8, "Point influence"),
            falloff: num(a.falloff, 0.3, 6, "Point falloff"),
          };
        }),
        motion: {
          spin: num(m.spin, -1, 1, "Spin"),
          drift: num(m.drift, 0, 1, "Drift"),
          wave: num(m.wave, 0, 1, "Wave"),
          ripple: num(m.ripple, 0, 1, "Ripple"),
          stir: num(m.stir, 0, 1, "Stir"),
          flow: num(m.flow, 0, 1, "Flow"),
          scale: num(m.scale, 0.5, 10, "Scale"),
          direction: num(m.direction, -1, 1, "Direction"),
          phase: num(m.phase, 0, 1, "Phase"),
        },
        interaction: {
          radius: num(i.radius, 0.03, 1, "Brush radius"),
          strength: num(i.strength, 0, 2, "Brush strength"),
          decay: num(i.decay, 0.1, 3, "Decay"),
        },
        surface: {
          kind: choice(s.kind, surfaceKinds),
          ink: num(s.ink === undefined ? defaultInk : s.ink, 0.05, 1, "Ink amount"),
          lineAngle: num(s.lineAngle === undefined ? defaultLineAngle : s.lineAngle, -180, 180, "Line angle"),
          spacingResponse: num(s.spacingResponse === undefined ? defaultSpacingResponse : s.spacingResponse, 0, 1, "Spacing response"),
          halftoneMode: choice(s.halftoneMode, ["bands", "dots", "overlay"]),
          textureScale: num(s.textureScale === undefined ? textureDefaults.textureScale : s.textureScale, .25, 3, "Texture scale"),
          textureStrength: num(s.textureStrength === undefined ? textureDefaults.textureStrength : s.textureStrength, 0, 2, "Texture strength"),
          textureAngle: num(s.textureAngle === undefined ? textureDefaults.textureAngle : s.textureAngle, -180, 180, "Texture angle"),
          pixelSize: num(s.pixelSize === undefined ? textureDefaults.pixelSize : s.pixelSize, 2, 128, "Pixel size"),
          bandSpacing: num(s.bandSpacing === undefined ? textureDefaults.bandSpacing : s.bandSpacing, 2, 40, "Color band spacing"),
          dotSize: num(s.dotSize, 0.1, 0.98, "Dot diameter"),
          grain: num(s.grain, 0, 0.3, "Grain"),
          dither: num(s.dither, 0, 1, "Dither"),
          glow: num(s.glow, 0, 0.5, "Glow"),
          edge: num(s.edge, 0, 1, "Edge"),
          minCell: num(s.minCell, 2, 32, "Minimum cell size"),
          maxCell: num(s.maxCell, Number(s.minCell), 128, "Maximum cell size"),
          detail: num(s.detail, 0.01, 1, "Subdivision detail"),
          blackCutoff: num(s.blackCutoff, 0, 0.5, "Black cutoff"),
          spacing: num(s.spacing, 2, 40, "Spacing"),
          contrast: num(s.contrast, 0, 1, "Contrast"),
          retention: num(s.retention, 0, 1, "Color retention"),
          gap: num(s.gap, 0, Math.min(8, Number(s.minCell) * 0.8), "Gap"),
          numerals: bool(s.numerals),
        },
        gesture: arr(l.gesture, 0, LIMITS.samples, "Gesture samples").map(
          (raw) => {
            const a = record(raw, "Gesture sample"),
              t = num(a.t, 0, 1, "Gesture time");
            if (t < last) throw Error("Gesture samples must be chronological.");
            last = t;
            return {
              ...vec(a, 0, 1),
              t,
              pressure: num(a.pressure, 0, 1, "Pressure"),
              active: bool(a.active),
            };
          },
        ),
      };
    }),
  };
}
export function parseProject(text: string): GradientDocument {
  if (text.length > LIMITS.fileBytes)
    throw Error("Project is too large (maximum 2 MB).");
  return validateDocument(JSON.parse(text));
}
export function freshDocument(d: GradientDocument): GradientDocument {
  const n = clone(d);
  n.id = uid();
  n.layers.forEach((l) => {
    l.id = uid();
    l.points.forEach((p) => (p.id = uid()));
    l.stops.forEach((s) => (s.id = uid()));
  });
  return n;
}
export function duplicateLayer(l: Layer): Layer {
  const n = clone(l);
  n.id = uid();
  n.name = `${l.name} copy`.slice(0, 120);
  n.points.forEach((p) => (p.id = uid()));
  n.stops.forEach((s) => (s.id = uid()));
  return n;
}
export function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function vary(d: GradientDocument): GradientDocument {
  const n = clone(d);
  n.seed = (n.seed + 7919) % 2147483647;
  const r = random(n.seed);
  const previous = random(d.seed);
  const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));
  n.layers
    .filter((l) => !l.locked)
    .forEach((l) => {
      l.points.forEach((p) => {
        let scale: number;
        if (n.variation === "bounded") {
          // Subtract the previous seed's offset. Repeated clicks sample the
          // neighborhood of the authored arrangement without a random walk.
          const extentX = 0.04 * Math.min(1, p.radius / p.radiusY);
          const extentY = 0.04 * Math.min(1, p.radiusY / p.radius);
          const limitX = p.x < 0 || p.x > 1 ? [-2, 3] : [0, 1];
          const limitY = p.y < 0 || p.y > 1 ? [-2, 3] : [0, 1];
          p.x = clamp(p.x + (r() - previous()) * extentX, limitX[0], limitX[1]);
          p.y = clamp(p.y + (r() - previous()) * extentY, limitY[0], limitY[1]);
          scale = (0.96 + 0.08 * r()) / (0.96 + 0.08 * previous());
          // A small tilt displaces the tip of a long thin accent much farther
          // than it displaces an ordinary band. Scale its angle accordingly.
          const axisRatio = Math.min(p.radius, p.radiusY) / Math.max(p.radius, p.radiusY);
          const tilt = Math.min(4, 12 * axisRatio);
          p.rotation = clamp(p.rotation + (r() - previous()) * tilt, -180, 180);
          p.falloff = clamp(p.falloff + (r() - previous()) * 0.35, 0.3, 6);
        } else {
          p.x = r();
          p.y = r();
          scale = (0.25 + r() * 0.5) / Math.max(p.radius, p.radiusY);
        }
        scale = clamp(scale, 0.01 / Math.min(p.radius, p.radiusY), 2 / Math.max(p.radius, p.radiusY));
        p.radius = clamp(p.radius * scale, 0.01, 2);
        p.radiusY = clamp(p.radiusY * scale, 0.01, 2);
      });
      if (n.variation === "free") {
        l.start = { x: r(), y: r() };
        l.end = { x: r(), y: r() };
        l.center = { x: 0.2 + r() * 0.6, y: 0.2 + r() * 0.6 };
      }
      l.motion.phase = r();
      if (n.variation === "bounded") previous();
    });
  return n;
}
