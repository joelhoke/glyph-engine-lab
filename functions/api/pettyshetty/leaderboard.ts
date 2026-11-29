import initialBoard from '../../../migrations/0006_pettyshetty_scores.sql'
import { boundedBody } from '../../lib/requestProtection'

type Score = { initials: string, streak: number, timeMs: number }
type Submission = Score & { runKey: string }
const PAGE_SIZE = 10
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const columns = 'initials, streak, time_ms AS timeMs'

function json(data: unknown, status = 200, headers = {}) {
  return Response.json(data, {
    status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  })
}

async function readScore(request: Request): Promise<Submission | null> {
  const bytes = await boundedBody(request, 1024)
  if (!bytes) return null
  let data
  try { data = JSON.parse(new TextDecoder().decode(bytes)) } catch { return null }
  if (!data || typeof data !== 'object') return null
  const { runId, initials, streak, timeMs } = data
  if (typeof runId !== 'string' || !uuid.test(runId)) return null
  if (typeof initials !== 'string' || !/^[a-z0-9]{1,3}$/i.test(initials.trim())) return null
  if (!Number.isSafeInteger(streak) || streak < 1 || !Number.isSafeInteger(timeMs) || timeMs < 700 * streak) return null

  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(runId.toLowerCase())))
  const runKey = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('')
  return { runKey, initials: initials.trim().toUpperCase(), streak, timeMs }
}

async function listScores(db: D1Database, offset: number, page: number) {
  const { results } = await db.prepare(`
    SELECT ${columns} FROM pettyshetty_scores
    ORDER BY streak DESC, time_ms ASC, id ASC LIMIT ? OFFSET ?
  `).bind(PAGE_SIZE + 1, offset).all<Score>()
  return json({
    page,
    entries: results.slice(0, PAGE_SIZE).map((entry, i) => ({ rank: offset + i + 1, ...entry })),
    hasMore: results.length > PAGE_SIZE,
  })
}

async function saveScore(db: D1Database, score: Submission) {
  const [insert, lookup] = await db.batch<Score & { rank: number }>([
    db.prepare(`INSERT INTO pettyshetty_scores (run_key, initials, streak, time_ms)
      VALUES (?, ?, ?, ?) ON CONFLICT(run_key) DO NOTHING`)
      .bind(score.runKey, score.initials, score.streak, score.timeMs),
    db.prepare(`SELECT ${columns}, 1 + (
      SELECT COUNT(*) FROM pettyshetty_scores AS other WHERE other.streak > s.streak
      OR (other.streak = s.streak AND other.time_ms < s.time_ms)
      OR (other.streak = s.streak AND other.time_ms = s.time_ms AND other.id < s.id)
    ) AS rank FROM pettyshetty_scores AS s WHERE s.run_key = ?`).bind(score.runKey),
  ])
  const saved = lookup.results[0]
  if (saved.initials !== score.initials || saved.streak !== score.streak || saved.timeMs !== score.timeMs) {
    return json({ error: 'This run already has a score.' }, 409)
  }
  return json({ rank: saved.rank, page: Math.ceil(saved.rank / PAGE_SIZE) }, insert.meta.changes ? 201 : 200)
}

async function runOnBoard(db: D1Database, query: () => Promise<Response>) {
  try {
    return await query()
  } catch (error) {
    if (!(error instanceof Error) || !error.message.includes('no such table: pettyshetty_scores')) throw error
    // D1 batches are atomic. Concurrent first visitors see the complete original
    // ranking before either is allowed to insert a new run.
    await db.batch(initialBoard.split('-- statement-breakpoint').map(sql => db.prepare(sql.trim())))
    return query()
  }
}

export const onRequest: PagesFunction<{ CREATIONS_DB: D1Database }> = async ({ request, env }) => {
  const db = env.CREATIONS_DB
  const url = new URL(request.url)
  try {
    if (request.method === 'GET') {
      const page = Number(url.searchParams.get('page') ?? 1)
      const offset = (page - 1) * PAGE_SIZE
      if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(offset + PAGE_SIZE)) {
        return json({ error: 'Invalid page.' }, 400)
      }
      return await runOnBoard(db, () => listScores(db, offset, page))
    }
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' })
    const origin = request.headers.get('origin')
    if ((origin !== null && origin !== url.origin) || request.headers.get('sec-fetch-site') === 'cross-site') {
      return json({ error: 'Submit this score from the game.' }, 403)
    }
    if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return json({ error: 'Send JSON.' }, 415)
    }
    const score = await readScore(request)
    if (!score) return json({ error: 'Invalid score.' }, 400)
    return await runOnBoard(db, () => saveScore(db, score))
  } catch (error) {
    console.error('PettyShetty leaderboard unavailable', error instanceof Error ? error.message : String(error))
    return json({ error: 'Leaderboard unavailable.' }, 503)
  }
}
