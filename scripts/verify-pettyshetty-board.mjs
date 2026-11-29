// Run against an isolated local Pages preview using a fresh --persist-to directory.
import assert from 'node:assert/strict'

const origin = new URL(process.argv[2] || 'http://127.0.0.1:8788')
assert(['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname), 'Use an isolated local preview.')
const endpoint = new URL('/api/pettyshetty/leaderboard', origin)
const list = async (page = 1) => (await fetch(endpoint + '?page=' + page)).json()
const submit = (body, extraHeaders = {}) => fetch(endpoint, {
  method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin.origin, ...extraHeaders },
  body: JSON.stringify(body),
})
const original = [
  { rank: 1, initials: 'YUH', streak: 13, timeMs: 18350 },
  { rank: 2, initials: 'YUH', streak: 8, timeMs: 12810 },
]
assert.deepEqual(await list(), { page: 1, hasMore: false, entries: original },
  'Use a fresh, isolated local leaderboard for this test.')
const run = { runId: crypto.randomUUID(), initials: ' abc ', streak: 8, timeMs: 12810 }
for (const headers of [{ Origin: 'https://elsewhere.test' }, { 'Sec-Fetch-Site': 'cross-site' }]) {
  assert.equal((await submit(run, headers)).status, 403)
}
assert.equal((await submit(run, { 'Content-Type': 'text/plain' })).status, 415)
assert.equal((await submit({ ...run, initials: 'Z'.repeat(2000) })).status, 400)
assert.equal((await submit({ ...run, timeMs: 699 })).status, 400)
assert.equal((await fetch(endpoint + '?page=0')).status, 400)
assert.equal((await fetch(endpoint, { method: 'PUT' })).status, 405)

const results = await Promise.all([submit(run), submit({ ...run, runId: run.runId.toUpperCase() })])
assert.deepEqual(results.map(r => r.status).sort(), [200, 201])
for (const r of results) assert.deepEqual(await r.json(), { rank: 3, page: 1 })
assert.equal((await submit({ ...run, initials: 'DEF' })).status, 409)

for (let i = 0; i < 8; i++) {
  assert.equal((await submit({ ...run, runId: crypto.randomUUID(), initials: 'P' + i, streak: 1, timeMs: 2400 })).status, 201)
}
const page1 = await list(), page2 = await list(2)
assert.deepEqual(page1.entries.slice(0, 2), original)
assert.equal(page1.hasMore, true)
assert.equal(page1.entries.length, 10)
assert.deepEqual(page1.entries[2], { rank: 3, initials: 'ABC', streak: 8, timeMs: 12810 })
assert.deepEqual(page2, { page: 2, hasMore: false, entries: [{ rank: 11, initials: 'P7', streak: 1, timeMs: 2400 }] })
console.log('PASS: imported board, anonymous submissions, concurrent retries, cross-site checks, stable ties and pagination')
