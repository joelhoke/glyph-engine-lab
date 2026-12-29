"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import PlaygroundShell from "../playground/PlaygroundShell";
import {
  ActionButton,
  PaletteControl,
  PlaybackControls,
  RangeControl,
  SelectControl,
  UndoButton,
} from "../playground/Controls";
import { Preview } from "../playground/Preview";
import { withStudioState } from "../playground/studioHandoff";
import { usePlayground, type EngineFactory } from "../playground/usePlayground";
import { useUndoHistory } from "../playground/useUndoHistory";
import { useLightTheme } from "../playground/useLightTheme";
import { CANVAS_THEMES } from "../../../engine/theme";
import { clone, isLineSurface, spacingKey, surfaceKinds, surfaceLabels, type GradientDocument, type SurfaceKind } from "./model";
import { fromPreset, presets, applyPalette } from "./presets";
import styles from "../playground/playground.module.css";
import localStyles from "./gradient.module.css";
import { runtime } from "./runtime";
import { createGalleryEngine, type GallerySettings, type SampleHit } from "./renderer";
import { OBJECT_OPTIONS, type ObjectShape } from "./objects";
import { ColorInspector } from "./ColorInspector";

const presetIcons = {
  afterglow: 'glow', undertow: 'flow', orbit: 'orbit', 'soft-signal': 'noise', 'chromatic-code': 'elements',
  'organic-lines': 'flow', halftone: 'underwater', 'paper-halftone': 'radial', smoke: 'wash',
  'ribbed-glass': 'bands', silk: 'nodes', pixels: 'block',
} as const;
const galleryPresets = presets.filter(p => p.id in presetIcons);
const modalPresets = galleryPresets.filter(p => !['soft-signal', 'halftone', 'orbit'].includes(p.id));
const textureControls: Partial<Record<SurfaceKind, readonly [string, string, string?]>> = {
  smoke: ['Cloud scale', 'Turbulence'],
  silk: ['Fold scale', 'Sheen', 'Fold angle (°)'],
  'ribbed-glass': ['Rib scale', 'Refraction', 'Rib angle (°)'],
};

export default function GradientPlayground() {
  const [revision, setRevision] = useState(0);
  // The source renderer releases its WebGL context on disposal. Reset must
  // replace the canvas too, so the next renderer gets a fresh context.
  return <GradientWorkspace key={revision} onReset={() => setRevision(value => value + 1)} />;
}

function GradientWorkspace({ onReset }: { onReset(): void }) {
  const [doc, setDoc] = useState(() => fromPreset("afterglow")),
    [preset, setPreset] = useState("afterglow"),
    [mode, setMode] = useState("2d"),
    [tool, setTool] = useState<'inspect' | 'stir'>('inspect'),
    [hit, setHit] = useState<SampleHit | null>(null),
    [inspected, setInspected] = useState(false),
    [object, setObject] = useState<ObjectShape>("sphere"),
    [cameraRevision, setCameraRevision] = useState(0),
    [handoff, setHandoff] = useState<{ document: GradientDocument; href: string }>(),
    [message, setMessage] = useState("");
  const light = useLightTheme(),
    history = useUndoHistory();
  const inspect = useRef<(value: SampleHit | null) => void>(() => {});
  const themedDocument = useMemo(() => {
    const d = clone(doc);
    if (["afterglow", "undertow", "orbit"].includes(preset)) {
      d.background = CANVAS_THEMES[light ? "light" : "dark"].canvas;
    }
    return d;
  }, [doc, light, preset]);
  const rendered = useMemo<GallerySettings>(() => ({
    document: themedDocument, view: mode === "2d" ? "2d" : object, tool, cameraRevision,
  }), [themedDocument, mode, object, tool, cameraRevision]);
  const create = useCallback<EngineFactory<GallerySettings>>(
    async (canvas, s, fail) =>
      createGalleryEngine(
        canvas,
        s,
        (next, previous) => {
          history.record(() => setDoc(previous));
          setDoc(next);
        },
        fail,
        value => inspect.current(value),
      ),
    [history.record],
  );
  const play = usePlayground(rendered, create);
  const href = handoff?.document === rendered.document ? handoff.href : undefined;
  inspect.current = value => { setHit(value); setInspected(true); play.pause(); };
  useEffect(() => { setHit(null); setInspected(false); }, [doc, mode, object, tool]);
  useEffect(() => {
    let canceled = false;
    const timer = setTimeout(() => {
      runtime()
        .then((r) => r.createHandoff(rendered.document))
        .then((id) => {
          if (!canceled) {
            setHandoff({ document: rendered.document, href: `/assets/gallery/gradient-studio/?handoff=${id}` });
            setMessage("");
          }
        })
        .catch(() => {
          if (!canceled)
            setMessage(
              "Storage is unavailable. Your preview still works; the full-studio transfer could not be prepared.",
            );
        });
    }, 250);
    return () => {
      canceled = true;
      clearTimeout(timer);
    };
  }, [rendered.document]);
  function update(fn: (d: GradientDocument) => void, group?: string) {
    const before = clone(doc);
    history.record(() => setDoc(before), group);
    const next = clone(doc);
    fn(next);
    setDoc(next);
  }
  const l = doc.layers[0];
  const lineSurface = l && isLineSurface(l.surface.kind);
  const inkSurface = lineSurface || l?.surface.kind === "dither";
  const texture = l && textureControls[l.surface.kind];
  const pixelSurface = l?.surface.kind === "pixels" || l?.surface.kind === "dither";
  const controls = (embedded: boolean) => (
    <>
      <div className={styles.settings}>
        <SelectControl
          label="Starting point"
          buttons
          icon={presetIcons}
          value={preset}
          onChange={(v) => {
            history.record(() => {
              setDoc(doc);
              setPreset(preset);
            });
            setPreset(v);
            setDoc(fromPreset(v));
          }}
        >
          {(embedded ? modalPresets : galleryPresets).map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </SelectControl>
      </div>
      <div className={styles.settings}>
        <SelectControl label="Preview view" value={mode} onChange={setMode} icon={{ '2d': 'rectangle', '3d': 'cube' }}>
          <option value="2d">2D</option><option value="3d">3D</option>
        </SelectControl>
        {mode === "3d" && <>
          <SelectControl label="Preview object" value={object} onChange={v => setObject(v as ObjectShape)}>
            {OBJECT_OPTIONS.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
          </SelectControl>
          <ActionButton className={localStyles.objectReset} icon="orbit" onClick={() => setCameraRevision(v => v + 1)}>Reset object view</ActionButton>
        </>}
      </div>
      {mode === '2d' && <SelectControl label="Canvas tool" value={tool} onChange={v => setTool(v as 'inspect' | 'stir')}
        icon={{ inspect: 'inspect', stir: 'flow' }}>
        <option value="inspect">Inspect</option><option value="stir">Stir</option>
      </SelectControl>}
      {hit && <ColorInspector key={`${hit.color.hex}/${hit.position.x}/${hit.position.y}`} hit={hit} />}
      {inspected && !hit && <p role="status" className={styles.hint}>No color here. Select a filled area.</p>}
      {l && (
        <>
          <SelectControl label="Surface" value={l.surface.kind} buttons icon={{ soft: 'glow', halftone: 'noise', tiles: 'elements',
            smoke: 'wash', silk: 'nodes', 'ribbed-glass': 'bands', pixels: 'block',
            dither: 'noise', 'organic-lines': 'flow', 'straight-lines': 'line', hatching: 'bands' }}
            onChange={value => update(d => { d.layers[0].surface.kind = value as SurfaceKind; })}>
            {surfaceKinds.map(kind => <option key={kind} value={kind}>{surfaceLabels[kind]}</option>)}
          </SelectControl>
          {texture && <div className={styles.settings}>
            <RangeControl label={texture[0]} value={l.surface.textureScale} min={0.25} max={3} step={0.05}
              onChange={v => update(d => { d.layers[0].surface.textureScale = v; }, "textureScale")} />
            <RangeControl label={texture[1]} value={l.surface.textureStrength} max={2}
              onChange={v => update(d => { d.layers[0].surface.textureStrength = v; }, "textureStrength")} />
            {texture[2] && <RangeControl label={texture[2]} value={l.surface.textureAngle} min={-180} max={180} step={1}
              onChange={v => update(d => { d.layers[0].surface.textureAngle = v; }, "textureAngle")} />}
          </div>}
          {l.surface.kind === "halftone" && <SelectControl label="Halftone style" value={l.surface.halftoneMode}
            icon={{ bands: 'bands', dots: 'underwater', overlay: 'shapes' }}
            onChange={value => update(d => { d.layers[0].surface.halftoneMode = value as typeof l.surface.halftoneMode; })}>
            <option value="bands">Color bands</option><option value="dots">Separate dots</option><option value="overlay">Overlay</option>
          </SelectControl>}
          {(lineSurface || pixelSurface || l.surface.kind === "halftone") && <div className={styles.settings}>
            <RangeControl label={pixelSurface ? "Pixel size" : "Spacing"} value={l.surface[spacingKey(l.surface)]}
              min={2} max={l.surface.kind === "pixels" ? 128 : 40} step={1}
              onChange={v => update(d => { d.layers[0].surface[spacingKey(l.surface)] = v; }, spacingKey(l.surface))} />
            {l.surface.kind === "organic-lines" && <RangeControl label="Spacing response" value={l.surface.spacingResponse}
              onChange={v => update(d => { d.layers[0].surface.spacingResponse = v; }, "spacingResponse")} />}
            {inkSurface && <RangeControl label="Ink amount" value={l.surface.ink} min={0.05}
              onChange={v => update(d => { d.layers[0].surface.ink = v; }, "ink")} />}
            {lineSurface && <RangeControl label="Line angle (°)" value={l.surface.lineAngle} min={-180} max={180} step={1}
              onChange={v => update(d => { d.layers[0].surface.lineAngle = v; }, "lineAngle")} />}
          </div>}
          <PaletteControl
            columns={4}
            colors={
              l.kind === "mesh"
                ? l.points.map((p) => p.color)
                : l.stops.map((s) => s.color)
            }
            onChange={(colors) => {
              update((d) => applyPalette(d.layers[0], colors), "palette");
            }}
          />
          <div className={styles.settings}>
            <RangeControl
              label="Stir"
              value={l.motion.stir}
              onChange={(v) => update((d) => (d.layers[0].motion.stir = v), "stir")}
            />
            <RangeControl
              label="Spin"
              min={-1}
              value={l.motion.spin}
              onChange={(v) => update((d) => (d.layers[0].motion.spin = v), "spin")}
            />
          </div>
        </>
      )}
      <UndoButton canUndo={history.canUndo} onUndo={history.undo} />
      <PlaybackControls
        running={play.running}
        disabled={!play.ready || !!play.error}
        onToggle={() => { setHit(null); setInspected(false); play.toggle(); }}
        onReset={onReset}
      />
      {message && <p role="status">{message}</p>}
      {!href && !message && <p role="status">Preparing full studio…</p>}
    </>
  );
  return (
    <PlaygroundShell
      title="Gradient Studio"
      description="Drag a current through color. Shape a field, find a rhythm, and make it your own."
      controls={controls}
      onMenuOpenChange={play.setMenuOpen}
    >
      <Preview
        canvas={play.canvas}
        viewport={play.ref}
        ready={play.ready}
        error={play.error}
        label="Interactive gradient"
        hint={mode === "2d" ? tool === 'inspect' ? "Click a color to inspect. Use arrow keys and Enter to sample by keyboard." : "Drag to stir. Your gesture repeats with the gradient." : "Drag to orbit. Click to inspect. Scroll or pinch to zoom."}
        studioHref={href && (() => withStudioState(href, { mode, object, tool, playing: play.running, ...play.getFrame() }))}
        studioPending={!href && !message}
      />
    </PlaygroundShell>
  );
}
