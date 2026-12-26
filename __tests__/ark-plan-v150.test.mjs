import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedArkModel } from './ark-history.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const plan = read('compute/coding-plans/volcengine-coding.json')
const direct = read('compute/providers/volcengine.json')
const catalog = read('compute/v2/catalog.json')
const access = catalog.accesses.find(a => a.id === plan.id)
const row = id => plan.models.find(m => m.modelName === id)

test('方舟个人版精简后保留既有下架记录，首选动态入口不套用固定窗口', () => {
  assert.equal(plan.baseUrl, 'https://ark.cn-beijing.volces.com/api/coding/v3')
  assert.equal(plan.models[0].modelName, 'ark-code-latest')
  const auto = access.models.find(m => m.apiModelId === 'ark-code-latest')
  assert.equal(auto.binding.kind, 'dynamic')
  assert.equal(auto.modelRef, null)
  assert.equal(row('ark-code-latest').contextWindow, undefined)
  for (const id of [
    'glm-4.7', 'kimi-k2.5', 'minimax-m2.5', 'glm-5.1', 'deepseek-v3.2', 'doubao-seed-code',
    'doubao-seed-2.0-code', 'doubao-seed-2.0-pro', 'kimi-k2.6', 'minimax-m2.7',
    'doubao-seed-2.1-turbo', 'doubao-seed-2.0-lite',
  ]) {
    assert.equal(row(id), undefined, id)
    assert.ok(plan.tombstones.includes(id), id)
  }
  for (const id of ['doubao-seed-2.1-turbo', 'doubao-seed-2.1-pro']) {
    assert.ok(direct.tombstones.includes(id))
    assert.ok(plan.tombstones.includes(id))
  }
  assert.equal(archivedArkModel('doubao-seed-2.1-pro').fields.contextWindow, 262144)
  assert.equal(archivedArkModel('doubao-seed-2.1-pro', 'coding-plans').fields.contextWindow, 1024000)
})

test('套餐短名不能命中旧 Seed 家族，跨渠道预算、音频及自动路由各自独立', () => {
  for (const id of ['doubao-seed-2.2-turbo', 'coze-2.2-turbo', 'doubao-seed-2.1-lite', 'deepseek-v4.1-flash-economy']) {
    const spec = read('compute/model-specs/volcengine.json').specs.find(s => s.id === id)
    assert.deepEqual(spec.match, { exact: [id] })
    assert.equal(spec.family, undefined)
    if (id === 'doubao-seed-2.2-turbo') {
      assert.deepEqual(spec.spec.capabilities, row(id).capabilities)
      assert.equal(spec.spec.contextWindow, undefined)
      assert.equal(spec.spec.maxOutputTokens, undefined)
    } else {
      assert.deepEqual(Object.keys(spec.spec), ['description'])
    }
  }
  for (const m of access.models) {
    const p = row(m.apiModelId)
    assert.deepEqual(m.billing, [])
    assert.equal(p.inputPrice, undefined)
    assert.equal(p.outputPrice, undefined)
    if (m.apiModelId === 'ark-code-latest') continue
    const spec = catalog.specs.find(s => s.modelRef === m.modelRef)
    assert.equal(spec.identity.canonicalModelId, m.apiModelId)
    const result = resolveEffectiveModel(spec, m, {
      publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.218',
      now: '2026-12-26T00:00:00Z', connection: access.connection,
    })
    assert.equal(result.eligibleForCall, true, m.apiModelId)
    assert.equal(result.eligibleForAutoRouting, false, m.apiModelId)
    assert.deepEqual(result.pendingOverrides, [])
    assert.deepEqual([result.facts.contextWindow, result.facts.maxOutputTokens], [p.contextWindow, p.maxOutputTokens])
  }
  assert.ok(archivedArkModel('coze-2.2-turbo', 'coding-plans').fields.capabilities.includes('audio_understanding'))
  assert.ok(!archivedArkModel('doubao-seed-evolving', 'coding-plans').fields.capabilities.includes('audio_understanding'))
  assert.equal(row('glm-5.4').maxOutputTokens, 128000)
  assert.equal(archivedArkModel('kimi-k3.2-flash', 'coding-plans').fields.contextWindow, 1048576)
})
