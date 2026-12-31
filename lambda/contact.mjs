import { randomInt } from 'node:crypto'
import { createChallenge, verifySolution } from 'altcha-lib'
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2'

const reply = (statusCode, body = { ok: false }) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  body: JSON.stringify(body),
})

function fields(data) {
  const { intent, elapsed, company } = data
  if (company !== '' || !Number.isSafeInteger(elapsed) || elapsed < 1500) return
  if (!['general', 'feedback', 'partnership', 'project'].includes(intent)) return
  const item = { intent }
  const limits = { name: 100, email: 254, message: 5000 }
  if (intent === 'project' || intent === 'partnership') {
    Object.assign(limits, { category: 100, platform: 100, links: 1000 })
  }
  for (const [key, limit] of Object.entries(limits)) {
    const value = data[key] ?? ''
    if (typeof value !== 'string' || value.length > limit) return
    if (/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) return
    if (key !== 'message' && /[\r\n]/.test(value)) return
    item[key] = value.trim()
  }
  if (!item.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(item.email)) return
  return item
}

export async function contact(event, { secret, save, notify }) {
  if (!secret || secret.length < 32) return reply(500)
  const method = event.requestContext?.http?.method ?? event.httpMethod
  const options = { deriveKey, hmacSignatureSecret: secret }
  if (method === 'GET') {
    // A signed numeric key lets DynamoDB consume each proof exactly once.
    const challenge = await createChallenge({
      ...options, algorithm: 'PBKDF2/SHA-256', cost: 2000,
      counter: randomInt(500, 1201),
      expiresAt: new Date(Date.now() + 120000),
      data: { messageid: Date.now() * 1000 + randomInt(1000) },
    })
    return reply(200, challenge)
  }
  if (method !== 'POST') return reply(405)
  const type = event.headers?.['content-type'] ?? event.headers?.['Content-Type']
  if (!/^application\/json(?:;|$)/i.test(type ?? '')) return reply(415)
  if (typeof event.body !== 'string' || event.body.length > 65536) return reply(413)
  const raw = Buffer.from(event.body, event.isBase64Encoded ? 'base64' : 'utf8')
  if (raw.length > 49152) return reply(413)

  let item
  try {
    const data = JSON.parse(raw.toString())
    item = fields(data)
    if (!item) return reply(400)
    const { challenge, solution } = data
    const messageid = challenge?.parameters?.data?.messageid
    if (!Number.isSafeInteger(messageid) || !solution ||
        JSON.stringify([challenge, solution]).length > 4096 ||
        !(await verifySolution({ ...options, challenge, solution })).verified) {
      return reply(403)
    }
    item.messageid = messageid
    item.createdAt = new Date().toISOString()
  } catch {
    return reply(400)
  }

  try {
    await save(item)
  } catch (error) {
    if (error.name === 'ConditionalCheckFailedException') return reply(409)
    console.error('Contact write failed', error.name)
    return reply(503)
  }
  try {
    await notify(item)
  } catch (error) {
    console.error('Contact notification failed', item.messageid, error.name)
  }
  return reply(200, { ok: true, success: true })
}
