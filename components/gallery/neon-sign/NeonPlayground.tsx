'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import PlaygroundShell from '../playground/PlaygroundShell';
import { ActionButton, PaletteControl, PlaybackControls, RangeControl, SelectControl, StudioLinks, UndoButton } from '../playground/Controls';
import { PlaygroundIcon, type PlaygroundIconName } from '../playground/PlaygroundIcon';
import { withStudioState } from '../playground/studioHandoff';
import { usePlayground, type EngineFactory } from '../playground/usePlayground';
import { useUndoHistory } from '../playground/useUndoHistory';
import { useLightTheme } from '../playground/useLightTheme';
import Editor, { type Tool } from './Editor';
import defaultScene from './defaultScene';
import { attachPreviewInteraction, type NeonEngine, type RenderSettings } from './previewInteraction';
import { startingDocument, textNode, type NeonDocument, type NeonNode } from './model';
import shared from '../playground/playground.module.css';
import styles from './neon-sign.module.css';

type Runtime = {
  createGalleryEngine: (canvas: HTMLCanvasElement, settings: RenderSettings, onChange: () => void, fail: (message: string) => void) => Promise<NeonEngine>;
  loadFonts: (base: string) => Promise<void>;
  normalizeDocument: (doc: NeonDocument) => NeonDocument;
  textInputSize: (node: NeonNode) => { width: number; height: number };
  handoff: (doc: NeonDocument, id?: string) => Promise<string>;
};
let runtimePromise: Promise<Runtime> | undefined;
function runtime(): Promise<Runtime> {
  const url = '/assets/gallery/neon-sign-studio/neon-engine.js?v=4328508b673e';
  return (runtimePromise ??= import(/* webpackIgnore: true */ url));
}
const tools: { id: Tool; label: string; icon: PlaygroundIconName; key: string }[] = [
  { id: 'select', label: 'Select', icon: 'select', key: 'V' },
  { id: 'draw', label: 'Draw', icon: 'draw', key: 'D' },
  { id: 'pen', label: 'Pen', icon: 'pen', key: 'P' },
  { id: 'nodes', label: 'Edit points', icon: 'nodes', key: 'A' },
  { id: 'line', label: 'Line', icon: 'line', key: 'L' },
  { id: 'rectangle', label: 'Rectangle', icon: 'rectangle', key: 'R' },
  { id: 'ellipse', label: 'Ellipse', icon: 'ellipse', key: 'O' },
  { id: 'pan', label: 'Pan', icon: 'grab', key: 'H' },
];

export default function NeonPlayground() {
  const light = useLightTheme();
  const { record, undo, canUndo, clear } = useUndoHistory();
  // Keep server/client object IDs identical during hydration, then instantiate
  // this visitor's document on mount before they begin editing.
  const [doc, setDoc] = useState<NeonDocument>(() => structuredClone(defaultScene));
  const docRef = useRef(doc);
  const [selected, setSelected] = useState<string[]>([]);
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const textSession = useRef<{ documentId: string; node: NeonNode } | null>(null);
  const [tool, setTool] = useState<Tool>('select');
  const [view, setView] = useState('split');
  const [editorRevision, setEditorRevision] = useState(0);
  const [color, setColor] = useState('#ff365c');
  const [diameter, setDiameter] = useState(6);
  const [powered, setPowered] = useState(true);
  const [ignitionRevision, setIgnitionRevision] = useState(0);
  const [animateIgnition, setAnimateIgnition] = useState(true);
  const [customBackground, setCustomBackground] = useState<string | null>(null);
  const [studioHref, setStudioHref] = useState('');
  const [message, setMessage] = useState('');
  const runtimeRef = useRef<Runtime | null>(null);
  const handoffId = useRef<string | undefined>(undefined);
  const preparedDocument = useRef<NeonDocument | null>(null);
  const gesture = useRef<NeonDocument | null>(null);
  const background = customBackground ?? (light ? '#6b626b' : '#19151f');
  const artwork = useMemo(() => ({ ...doc, scene: { ...doc.scene, background } }), [doc, background]);
  const rendered = useMemo<RenderSettings>(() => ({
    document: artwork,
    tool: 'orbit', selected: selected.at(-1) ?? '', color, diameter, selectObjects: tool === 'select' || tool === 'nodes',
    powered, ignitionRevision, animateIgnition,
  }), [artwork, color, diameter, selected, tool, powered, ignitionRevision, animateIgnition]);
  const change = useCallback((next: NeonDocument) => {
    const normalized = runtimeRef.current?.normalizeDocument(next) ?? next;
    docRef.current = normalized;
    setDoc(normalized);
  }, []);
  const remember = useCallback((previous: NeonDocument, group?: string) => {
    record(() => change(previous), group);
  }, [change, record]);
  useEffect(() => { change(startingDocument()); }, [change]);
  const edit = (update: (current: NeonDocument) => NeonDocument, group?: string) => {
    remember(docRef.current, group);
    change(update(docRef.current));
  };
  const create = useCallback<EngineFactory<RenderSettings>>(async (canvas, settings, fail) => {
    const r = await runtime();
    const engine = await r.createGalleryEngine(canvas, settings, () => {}, fail);
    return attachPreviewInteraction(engine, canvas, settings, id => setSelected(id ? [id] : []), change, remember, styles.selectionOutline);
  }, [change, remember]);
  const play = usePlayground(rendered, create);
  useEffect(() => {
    let canceled = false;
    runtime().then(async r => {
      await r.loadFonts('/assets/gallery/neon-sign-studio/fonts/');
      if (canceled) return;
      runtimeRef.current = r;
      change(docRef.current);
    }).catch(() => { if (!canceled) setMessage('The fonts could not load. Reset to try again.'); });
    return () => { canceled = true; };
  }, [change]);
  useEffect(() => {
    let canceled = false;
    setStudioHref('');
    const timer = setTimeout(() => {
      runtime().then(async r => {
        await r.loadFonts('/assets/gallery/neon-sign-studio/fonts/');
        return r.handoff(rendered.document, handoffId.current);
      }).then(id => {
        if (canceled) return;
        handoffId.current = id;
        preparedDocument.current = rendered.document;
        setStudioHref(`/assets/gallery/neon-sign-studio/?handoff=${id}`);
        setMessage('');
      }).catch(() => { if (!canceled) setMessage('Could not prepare the studio transfer. Browser storage may be unavailable.'); });
    }, 250);
    return () => { canceled = true; clearTimeout(timer); };
  }, [rendered.document]);
  const chosen = doc.nodes.filter(n => selected.includes(n.id));
  const readyStudioHref = studioHref && preparedDocument.current === rendered.document
    ? withStudioState(studioHref, { selected, tool, view, color, diameter, powered, playing: play.running }) : '';
  const active = chosen.at(-1);
  const editableText = active?.kind === 'text' ? active : doc.nodes.find(n => n.kind === 'text');
  const stylingSelection = tool === 'select' || tool === 'nodes';
  function chooseTool(next: Tool) {
    finishTextEditing();
    setTool(next);
    setView(current => current === 'preview' && next !== 'select' && next !== 'pan' ? 'design' : current);
  }
  function addNode(node: NeonNode) {
    node.style = { ...node.style, color, diameter };
    edit(current => ({ ...current, nodes: [...current.nodes, node] }));
    setSelected([node.id]);
  }
  function addText() {
    finishTextEditing();
    const node = textNode('NEON');
    addNode(node);
    setView(current => current === 'preview' ? 'split' : current);
    startTextEditing(node.id);
  }
  function startTextEditing(id: string) {
    const node = docRef.current.nodes.find(n => n.id === id);
    if (!node?.text || node.kind !== 'text' || node.locked || !node.visible) return;
    finishTextEditing();
    textSession.current = { documentId: docRef.current.id, node: structuredClone(node) };
    setEditingTextId(id); setSelected([id]); setTool('select');
  }
  function changeCanvasText(value: string) {
    const session = textSession.current;
    if (!session || session.documentId !== docRef.current.id) return;
    const next = value.slice(0, 300);
    change({ ...docRef.current, nodes: docRef.current.nodes.map(n => n.id === session.node.id
      ? { ...n, name: next.split('\n')[0] || 'Text', text: { ...n.text!, value: next } } : n) });
  }
  function finishTextEditing(cancel = false) {
    const session = textSession.current;
    textSession.current = null;
    setEditingTextId(null);
    if (!session || session.documentId !== docRef.current.id) return;
    const node = docRef.current.nodes.find(n => n.id === session.node.id);
    if (!node || JSON.stringify(node) === JSON.stringify(session.node)) return;
    const restored = { ...docRef.current, nodes: docRef.current.nodes.map(n => n.id === session.node.id ? session.node : n) };
    if (cancel) change(restored); else remember(restored);
  }
  function updateText(value: string) {
    edit(current => ({ ...current, nodes: editableText
      ? current.nodes.map(n => n.id === editableText.id ? { ...n, name: value || 'Text', text: { ...n.text!, value } } : n)
      : [...current.nodes, textNode(value)],
    }), 'text');
  }
  function updateTube(key: 'color' | 'diameter', value: string | number) {
    if (stylingSelection && chosen.length) {
      edit(current => ({ ...current, nodes: current.nodes.map(n => selected.includes(n.id) ? { ...n, style: { ...n.style, [key]: value } } : n) }), `${selected.join()}/${key}`);
    } else if (key === 'color') {
      record(() => setColor(color), 'brush/color'); setColor(String(value));
    } else {
      record(() => setDiameter(diameter), 'brush/diameter'); setDiameter(Number(value));
    }
  }
  function removeSelected() {
    if (!chosen.length) return;
    edit(current => ({ ...current, nodes: current.nodes.filter(n => !selected.includes(n.id)) }));
    setSelected([]);
  }
  function reset() {
    textSession.current = null; setEditingTextId(null);
    clear(); change(startingDocument()); setSelected([]); setTool('select');
    setColor('#ff365c'); setDiameter(6); setCustomBackground(null);
    setEditorRevision(n => n + 1); gesture.current = null; play.reset();
    setPowered(true); setAnimateIgnition(true);
  }
  function relight() { setPowered(true); setAnimateIgnition(play.running); setIgnitionRevision(n => n + 1); }
  const toolButton = (item: typeof tools[number]) => <button key={item.id} type="button" aria-pressed={tool === item.id}
    aria-keyshortcuts={item.key} title={`${item.label} (${item.key})`} onClick={() => chooseTool(item.id)}>
    <PlaygroundIcon name={item.icon} /><span>{item.label}</span>
  </button>;
  return <PlaygroundShell title="Neon Sign" description="Draw, shape, and edit your own neon sign. See every change come to light."
    onMenuOpenChange={play.setMenuOpen} controls={<>
      <div className={styles.createTools} role="group" aria-label="Create">
        <span>Create</span>
        <div className={styles.toolGrid}>{tools.slice(0, 4).map(toolButton)}</div>
        <ActionButton icon="text" onClick={addText}>Add text</ActionButton>
        <div className={styles.toolGrid}>{tools.slice(4).map(toolButton)}</div>
      </div>
      <UndoButton onUndo={undo} canUndo={canUndo} />
      <PaletteControl label={stylingSelection ? 'Tube color' : 'Drawing color'} colors={[stylingSelection && active ? active.style.color : color]} onChange={colors => updateTube('color', colors[0])} />
      <div className={`${shared.settings} ${styles.fields}`}>
        <RangeControl label="Tube thickness" value={stylingSelection && active ? active.style.diameter : diameter} min={2} max={20} step={1} onChange={value => updateTube('diameter', value)} />
        <SelectControl label="Selected tube" value={active?.id ?? ''} onChange={id => { setSelected([id]); chooseTool('select'); }}>
          <option value="">Choose a tube</option>{doc.nodes.map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
        </SelectControl>
        <label>Your text<textarea aria-label="Your text" rows={2} maxLength={300} value={editableText?.text?.value ?? ''} onChange={e => updateText(e.target.value)} /></label>
      </div>
      {chosen.length > 0 && <ActionButton icon="remove" onClick={removeSelected}>Remove selected tube</ActionButton>}
      {tool === 'nodes' && chosen.some(n => n.kind === 'text') && <>
        <p className={shared.hint}>Convert text to paths to edit its points. Undo restores editable text.</p>
        <ActionButton icon="nodes" onClick={() => edit(current => ({ ...current, nodes: current.nodes.map(n => selected.includes(n.id) && n.kind === 'text' ? { ...n, kind: 'path', text: undefined } : n) }))}>Convert text to paths</ActionButton>
      </>}
      <div className={shared.actions}>
        <ActionButton icon="power" aria-label={powered ? 'Turn light off' : 'Turn light on'} aria-pressed={powered} disabled={!play.ready || !!play.error}
          onClick={() => { if (powered) setPowered(false); else relight(); }}>{powered ? 'Light on' : 'Light off'}</ActionButton>
        <ActionButton icon="glow" onClick={relight} disabled={!play.ready || !!play.error}>Relight</ActionButton>
      </div>
      <PlaybackControls running={play.running} onToggle={play.toggle} onReset={reset} disabled={!play.ready || !!play.error} />
      <details className={shared.details}><summary>Fine-tune the glow</summary><fieldset className={shared.settings}>
        <RangeControl label="Glow" value={doc.scene.glow} max={2.5} onChange={glow => edit(current => ({ ...current, scene: { ...current.scene, glow } }), 'glow')} />
        <SelectControl label="Starting point" value="" onChange={value => {
          const next = startingDocument(); if (value === 'blank') next.nodes = [];
          edit(() => next); setSelected([]); setEditorRevision(n => n + 1); relight();
        }}><option value="" disabled>Choose a preset</option><option value="open">After hours</option><option value="blank">Blank canvas</option></SelectControl>
        <PaletteControl label="Background" colors={[background]} onChange={colors => { record(() => setCustomBackground(customBackground), 'background'); setCustomBackground(colors[0]); }} />
        {customBackground && <ActionButton icon="theme" onClick={() => { record(() => setCustomBackground(customBackground)); setCustomBackground(null); }}>Use theme background</ActionButton>}
      </fieldset></details>
      {message && <p role="status" className={shared.hint}>{message}</p>}
    </>}>
    <div className={styles.viewControls}><SelectControl label="Workspace view" value={view} onChange={setView}>
      <option value="split">Split view</option><option value="design">Design</option><option value="preview">Neon preview</option>
    </SelectControl></div>
    <div className={styles.workbench} data-view={view} onKeyDown={e => {
      if (e.defaultPrevented || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); return; }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const next = tools.find(t => t.key.toLowerCase() === e.key.toLowerCase());
      if (next) { e.preventDefault(); chooseTool(next.id); }
      if (e.key.toLowerCase() === 't') { e.preventDefault(); addText(); }
      if ((e.key === 'Delete' || e.key === 'Backspace') && tool !== 'nodes') { e.preventDefault(); removeSelected(); }
    }}>
      <Editor key={editorRevision} doc={doc} selected={selected} tool={tool} color={color} onSelect={setSelected}
        editingTextId={editingTextId} onEditText={startTextEditing} onTextChange={changeCanvasText} onTextFinish={finishTextEditing}
        textInputSize={node => runtimeRef.current?.textInputSize(node) ?? {
          width: Math.max(2, ...node.text!.value.split('\n').map(line => line.length)) * node.text!.size,
          height: Math.max(1, node.text!.value.split('\n').length) * node.text!.size * 1.25 + node.text!.size * .1,
        }}
        onChange={change} onBegin={() => { gesture.current = docRef.current; }}
        onCommit={() => { const old = gesture.current; gesture.current = null; if (old && JSON.stringify(old) !== JSON.stringify(docRef.current)) remember(old); }}
        onAdd={addNode} expanded={view === 'design'} onExpand={() => setView(view === 'design' ? 'split' : 'design')} />
      <div className={styles.neonPane}>
        <div className={styles.paneHeading}><span>Live neon</span><span>3D</span></div>
        <div ref={play.ref} className={styles.neonViewport} data-render-state={play.error ? 'unavailable' : play.ready ? 'ready' : 'loading'}>
          <canvas ref={play.canvas} aria-label="Interactive neon sign" tabIndex={0} />
        </div>
        <p className={styles.paneHint}>{stylingSelection ? 'Drag a tube to move it. Drag the wall to orbit.' : 'Drag the wall to orbit. Choose Select to move a tube.'} Scroll to zoom.</p>
      </div>
    </div>
    <div className={shared.previewFooter}>
      <p className={shared.hint}>Create on the design canvas. Your neon updates as you edit.</p>
      <StudioLinks href={readyStudioHref} repo="joelhoke/neon-sign-studio" />
    </div>
    {play.error && <p role="status" className={shared.status}>{play.error} The design canvas is still available.</p>}
  </PlaygroundShell>;
}
