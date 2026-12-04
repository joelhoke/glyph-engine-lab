import { bounds, type NeonDocument, type Point } from './model';
import type { PlaygroundEngine } from '../playground/usePlayground';

export type RenderSettings = {
  document: NeonDocument; tool: 'orbit'; selected: string; color: string; diameter: number;
  selectObjects: boolean;
  powered: boolean; ignitionRevision: number; animateIgnition: boolean;
};
export type NeonEngine = PlaygroundEngine<RenderSettings> & {
  pick(x: number, y: number): { id: string; depth: number } | null;
  project(x: number, y: number, depth?: number): Point;
  screenPoint(x: number, y: number, depth?: number): Point;
  getCamera(): NeonDocument['camera'];
  setOrbit(enabled: boolean): void;
  powerOn(animate: boolean): void;
  powerOff(): void;
};

/** Capture tube gestures before OrbitControls sees them; empty wall gestures pass through. */
export function attachPreviewInteraction(
  engine: NeonEngine, canvas: HTMLCanvasElement, initial: RenderSettings,
  select: (id: string) => void,
  change: (doc: NeonDocument) => void,
  commit: (previous: NeonDocument) => void,
  outlineClass: string,
): PlaygroundEngine<RenderSettings> {
  let current = initial;
  let drag: { pointer: number; id: string; depth: number; start: Point; previous: NeonDocument; moved: boolean } | null = null;
  let cameraGesture = false;
  let cameraTimer: ReturnType<typeof setTimeout> | undefined;
  let flickering = false;
  let ignitionElapsed = 0;
  function power(settings: RenderSettings) {
    ignitionElapsed = 0;
    flickering = settings.powered && settings.animateIgnition && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (settings.powered) engine.powerOn(flickering); else engine.powerOff();
  }
  power(initial);
  const outline = document.createElement('div');
  outline.className = outlineClass;
  outline.setAttribute('aria-hidden', 'true');
  canvas.parentElement?.append(outline);
  function selectionFrame() {
    const node = current.document.nodes.find(n => n.id === current.selected && n.visible);
    if (!node || !current.selectObjects) { outline.style.display = 'none'; return; }
    const box = bounds(node);
    const points = [[box.x, box.y], [box.x + box.width, box.y], [box.x, box.y + box.height], [box.x + box.width, box.y + box.height]]
      .map(([x, y]) => engine.screenPoint(x, y, node.style.depth));
    const xs = points.map(p => p.x), ys = points.map(p => p.y);
    outline.style.display = 'block';
    outline.style.left = `${Math.min(...xs) - 7}px`; outline.style.top = `${Math.min(...ys) - 7}px`;
    outline.style.width = `${Math.max(...xs) - Math.min(...xs) + 14}px`;
    outline.style.height = `${Math.max(...ys) - Math.min(...ys) + 14}px`;
  }
  function down(event: PointerEvent) {
    if (event.button !== 0 || drag) return;
    const hit = current.selectObjects ? engine.pick(event.clientX, event.clientY) : null;
    if (!hit) {
      if (current.selectObjects) select('');
      cameraGesture = true;
      engine.setOrbit(true);
      return;
    }
    event.preventDefault(); event.stopImmediatePropagation();
    engine.setOrbit(false);
    canvas.focus({ preventScroll: true }); canvas.setPointerCapture(event.pointerId);
    drag = { pointer: event.pointerId, ...hit, start: engine.project(event.clientX, event.clientY, hit.depth), previous: current.document, moved: false };
    select(hit.id);
  }
  function move(event: PointerEvent) {
    if (!drag || drag.pointer !== event.pointerId) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const p = engine.project(event.clientX, event.clientY, drag.depth);
    const dx = p.x - drag.start.x, dy = p.y - drag.start.y;
    if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
    if (Math.hypot(dx, dy) > .1) drag.moved = true;
    const next = { ...drag.previous, nodes: drag.previous.nodes.map(n => n.id === drag!.id
      ? { ...n, transform: { ...n.transform, x: n.transform.x + dx, y: n.transform.y + dy } } : n) };
    current = { ...current, document: next };
    engine.update(current); engine.setOrbit(false); engine.render(0, flickering);
    change(next);
  }
  function saveCamera() {
    const camera = engine.getCamera();
    if (JSON.stringify(camera) !== JSON.stringify(current.document.camera)) change({ ...current.document, camera });
  }
  let resizeFrame = 0;
  const resizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(saveCamera);
  });
  resizeObserver.observe(canvas);
  function up(event: PointerEvent) {
    if (!drag) {
      if (cameraGesture) {
        cameraGesture = false;
        clearTimeout(cameraTimer);
        cameraTimer = setTimeout(saveCamera, 180);
      }
      return;
    }
    if (drag.pointer !== event.pointerId) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const finished = drag; drag = null;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    engine.setOrbit(true);
    if (finished.moved) commit(finished.previous);
  }
  function cancel() {
    if (!drag) return;
    const previous = drag.previous; drag = null;
    current = { ...current, document: previous };
    engine.update(current); engine.setOrbit(true); engine.render(0, flickering); change(previous);
  }
  function key(event: KeyboardEvent) {
    if (event.key === 'Escape' && drag) { event.preventDefault(); cancel(); }
  }
  canvas.addEventListener('pointerdown', down, true);
  canvas.addEventListener('pointermove', move, true);
  canvas.addEventListener('pointerup', up, true);
  canvas.addEventListener('pointercancel', cancel, true);
  canvas.addEventListener('lostpointercapture', cancel, true);
  canvas.addEventListener('keydown', key);
  return {
    update(settings) {
      if (settings.powered !== current.powered || settings.ignitionRevision !== current.ignitionRevision) power(settings);
      current = settings; engine.update(settings); if (drag) engine.setOrbit(false); selectionFrame();
    },
    render(delta, running) {
      // The shared hook draws edits with (0, false). Preserve startup through
      // those redraws, but settle it when playback is actually paused.
      if (flickering && delta > 0) {
        if (!running) { engine.powerOn(false); flickering = false; }
        else { ignitionElapsed += delta; if (ignitionElapsed >= 1.05) flickering = false; }
      }
      engine.render(delta, running || (flickering && delta === 0)); selectionFrame();
    },
    dispose() {
      clearTimeout(cameraTimer);
      cancelAnimationFrame(resizeFrame); resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', down, true); canvas.removeEventListener('pointermove', move, true);
      canvas.removeEventListener('pointerup', up, true); canvas.removeEventListener('pointercancel', cancel, true);
      canvas.removeEventListener('lostpointercapture', cancel, true); canvas.removeEventListener('keydown', key);
      outline.remove(); engine.dispose();
    },
  };
}
