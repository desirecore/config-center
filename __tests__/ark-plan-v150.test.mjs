import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const plan = read('compute/coding-plans/volcengine-coding.json')
const direct = read('compute/providers/volcengine.json')
const catalog = read('compute/v2/catalog.json')
const access = catalog.accesses.find(a => a.id === plan.id)
const row = id => plan.models.find(m => m.modelName === id)

test('方舟个人版只清退已过正式下线日的套餐预设，保留首选及动态入口', () => {
  assert.equal(plan.baseUrl, 'https://ark.cn-beijing.volces.com/api/coding/v3')
  assert.equal(plan.models[0].modelName, 'doubao-seed-2.1-pro')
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
  assert.ok(direct.models.some(m => m.modelName === 'doubao-seed-2.1-turbo'))
  assert.equal(direct.models.find(m => m.modelName === 'doubao-seed-2.1-pro').contextWindow, 262144)
  assert.equal(row('doubao-seed-2.1-pro').contextWindow, 1024000)
})

test('套餐短名不能命中旧 Seed 家族，跨渠道预算、音频及自动路由各自独立', () => {
  for (const id of ['doubao-seed-2.2-turbo', 'coze-2.2-turbo', 'doubao-seed-2.1-lite', 'deepseek-v4.1-flash-economy']) {
    const spec = read('compute/model-specs/volcengine.json').specs.find(s => s.id === id)
    assert.deepEqual(spec.match, { exact: [id] })
    assert.deepEqual(Object.keys(spec.spec), ['description'])
    assert.equal(spec.family, undefined)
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
  assert.ok(row('coze-2.2-turbo').capabilities.includes('audio_understanding'))
  assert.ok(!row('doubao-seed-evolving').capabilities.includes('audio_understanding'))
  assert.equal(row('glm-5.4').maxOutputTokens, 128000)
  assert.equal(row('kimi-k3.2-flash').contextWindow, 1048576)
})
