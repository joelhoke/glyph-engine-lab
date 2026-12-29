// Rebuild the gallery runtime from the original studio without modifying that checkout.
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { stageHandoff } from '../studio-handoff.mjs'
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { brandStagedSource, finishBranding } from '../studio-branding/branding.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const source = path.resolve(process.argv[2] || '../NeonSign');
const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'neon-runtime-'));
await fs.cp(path.join(source, 'src'), path.join(temp, 'src'), { recursive: true });
await fs.copyFile(path.join(source, 'vite.engine.config.ts'), path.join(temp, 'vite.engine.config.ts'));
await fs.symlink(path.join(source, 'node_modules'), path.join(temp, 'node_modules'), 'dir');
// Keep both bundled experiences on the user-approved host default.
await fs.copyFile(path.join(root, 'components/gallery/neon-sign/defaultScene.ts'), path.join(temp, 'src/core/defaultScene.ts'));
if (process.argv.includes('--studio')) {
  await stageHandoff(temp, 'neon-sign')
  await brandStagedSource('neon-sign', temp);
  for (const file of ['vite.config.ts', 'package.json', 'index.html']) await fs.copyFile(path.join(source, file), path.join(temp, file));
  await fs.cp(path.join(source, 'public'), path.join(temp, 'public'), { recursive: true });
  execFileSync(process.execPath, [path.join(source, 'node_modules/vite/bin/vite.js'), 'build', '--mode', 'gallery', '--configLoader', 'runner'], { cwd: temp, stdio: 'inherit' });
  const destination = path.join(root, 'public/assets/gallery/neon-sign-studio');
  await fs.rm(path.join(destination, 'assets'), { recursive: true, force: true });
  await fs.cp(path.join(temp, 'dist'), destination, { recursive: true });
  await finishBranding('neon-sign', destination);
}

let renderer = await fs.readFile(path.join(temp, 'src/core/renderer.ts'), 'utf8');
const marker = '    project(x, y) {';
if (!renderer.includes(marker)) throw Error('Studio renderer API changed; review the gallery adapter before rebuilding.');
renderer = renderer.replace('  project(x: number, y: number): { x: number; y: number };',
  `  pick(x: number, y: number): { id: string; depth: number; distance: number } | null;
  screenPoint(x: number, y: number, depth?: number): { x: number; y: number };
  project(x: number, y: number, depth?: number): { x: number; y: number };`);
renderer = renderer.replace(marker, `    pick(x, y) {
      const rect = canvas.getBoundingClientRect();
      const ray = new THREE.Raycaster();
      scene.updateMatrixWorld(true);
      let closest: { id: string; depth: number; distance: number } | null = null;
      for (const [dx, dy] of [[0,0],[-3,0],[3,0],[0,-3],[0,3]]) {
        ray.setFromCamera(new THREE.Vector2(((x + dx - rect.left) / rect.width) * 2 - 1, -((y + dy - rect.top) / rect.height) * 2 + 1), camera);
        for (const [id, entry] of groups) {
          if (!entry.node.visible || entry.node.locked) continue;
          const hit = ray.intersectObject(entry.group, true)[0];
          if (hit && (!closest || hit.distance < closest.distance)) closest = { id, depth: entry.node.style.depth, distance: hit.distance };
        }
        if (closest) break;
      }
      return closest;
    },
    screenPoint(x, y, depth = 0) {
      const point = new THREE.Vector3(x - doc.width / 2, doc.height / 2 - y, depth).project(camera);
      return { x: (point.x + 1) * width / 2, y: (1 - point.y) * height / 2 };
    },
    project(x, y, depth = 0) {`);
renderer = renderer.replace('new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)', 'new THREE.Plane(new THREE.Vector3(0, 0, 1), -depth)');
const framingStart = renderer.indexOf('  let autoFrame =');
const framingEnd = renderer.indexOf('  const lost =', framingStart);
if (framingStart < 0 || framingEnd < 0) throw Error('Studio resize behavior changed; review responsive framing.');
renderer = renderer.slice(0, framingStart) + `  let autoFrame = true;
  const openingTarget = new THREE.Vector3().fromArray(initial.camera.target);
  const openingOffset = new THREE.Vector3().fromArray(initial.camera.position).sub(openingTarget);
  const openingDistance = openingOffset.length();
  const openingDirection = openingOffset.normalize();
  controls.addEventListener('start', () => { autoFrame = false; });
  function fitOpeningSign() {
    // Fit actual tube curves, not empty corners of a 3D bounding box.
    const points: THREE.Vector3[] = [];
    for (const node of doc.nodes) {
      if (!node.visible || node.kind === 'reference') continue;
      const radius = node.style.diameter / 2 + 2;
      for (const path of node.paths) {
        const curve = worldCurve(transformPath(path, node.transform), doc.width, doc.height);
        if (!curve.curves.length) continue;
        for (const segment of curve.curves) for (const point of segment.getPoints(24)) {
          point.z = node.style.depth;
          for (const [x,y,z] of [[radius,0,0],[-radius,0,0],[0,radius,0],[0,-radius,0],[0,0,radius],[0,0,-radius]])
            points.push(point.clone().add(new THREE.Vector3(x,y,z)));
        }
      }
    }
    if (!points.length) return;
    const center = new THREE.Box3().setFromPoints(points).getCenter(new THREE.Vector3());
    const nearest = points.reduce((depth, point) => Math.max(depth, point.clone().sub(center).dot(openingDirection)), 1) + camera.near + 1;
    function fits(distance: number) {
      controls.target.copy(center);
      camera.position.copy(center).addScaledVector(openingDirection, distance);
      camera.lookAt(center);
      camera.updateMatrixWorld(true);
      // NDC ±.8 leaves 10% of the viewport on each side.
      return points.every(point => {
        const p = point.clone().project(camera);
        return Math.abs(p.x) <= .8 && Math.abs(p.y) <= .8;
      });
    }
    let low = nearest, high = Math.max(openingDistance, nearest * 2);
    while (!fits(high)) high *= 2;
    // Unlike the old fit, this can move closer as well as farther away.
    for (let attempt = 0; attempt < 26; attempt++) {
      const middle = (low + high) / 2;
      if (fits(middle)) high = middle; else low = middle;
    }
    fits(high);
    controls.update();
  }
  function resize(w: number, h: number) {
    if (w < 2 || h < 2) return;
    width = w; height = h;
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (autoFrame) fitOpeningSign();
  }
` + renderer.slice(framingEnd);
await fs.writeFile(path.join(temp, 'src/core/renderer.ts'), renderer);
let gallery = await fs.readFile(path.join(temp, 'src/gallery.ts'), 'utf8');
const fontExport = 'export { loadFonts };';
if (!gallery.includes(fontExport)) throw Error('Studio font API changed; review canvas text metrics.');
gallery = gallery.replace(fontExport, fontExport +
  "\nexport { textInputSize } from './core/importers';");
const renderMarker = '    render: renderer.render,';
if (!gallery.includes(renderMarker)) throw Error('Studio gallery lifecycle changed; review the adapter.');
gallery = gallery.replace(renderMarker, `    pick: renderer.pick,
    powerOn: renderer.powerOn,
    powerOff: renderer.powerOff,
    project: renderer.project,
    screenPoint: renderer.screenPoint,
    getCamera: renderer.getCamera,
    setOrbit: renderer.setOrbit,
${renderMarker}`);
await fs.writeFile(path.join(temp, 'src/gallery.ts'), gallery);
execFileSync(process.execPath, [path.join(source, 'node_modules/vite/bin/vite.js'), 'build', '--config', 'vite.engine.config.ts', '--configLoader', 'runner'], { cwd: temp, stdio: 'inherit' });
await fs.copyFile(path.join(temp, 'engine-dist/neon-engine.js'), path.join(root, 'public/assets/gallery/neon-sign-studio/neon-engine.js'));
const revision = createHash('sha256').update(await fs.readFile(path.join(temp, 'engine-dist/neon-engine.js'))).digest('hex').slice(0, 12);
const adapterPath = path.join(root, 'components/gallery/neon-sign/NeonPlayground.tsx');
const adapter = await fs.readFile(adapterPath, 'utf8');
const runtimeUrl = /'\/assets\/gallery\/neon-sign-studio\/neon-engine\.js(?:\?v=[a-f0-9]+)?'/;
if (!runtimeUrl.test(adapter)) throw Error('Gallery runtime URL changed; update the cache revision manually.');
await fs.writeFile(adapterPath, adapter.replace(runtimeUrl, `'/assets/gallery/neon-sign-studio/neon-engine.js?v=${revision}'`));
console.log('Built gallery runtime with tube picking and camera projection.');
