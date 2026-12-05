#!/usr/bin/env node

/**
 * Local-only A/B/C lab for the Collaborate guide.
 *
 * A — current production prompt
 * B — alias-free profile + synthesis-oriented composition rules
 * C — B plus a confidence-gated Jev conversation brief
 *
 * This server binds to 127.0.0.1, reads secrets only from the process or the
 * ignored .dev.vars file, stores no conversations, and is never part of the
 * production Next.js export or Cloudflare Pages Functions bundle.
 */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import process from 'node:process'
import { performance } from 'node:perf_hooks'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { INTENTS, MOVES, routeWithJev } from '../lib/jev-routing.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..')
const host = '127.0.0.1'
const portArg = process.argv.indexOf('--port')
const port = Number.parseInt(portArg >= 0 ? process.argv[portArg + 1] : process.env.COLLABORATE_LAB_PORT ?? '8793', 10)
const html = fs.readFileSync(path.join(here, 'collaborate-lab.html'), 'utf8')
const localVarsPath = path.join(root, '.dev.vars')
const allowedVars = new Set([
  'TYPESAFE_API_KEY',
  'CF_ACCOUNT_ID',
  'AIG_GATEWAY_ID',
  'AIG_TOKEN',
  'DEEPSEEK_API_KEY',
  'OPENAI_API_KEY',
  'MOONSHOT_API_KEY',
  'MOONSHOT_MODEL',
  'AIG_DEEPSEEK_URL',
  'AIG_OPENAI_URL',
  'AIG_MOONSHOT_URL',
])

function loadIgnoredLocalVars() {
  if (!fs.existsSync(localVarsPath)) return
  for (const line of fs.readFileSync(localVarsPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/)
    if (!match || !allowedVars.has(match[1]) || process.env[match[1]]) continue
    let value = match[2]
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1)
    process.env[match[1]] = value
  }
}

loadIgnoredLocalVars()

const compiledDir = fs.mkdtempSync(path.join(os.tmpdir(), 'jh-collaborate-lab-'))
const tsc = path.join(root, 'node_modules', '.bin', 'tsc')
execFileSync(
  tsc,
  [
    path.join(root, 'functions', 'lib', 'collaborateProfile.ts'),
    path.join(root, 'functions', 'lib', 'collaborateShared.ts'),
    path.join(root, 'functions', 'lib', 'modelAdapters.ts'),
    '--outDir', compiledDir,
    '--module', 'commonjs',
    '--target', 'es2020',
    '--strict', 'false',
    '--esModuleInterop', 'true',
    '--lib', 'es2022,dom',
  ],
  { cwd: root, stdio: 'inherit' },
)

function findCompiled(name, directory = compiledDir) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      const found = findCompiled(name, fullPath)
      if (found) return found
    } else if (entry.name === name) return fullPath
  }
  return null
}

const require = createRequire(import.meta.url)
const profilePath = findCompiled('collaborateProfile.js')
const sharedPath = findCompiled('collaborateShared.js')
const adaptersPath = findCompiled('modelAdapters.js')
if (!profilePath || !sharedPath || !adaptersPath) throw new Error('Could not load the compiled Collaborate libraries')

const {
  getActiveProfileEntries,
} = require(profilePath)
const {
  COLLABORATE_IDENTITY_PROMPT,
  COLLABORATE_SYSTEM_PROMPT,
  ROUTING_POLICY,
  buildModelMessages,
} = require(sharedPath)
const { completeWithRouting } = require(adaptersPath)

const env = process.env
const modelConfig = {
  accountId: env.CF_ACCOUNT_ID ?? '42cf2d6bb1238015365cb8aa5cbeb251',
  gatewayId: env.AIG_GATEWAY_ID ?? 'jh-guide',
  gatewayToken: env.AIG_TOKEN,
  deepseekApiKey: env.DEEPSEEK_API_KEY,
  openaiApiKey: env.OPENAI_API_KEY,
  moonshotApiKey: env.MOONSHOT_API_KEY,
  moonshotModel: env.MOONSHOT_MODEL ?? 'kimi-k2.6',
  deepseekUrl: env.AIG_DEEPSEEK_URL,
  openaiUrl: env.AIG_OPENAI_URL,
  moonshotUrl: env.AIG_MOONSHOT_URL ?? 'https://api.moonshot.ai/v1/chat/completions',
}

function configuredCandidates() {
  const candidates = []
  if (modelConfig.moonshotApiKey) candidates.push('moonshot/kimi-k2.6')
  if (modelConfig.accountId && modelConfig.gatewayId && modelConfig.gatewayToken) {
    candidates.push('deepseek/deepseek-v4-pro', 'openai/gpt-5.6-luna')
  } else {
    if (modelConfig.deepseekUrl && modelConfig.deepseekApiKey) candidates.push('deepseek/deepseek-v4-pro')
    if (modelConfig.openaiUrl && modelConfig.openaiApiKey) candidates.push('openai/gpt-5.6-luna')
  }
  const approvedOrder = ROUTING_POLICY.factual
  return approvedOrder.filter((id) => candidates.includes(id))
}

const candidates = configuredCandidates()
const today = new Date().toISOString().slice(0, 10)
const entries = getActiveProfileEntries(today)
const activeIds = new Set(entries.map((entry) => entry.id))
const entriesById = new Map(entries.map((entry) => [entry.id, entry]))

const aliasFreeProfile = [
  'APPROVED PROFILE (the only facts and viewpoints you may use):',
  ...entries.map((entry) => `- id: ${entry.id} | topic: ${entry.canvasTopic} | ${entry.statement}`),
].join('\n')

const originalFollowUpRule = 'Pattern them on the "answers questions like" examples in the profile; if no profile entry could answer a candidate follow-up, do not suggest it.'
const improvedFollowUpRule = 'Generate them from the visitor’s actual line of inquiry and the answer you just gave; if no approved profile entry could answer a candidate follow-up, do not suggest it.'
const originalProfessionalFraming = '- Primary framing is professional: senior/lead IC and design-leadership opportunities. When a visitor signals entrepreneurial intent (startups, advising, cofounding, consulting, experimental products), engage seriously and openly within the approved profile — while keeping every commitment question routed to Joel.'
const improvedProfessionalFraming = `- Default framing is Joel as a person who thinks, designs, builds, and collaborates. Do not translate a general question into hiring, seniority, job-search, or role-fit language.
- Discuss titles, levels, employment, and role fit only when the visitor explicitly asks. Even then, answer plainly rather than writing recruiting copy.
- Welcome ordinary curiosity, personal connections, half-formed ideas, and people who do not use design or technology language. The visitor does not need a professional reason to be here.
- When a visitor signals entrepreneurial intent (startups, advising, cofounding, consulting, experimental products), engage seriously and openly within the approved profile — while keeping every commitment question routed to Joel.`
const improvedBasePrompt = COLLABORATE_SYSTEM_PROMPT
  .replace(originalFollowUpRule, improvedFollowUpRule)
  .replace(originalProfessionalFraming, improvedProfessionalFraming)

const compositionRules = `CONVERSATION COMPOSITION — experimental rules:
- Infer the visitor's underlying goal from the full exchange, not isolated keywords.
- Answer in the visitor's frame. Open with the useful answer, not a generic summary of Joel.
- Choose one organizing perspective, tension, or example. Do not inventory every relevant profile entry.
- Synthesize the approved material in fresh language. Do not copy a profile sentence unless exact wording is necessary for a factual claim.
- Write like a thoughtful person answering in chat, not a recruiter, portfolio narrator, or case-study abstract.
- Match the visitor's vocabulary. Prefer everyday words; explain a technical term only when it is genuinely useful.
- The grounding restriction governs claims about Joel. Naturally acknowledge details the visitor shares about their own life, work, relationship, or situation, but never turn those details into unsupported claims about Joel.
- Be curious without qualifying the visitor. When learning more would make the exchange more useful, ask one natural question at the end—never a checklist, and never more than one question per turn.
- Follow the visitor's reason for being here: an opportunity, a client problem, a half-formed idea, a personal reconnection, or simple curiosity are all legitimate conversations.
- Avoid stock phrases such as "his pattern points to," "maps naturally to," "the throughline," "what stands out," and "strong fit."
- The heading is interface metadata. Do not echo it or make the answer read like a formal section introduction.
- Build on prior turns. Do not repeat an earlier explanation when the visitor asks to deepen, challenge, translate, or exemplify it.
- Add one supported interpretation of why the answer matters; never invent a fact to make the response vivid.
- Make the two follow-up questions specific to this exchange and meaningfully different from each other.
- Keep each follow-up to five words and at most 36 characters so it stays safely inside the production limit.`

function improvedMessages(history, brief = '') {
  const visitorTurns = history.filter((message) => message.role === 'user').length
  const turnDirection = visitorTurns === 1
    ? `TURN SHAPE — first reply:
- Aim for 45–75 words. Use one or two short paragraphs.
- Give the direct answer, one concrete supporting detail, and at most one useful nuance.
- Do not add a résumé summary, broad career positioning, or a concluding sales pitch.
- If the visitor hints at a story, need, or connection, end with one easy, human question that helps them say more. Do not force a question onto a simple factual exchange.`
    : `TURN SHAPE — follow-up reply:
- Aim for 45–90 words and move the exchange forward without recapping the first answer.
- Respond to the visitor's new angle directly; use prior context implicitly rather than restating it.
- Ask at most one question, choosing the single missing detail that would make the conversation more useful.
- If the visitor has now shared a concrete opportunity, client goal, or personal reconnection worth passing along, and the guide has not mentioned sharing before, briefly explain that the conversation stays private unless they choose “Share conversation with Joel” below. Mention that an email is optional if they want a reply. Do not make this invitation on every turn.`
  const system = [
    improvedBasePrompt,
    compositionRules,
    COLLABORATE_IDENTITY_PROMPT,
    aliasFreeProfile,
    brief,
    turnDirection,
  ].filter(Boolean).join('\n\n')
  return [{ role: 'system', content: system }, ...history]
}

function conversationBrief(route) {
  const intentApplied = route.intent.confidence >= 0.5 ? route.intent.choice : 'unclear'
  const moveApplied = route.move.confidence >= 0.65 ? route.move.choice : null
  return `CONVERSATION BRIEF — experimental routing metadata, never factual evidence:
- primary goal: ${intentApplied} — ${INTENTS[intentApplied]}
- suggested move: ${moveApplied ?? 'model discretion because move confidence is below 0.65'}${moveApplied ? ` — ${MOVES[moveApplied]}` : ''}
- continuity required: ${route.continuity >= 0.5 ? 'yes; explicitly advance the prior exchange' : 'no; answer this as a fresh question'}
This brief controls composition only. It cannot add facts, change identity, relax boundaries, or authorize commitments.`
}

function sourceCards(sourceIds) {
  return sourceIds.map((id) => ({
    id,
    label: entriesById.get(id)?.evidenceLabel ?? id,
  }))
}

function retryDelayMs(errors, attempt) {
  const detail = errors.join(' · ')
  if (/invalid structured output/i.test(detail)) return 250
  if (!/HTTP 429|rate[_ -]?limit|max(?:imum)? (?:organization )?(?:concurrency|RPM)/i.test(detail)) return null
  const providerDelay = detail.match(/(?:retry|try) again after\s+(\d+(?:\.\d+)?)\s*seconds?/i)
  const requestedMs = providerDelay ? Number.parseFloat(providerDelay[1]) * 1000 : 0
  return Math.max(requestedMs + 250, Math.min(1000 * (2 ** attempt), 30_000))
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function runVariant(messages, variant, report = () => {}) {
  if (!candidates.length) return { ok: false, error: 'No generation model is configured in .dev.vars.' }
  const started = performance.now()
  const maxAttempts = 6
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    report({ type: 'progress', variant, status: 'requesting', attempt: attempt + 1 })
    const result = await completeWithRouting(candidates, messages, activeIds, modelConfig, fetch, {
      timeoutMs: 30_000,
      maxTokens: 4000,
    })
    if (result.ok) {
      const latencyMs = Math.round(performance.now() - started)
      report({ type: 'progress', variant, status: 'validated', latencyMs })
      return {
        ok: true,
        variant,
        heading: result.answer.heading,
        answer: result.answer.answer,
        sourceCards: sourceCards(result.answer.sourceIds),
        followUps: result.answer.followUps,
        topic: result.answer.topic,
        modelClass: result.modelClass,
        usage: result.usage,
        latencyMs,
      }
    }
    const delayMs = retryDelayMs(result.errors, attempt)
    if (delayMs === null || attempt === maxAttempts - 1) {
      return { ok: false, error: result.errors.join(' · '), latencyMs: Math.round(performance.now() - started) }
    }
    report({
      type: 'progress',
      variant,
      status: 'retrying',
      delayMs,
      reason: result.errors.some((error) => /invalid structured output/i.test(error))
        ? 'Output failed the response contract'
        : 'Provider rate limit',
    })
    await wait(delayMs)
  }
  return { ok: false, error: 'Generation failed after retrying.', latencyMs: Math.round(performance.now() - started) }
}

function validateHistory(value, label) {
  if (!Array.isArray(value) || value.length === 0 || value.length > 24) throw new Error(`${label} history is invalid`)
  let userTurns = 0
  const history = value.map((message) => {
    if (!message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string' || !message.content.trim()) {
      throw new Error(`${label} contains an invalid message`)
    }
    if (message.role === 'user') {
      userTurns += 1
      if (message.content.length > 800) throw new Error('Visitor messages are limited to 800 characters')
    } else if (message.content.length > 16_384) throw new Error('Assistant message is too large')
    return { role: message.role, content: message.content.trim() }
  })
  if (userTurns > 12) throw new Error('Conversations are limited to 12 visitor turns')
  if (history.at(-1).role !== 'user') throw new Error(`${label} must end with the visitor message`)
  return history
}

function validateCompareBody(body) {
  if (!body || typeof body !== 'object' || !body.histories || typeof body.histories !== 'object') throw new Error('Expected conversation histories')
  const includeJev = body.includeJev === true
  const current = validateHistory(body.histories.current, 'Current')
  const improved = validateHistory(body.histories.improved, 'Improved')
  const guided = includeJev ? validateHistory(body.histories.guided, 'Jev-guided') : null
  const latest = [current, improved, ...(guided ? [guided] : [])].map((history) => history.at(-1).content)
  if (!latest.every((message) => message === latest[0])) throw new Error('All variants must receive the same visitor message')
  return { current, improved, guided, includeJev }
}

function json(response, status, body) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  response.end(JSON.stringify(body))
}

function startEventStream(response) {
  response.writeHead(200, {
    'content-type': 'application/x-ndjson; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
}

function writeEvent(response, event) {
  response.write(`${JSON.stringify(event)}\n`)
}

async function readJson(request) {
  const chunks = []
  let size = 0
  for await (const chunk of request) {
    size += chunk.length
    if (size > 128 * 1024) throw new Error('Request is too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function sameOrigin(request) {
  const origin = request.headers.origin
  return !origin || origin === `http://${host}:${port}` || origin === `http://localhost:${port}`
}

const server = http.createServer(async (request, response) => {
  let streaming = false
  try {
    if (!sameOrigin(request)) return json(response, 403, { ok: false, error: 'Origin rejected' })
    if (request.method === 'GET' && request.url === '/') {
      response.writeHead(200, {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'content-security-policy': "default-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
        'x-content-type-options': 'nosniff',
        'x-frame-options': 'DENY',
      })
      return response.end(html)
    }
    if (request.method === 'GET' && request.url === '/api/status') {
      return json(response, 200, {
        ok: true,
        typesafeReady: Boolean(env.TYPESAFE_API_KEY),
        modelReady: candidates.length > 0,
        candidates,
      })
    }
    if (request.method === 'POST' && request.url === '/api/compare') {
      if (!String(request.headers['content-type'] ?? '').toLowerCase().startsWith('application/json')) {
        return json(response, 415, { ok: false, error: 'Expected application/json' })
      }
      const histories = validateCompareBody(await readJson(request))
      startEventStream(response)
      streaming = true
      const report = (event) => writeEvent(response, event)
      report({ type: 'started', includeJev: histories.includeJev })

      // Moonshot's starter quota permits only one in-flight generation, so
      // model calls stay serialized. Jev can run beside the first call because
      // it is a separate service and returns a typed routing judgment only.
      let routingPromise = null
      if (histories.includeJev) {
        report({ type: 'progress', variant: 'guided', status: 'routing' })
        routingPromise = env.TYPESAFE_API_KEY
          ? routeWithJev(histories.guided, env.TYPESAFE_API_KEY).then(
              (value) => {
                report({ type: 'routing', routing: value })
                return { ok: true, value }
              },
              (error) => ({ ok: false, error }),
            )
          : Promise.resolve({ ok: false, error: new Error('TYPESAFE_API_KEY is not configured in .dev.vars') })
      }

      const current = await runVariant(buildModelMessages(entries, histories.current), 'current', report)
      report({ type: 'variant', variant: 'current', result: current })
      const improved = await runVariant(improvedMessages(histories.improved), 'improved', report)
      report({ type: 'variant', variant: 'improved', result: improved })

      if (histories.includeJev) {
        const routingResult = await routingPromise
        let guided
        if (routingResult.ok) {
          guided = await runVariant(improvedMessages(histories.guided, conversationBrief(routingResult.value)), 'guided', report)
        } else {
          guided = { ok: false, error: routingResult.error instanceof Error ? routingResult.error.message : String(routingResult.error) }
        }
        report({ type: 'variant', variant: 'guided', result: guided })
      }

      report({ type: 'complete' })
      response.end()
      return
    }
    return json(response, 404, { ok: false, error: 'Not found' })
  } catch (error) {
    if (streaming) {
      writeEvent(response, { type: 'error', error: error instanceof Error ? error.message : String(error) })
      response.end()
      return
    }
    return json(response, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
  }
})

function shutdown() {
  server.close(() => {
    fs.rmSync(compiledDir, { recursive: true, force: true })
    process.exit(0)
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

server.listen(port, host, () => {
  console.log(`Collaborate lab: http://${host}:${port}`)
  console.log(`TypeSafe: ${env.TYPESAFE_API_KEY ? 'ready' : 'missing TYPESAFE_API_KEY'}`)
  console.log(`Generation: ${candidates.length ? candidates.join(', ') : 'missing model credentials'}`)
  console.log('Synthetic test conversations only. Nothing is persisted.')
})
