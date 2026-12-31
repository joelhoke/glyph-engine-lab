// Run against a Pages preview. A normal full-file GET can pass while Safari
// fails on its first two-byte probe, so compare the actual partial bodies.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const base = process.argv[2] || 'http://127.0.0.1:8788'
for (const name of ['vibe', 'vibe-dark', 'optix', 'optix-dark', 'inkblot', 'inkblot-dark', 'fruitly', 'fruitly-dark', 'blox', 'blox-dark', 'kaleidoscope', 'kaleidoscope-dark', 'treely', 'treely-dark', 'jh-through-the-decades', 'tunneltecture', 'tunneltecture-dark', 'gradient-studio']) {
  const path = `/assets/gallery/previews/${name}.mp4`
  const file = await readFile(new URL('../public' + path, import.meta.url))
  const url = new URL(path, base)
  for (const [range, start, end] of [
    ['bytes=0-1', 0, 1], ['bytes=2-', 2, file.length - 1], ['bytes=-32', file.length - 32, file.length - 1],
  ]) {
    const response = await fetch(url, { headers: { Range: range } })
    assert.equal(response.status, 206, `${path} ${range}`)
    assert.equal(response.headers.get('Content-Range'), `bytes ${start}-${end}/${file.length}`)
    assert.equal(response.headers.get('Content-Length'), String(end - start + 1))
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), file.subarray(start, end + 1))
  }
  const beyond = await fetch(url, { headers: { Range: `bytes=${file.length}-` } })
  assert.equal(beyond.status, 416)
  assert.equal(beyond.headers.get('Content-Range'), `bytes */${file.length}`)
  const stale = await fetch(url, { headers: { Range: 'bytes=0-1', 'If-Range': '"older-version"' } })
  assert.equal(stale.status, 200)
  assert.deepEqual(Buffer.from(await stale.arrayBuffer()), file)
}
console.log('Gallery video byte ranges passed.')
