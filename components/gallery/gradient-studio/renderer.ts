// Gallery lifecycle and input adapted from GradientBuilder c4f6677.
import { runtime } from "./runtime";
import type { ObjectShape } from "./objects";
import {
  clone,
  validateDocument,
  type GradientDocument,
  type GestureSample,
} from "./model";
import type { PointerSample } from "../../../public/assets/gallery/gradient-studio/runtime/types/core/motion";
export type { SampleHit } from "../../../public/assets/gallery/gradient-studio/runtime/types/core/color";
import type { SampleHit } from "../../../public/assets/gallery/gradient-studio/runtime/types/core/color";
export type GallerySettings = { document: GradientDocument; view: "2d" | ObjectShape; tool: "inspect" | "stir"; cameraRevision: number };
export async function createGalleryEngine(
  canvas: HTMLCanvasElement,
  settings: GallerySettings,
  onChange: (document: GradientDocument, previous: GradientDocument) => void,
  fail: (s: string) => void,
  onInspect: (hit: SampleHit | null) => void,
) {
  let current = { ...settings, document: validateDocument(settings.document) },
    time = 0,
    previous: GradientDocument | null = null,
    start = 0,
    path: GestureSample[] = [],
    samples: PointerSample[] = [],
    last: { x: number; y: number } | null = null;
  let click: { x: number; y: number; id: number } | null = null;
  let held = false;
  let crosshair = { x: .5, y: .5 };
  const { createRenderer } = await runtime();
  const renderer = createRenderer(canvas, current.document, { onError: fail });
  renderer.setSurfacePrint(true);
  renderer.setView(current.view);
  const viewport = canvas.parentElement!;
  const cover = window.parent !== window && new URLSearchParams(location.search).get('gallery-embed') === '1';
  viewport.style.overflow = 'hidden';
  const now = () => performance.now() / 1000;
  function resize() {
    const r = viewport.getBoundingClientRect();
    if (!r.width || !r.height) return;
    // Preserve authored proportions. The modal fills its preview with a
    // centered crop; the direct page fits the complete composition.
    const aspect = current.document.aspect;
    const width = current.view === "2d"
      ? (cover ? Math.max : Math.min)(r.width, r.height * aspect) : r.width;
    const height = current.view === "2d" ? width / aspect : r.height;
    Object.assign(canvas.style, {
      position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)",
      width: `${width}px`, height: `${height}px`,
    });
    const ratio = Math.min(devicePixelRatio, 1.5);
    renderer.resize(Math.round(width * ratio), Math.round(height * ratio));
    clampCrosshair();
    renderer.render(time);
  }
  function clampCrosshair() {
    const c = canvas.getBoundingClientRect(), v = viewport.getBoundingClientRect();
    if (!c.width || !c.height) return;
    crosshair.x = Math.min(Math.min(1, (v.right - c.left) / c.width), Math.max(Math.max(0, (v.left - c.left) / c.width), crosshair.x));
    crosshair.y = Math.min(Math.min(1, (v.bottom - c.top) / c.height), Math.max(Math.max(0, (v.top - c.top) / c.height), crosshair.y));
  }
  const ro = new ResizeObserver(resize);
  ro.observe(viewport);
  canvas.style.touchAction = "none";
  canvas.tabIndex = 0;
  canvas.setAttribute('aria-description', 'Click to inspect a color. Arrow keys move the sampler; Enter samples. Choose Stir to record a gesture.');
  function position(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    return {
      x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
      y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
    };
  }
  function down(e: PointerEvent) {
    if (e.button !== 0) return;
    click = { x: e.clientX, y: e.clientY, id: e.pointerId };
    if (current.view !== "2d" || current.tool !== "stir" || !current.document.layers.length) return;
    canvas.setPointerCapture(e.pointerId);
    previous = clone(current.document);
    start = now();
    last = position(e);
    path = [{ ...last, t: 0, pressure: e.pressure || 0.5, active: true }];
  }
  function move(e: PointerEvent) {
    if (!previous || !last) return;
    const p = position(e),
      t = Math.min(0.92, (now() - start) / current.document.duration);
    samples.push({
      ...p,
      dx: p.x - last.x,
      dy: p.y - last.y,
      pressure: e.pressure || 0.5,
      time: now(),
    });
    samples = samples.slice(-24);
    if (path.length < 3600)
      path.push({ ...p, t, pressure: e.pressure || 0.5, active: true });
    last = p;
  }
  function inspect(x: number, y: number) {
    crosshair = { x, y };
    const hit = current.view === '2d' ? renderer.sample(x, y) : renderer.sampleObject(x, y);
    held = true;
    onInspect(hit);
  }
  function up(e: PointerEvent) {
    if (click?.id === e.pointerId && Math.hypot(e.clientX - click.x, e.clientY - click.y) < 5
      && (current.tool === 'inspect' || current.view !== '2d')) {
      const p = position(e);
      inspect(p.x, p.y);
    }
    click = null;
    if (!previous) return;
    const before = previous;
    previous = null;
    last = null;
    if (path.length < 2) return;
    const doc = clone(current.document);
    doc.layers[0].gesture = path;
    current = { ...current, document: doc };
    renderer.update(doc);
    time = 0;
    samples = [];
    onChange(doc, before);
  }
  function cancel() {
    click = null;
    previous = null;
    last = null;
    path = [];
    samples = [];
  }
  function keydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault(); inspect(crosshair.x, crosshair.y);
    } else if (e.key.startsWith('Arrow')) {
      e.preventDefault();
      const step = e.shiftKey ? .05 : .01;
      crosshair.x = Math.min(1, Math.max(0, crosshair.x + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0)));
      crosshair.y = Math.min(1, Math.max(0, crosshair.y + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0)));
      clampCrosshair();
      inspect(crosshair.x, crosshair.y);
    }
  }
  canvas.addEventListener('keydown', keydown);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  resize();
  return {
    update(s: GallerySettings) {
      const next = validateDocument(s.document);
      const changedView = s.view !== current.view;
      const changedAspect = next.aspect !== current.document.aspect;
      if (changedView || s.tool !== current.tool || next.layers[0]?.id !== current.document.layers[0]?.id) cancel();
      if (s.cameraRevision !== current.cameraRevision) renderer.resetCamera();
      current = { ...s, document: next };
      renderer.update(next);
      if (changedView) renderer.setView(s.view);
      if (changedView || changedAspect) resize();
    },
    getFrame: () => ({ time, camera: renderer.getCamera() }),
    render(delta: number, running: boolean) {
      if (!running) held = false;
      if (running && !held) time += delta;
      samples = samples.filter((s) => now() - s.time < 3);
      const layerId = current.view === "2d" ? current.document.layers[0]?.id : undefined;
      renderer.render(time, layerId ? { layerId, samples, time: now() } : undefined);
    },
    dispose() {
      ro.disconnect();
      canvas.removeEventListener('keydown', keydown);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      renderer.dispose();
    },
  };
}
