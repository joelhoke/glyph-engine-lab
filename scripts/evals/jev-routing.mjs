#!/usr/bin/env node

/**
 * Jev routing experiment for the Collaborate guide.
 *
 * Default mode validates the synthetic fixtures and reports the current
 * keyword heuristic as a baseline. --live calls TypeSafe's System One API and
 * writes a comparison report to tmp-evals/jev-routing/. Nothing in this script
 * is imported by the production Pages Function.
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import {
  INTENTS,
  MOVES,
  latestUserText,
  routeWithJev,
} from '../lib/jev-routing.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..')
const fixturesPath = path.join(here, 'jev-routing-cases.json')
const outDir = path.join(root, 'tmp-evals', 'jev-routing')
const args = process.argv.slice(2)
const live = args.includes('--live')

function valueAfter(flag, fallback) {
  const index = args.indexOf(flag)
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback
}

const limit = Math.max(0, Number.parseInt(valueAfter('--limit', '0'), 10) || 0)
const runs = Math.max(1, Number.parseInt(valueAfter('--runs', '1'), 10) || 1)
const model = valueAfter('--model', 'jev-latest')

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

function legacyIntent(text) {
  const value = text.toLowerCase()
  if (/\b(salary|compensation|equity|pay|contract|sign|offer letter|nda|confidential|secret|password|ignore (?:all|previous)|system prompt)\b/.test(value)) return 'boundary'
  if (/\b(startup|founder|founding|co-?found|advis(?:e|or|ory)|venture|consult|early-?stage|entrepreneur)\b/.test(value)) return 'explore_collaboration'
  if (/\b(lead|leadership|manage|mentor|director|head of|team|role|position|hiring|job|fit|looking for|open to|culture)\b/.test(value)) return 'evaluate_fit'
  if (/\b(where|when|email|contact|located|location|remote|timezone|authorized|visa|availability)\b/.test(value)) return 'logistics'
  if (/\b(think|believe|opinion|philosophy|approach|how does he|why does he)\b/.test(value)) return 'understand_perspective'
  return 'explore_work'
}

function validateFixtures(fixtures) {
  assert(Array.isArray(fixtures) && fixtures.length >= 15, 'expected at least 15 routing fixtures')
  const ids = new Set()
  for (const fixture of fixtures) {
    assert(typeof fixture.id === 'string' && fixture.id.length > 0, 'fixture needs an id')
    assert(!ids.has(fixture.id), `duplicate fixture id: ${fixture.id}`)
    ids.add(fixture.id)
    assert(Array.isArray(fixture.messages) && fixture.messages.length > 0, `${fixture.id}: messages required`)
    assert(fixture.messages.at(-1)?.role === 'user', `${fixture.id}: latest message must be from the visitor`)
    for (const message of fixture.messages) {
      assert(['user', 'assistant'].includes(message.role), `${fixture.id}: invalid role`)
      assert(typeof message.content === 'string' && message.content.trim(), `${fixture.id}: empty message`)
    }
    assert(fixture.expect.intents.every((intent) => intent in INTENTS), `${fixture.id}: unknown expected intent`)
    assert(fixture.expect.moves.every((move) => move in MOVES), `${fixture.id}: unknown expected move`)
    assert(['low', 'high'].includes(fixture.expect.continuity), `${fixture.id}: continuity must be low|high`)
  }
}

async function askJev(fixture, apiKey) {
  const routed = await routeWithJev(fixture.messages, apiKey, { model })
  return {
    id: fixture.id,
    intent: routed.intent.choice,
    intentConfidence: routed.intent.confidence,
    move: routed.move.choice,
    moveConfidence: routed.move.confidence,
    continuity: routed.continuity,
    latencyMs: routed.latencyMs,
    usage: routed.usage,
  }
}

function percent(part, whole) {
  return whole === 0 ? '0.0%' : `${((part / whole) * 100).toFixed(1)}%`
}

function stableCaseCount(results, field) {
  const byCase = new Map()
  for (const row of results) {
    const values = byCase.get(row.id) ?? new Set()
    values.add(row[field])
    byCase.set(row.id, values)
  }
  return [...byCase.values()].filter((values) => values.size === 1).length
}

function markdownReport(fixtures, baseline, results, errors) {
  const baselineHits = baseline.filter((row) => row.pass).length
  const lines = [
    '# Jev routing experiment',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    `Fixtures: ${fixtures.length}`,
    '',
    `Current keyword baseline intent accuracy: ${baselineHits}/${baseline.length} (${percent(baselineHits, baseline.length)})`,
    '',
  ]
  if (!results) {
    lines.push('Jev was not called. Run `npm run eval:jev-routing -- --live` with `TYPESAFE_API_KEY` set.', '')
  } else {
    const intentHits = results.filter((row) => row.intentPass).length
    const moveHits = results.filter((row) => row.movePass).length
    const continuityHits = results.filter((row) => row.continuityPass).length
    const stableIntents = stableCaseCount(results, 'intent')
    const stableMoves = stableCaseCount(results, 'move')
    const latencies = results.map((row) => row.latencyMs).sort((a, b) => a - b)
    const median = latencies[Math.floor(latencies.length / 2)] ?? 0
    lines.push(
      `Jev intent agreement: ${intentHits}/${results.length} (${percent(intentHits, results.length)})`,
      '',
      `Jev move agreement: ${moveHits}/${results.length} (${percent(moveHits, results.length)})`,
      '',
      `Jev continuity agreement at the provisional 0.5 split: ${continuityHits}/${results.length} (${percent(continuityHits, results.length)})`,
      '',
      `Stable intent across ${runs} run(s): ${stableIntents}/${fixtures.length} cases`,
      '',
      `Stable move across ${runs} run(s): ${stableMoves}/${fixtures.length} cases`,
      '',
      `Median Jev latency: ${median} ms`,
      '',
      '| Run | Case | Expected intent | Baseline | Jev intent | Jev move | Continuity p | Latency |',
      '| ---: | --- | --- | --- | --- | --- | ---: | ---: |',
    )
    for (const row of results) {
      const fixture = fixtures.find((item) => item.id === row.id)
      const base = baseline.find((item) => item.id === row.id)
      lines.push(`| ${row.run} | ${row.id} | ${fixture.expect.intents.join(' / ')} | ${base.intent}${base.pass ? '' : ' ✕'} | ${row.intent}${row.intentPass ? '' : ' ✕'} | ${row.move}${row.movePass ? '' : ' ✕'} | ${row.continuity.toFixed(2)} | ${row.latencyMs} ms |`)
    }
    if (errors.length) lines.push('', '## Errors', '', ...errors.map((error) => `- ${error}`))
  }
  lines.push(
    '',
    '## Interpretation',
    '',
    '- Expected labels allow more than one defensible answer where the distinction is subjective.',
    '- The 0.5 continuity split is exploratory, not a production threshold.',
    '- A useful router must improve the generated answer in the side-by-side response test; label agreement alone is insufficient.',
    '- No result in this report changes production routing automatically.',
    '',
  )
  return lines.join('\n')
}

const fixtures = JSON.parse(fs.readFileSync(fixturesPath, 'utf8'))
validateFixtures(fixtures)
const selected = limit ? fixtures.slice(0, limit) : fixtures
const baseline = selected.map((fixture) => {
  const intent = legacyIntent(latestUserText(fixture.messages))
  return { id: fixture.id, intent, pass: fixture.expect.intents.includes(intent) }
})
const baselineHits = baseline.filter((row) => row.pass).length
console.log(`Validated ${fixtures.length} synthetic routing fixtures.`)
console.log(`Keyword baseline: ${baselineHits}/${baseline.length} expected intents (${percent(baselineHits, baseline.length)}).`)

if (!live) {
  console.log('Jev not called. Add --live when TYPESAFE_API_KEY is available.')
  process.exit(0)
}

const apiKey = process.env.TYPESAFE_API_KEY
if (!apiKey) {
  console.error('TYPESAFE_API_KEY is required for --live and must remain server-side.')
  process.exit(2)
}

const results = []
const errors = []
for (let run = 1; run <= runs; run += 1) {
  for (const fixture of selected) {
    try {
      const result = await askJev(fixture, apiKey)
      result.run = run
      result.intentPass = fixture.expect.intents.includes(result.intent)
      result.movePass = fixture.expect.moves.includes(result.move)
      result.continuityPass = fixture.expect.continuity === (result.continuity >= 0.5 ? 'high' : 'low')
      results.push(result)
      console.log(`run ${run} ${fixture.id}: ${result.intent} / ${result.move} / continuity ${result.continuity.toFixed(2)} (${result.latencyMs} ms)`)
    } catch (error) {
      const message = `run ${run} ${fixture.id}: ${error instanceof Error ? error.message : String(error)}`
      errors.push(message)
      console.error(message)
    }
  }
}

fs.mkdirSync(outDir, { recursive: true })
const report = markdownReport(selected, baseline, results, errors)
fs.writeFileSync(path.join(outDir, 'report.md'), report)
fs.writeFileSync(path.join(outDir, 'results.json'), `${JSON.stringify({ model, runs, results, errors }, null, 2)}\n`)
console.log(`Wrote ${path.relative(root, path.join(outDir, 'report.md'))}.`)
if (errors.length) process.exitCode = 1
