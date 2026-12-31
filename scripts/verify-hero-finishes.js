#!/usr/bin/env node
// Material isolation checks for the blue hero objects.
const assert = require('node:assert/strict')
const { execFileSync } = require('node:child_process')
const path = require('node:path')
const THREE = require('three')
const root = path.resolve(__dirname, '..')
const out = path.join(root, 'tmp-verify-hero-finishes')
execFileSync(path.join(root, 'node_modules/.bin/tsc'), [
  'components/home/renderers/blueFinish.ts',
  '--outDir', out, '--module', 'commonjs', '--target', 'es2020', '--skipLibCheck',
], { cwd: root, stdio: 'inherit' })
const { createBlueFinish } = require(path.join(out, 'blueFinish.js'))

const group = new THREE.Group()
const shell = new THREE.MeshStandardMaterial({ map: new THREE.Texture(), normalMap: new THREE.Texture() })
const glass = new THREE.MeshStandardMaterial({ name: 'monitor_glass' })
group.add(new THREE.Mesh(new THREE.BoxGeometry(), shell), new THREE.Mesh(new THREE.PlaneGeometry(), glass))
const oldMap = shell.map
const oldNormals = shell.normalMap
const oldGlassHook = glass.onBeforeCompile
const tint = createBlueFinish(THREE, group, { roughness: 0.5, metalness: 0.1 })
const screen = new THREE.MeshStandardMaterial()
group.add(new THREE.Mesh(new THREE.PlaneGeometry(), screen))
tint('#8abaff')
assert.equal(shell.color.getHexString(), '8abaff')
assert.equal(shell.map, oldMap)
assert.equal(shell.normalMap, oldNormals)
assert.equal(glass.color.getHexString(), 'ffffff')
assert.equal(glass.onBeforeCompile, oldGlassHook)
assert.equal(screen.color.getHexString(), 'ffffff', 'composed screen content must keep its colors')
const shader = { fragmentShader: '#include <map_fragment>' }
shell.onBeforeCompile(shader)
assert(shader.fragmentShader.includes('float heroLuminance'), 'installed three.js chunk must accept recoloring')
assert(shader.fragmentShader.includes('diffuseColor *= sampledDiffuseColor;'), 'texture alpha must remain intact')
tint('#528ed1')
assert.equal(shell.color.getHexString(), '528ed1', 'theme updates must set, rather than accumulate, tint')
console.log('PASS: blue finishes preserve texture detail and isolate glass and screen artwork')
