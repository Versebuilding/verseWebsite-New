import test from 'node:test'
import assert from 'node:assert/strict'
import { randomBytes } from 'node:crypto'
import { solveChallenge } from 'altcha-lib'
import { deriveKey } from 'altcha-lib/algorithms/web/pbkdf2'
import { contact } from './contact.mjs'

test('browser proof, validation, conditional write and notification', async () => {
  const rows = new Map()
  let emails = 0
  let writes = 0
  const services = {
    secret: randomBytes(32).toString('hex'),
    save(item) {
      writes++
      if (rows.has(item.messageid)) throw { name: 'ConditionalCheckFailedException' }
      rows.set(item.messageid, item)
    },
    notify() { emails++ },
  }
  const challenge = JSON.parse((await contact({ httpMethod: 'GET' }, services)).body)
  const solution = await solveChallenge({ challenge, deriveKey })
  assert.ok(solution)
  const data = { email: 'a@example.org', message: 'Hi', intent: 'project', category: 'Arts',
    elapsed: 2400, company: '', challenge, solution, extra: 'ignored' }
  const post = overrides => contact({
    requestContext: { http: { method: 'POST' } },
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ ...data, ...overrides }),
  }, services)
  for (const bad of [{ company: 'bot' }, { elapsed: 1 }, { message: ' ' },
    { name: 'a\nb' }, { email: 'x' }, { message: 'a'.repeat(5001) }]) {
    assert.equal((await post(bad)).statusCode, 400)
  }
  assert.equal((await post({ solution: null })).statusCode, 403)
  assert.equal((await post({ solution: { ...solution, counter: solution.counter + 1 } })).statusCode, 403)
  const altered = structuredClone(challenge)
  altered.parameters.data.messageid++
  assert.equal((await post({ challenge: altered })).statusCode, 403)
  assert.equal(writes, 0)
  assert.equal((await post()).statusCode, 200)
  assert.equal((await post({ message: 'replay' })).statusCode, 409)
  assert.equal(emails, 1)
  const row = rows.get(challenge.parameters.data.messageid)
  assert.equal(row.category, 'Arts')
  assert.equal(row.message, 'Hi')
  assert.equal(row.extra, undefined)
  assert.equal(row.solution, undefined)
})
