import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const provider = read('compute/providers/openrouter.json')
const access = catalog.accesses.find(a => a.id === provider.id)
const model = id => provider.models.find(m => m.modelName === id)

test('OpenRouter 新增端点仅可手选，限制与推理档位保留平台差异', () => {
  const cases = [
    ['moonshotai/kimi-k3.2-flash', 'moonshot:kimi-k3.2-flash', 1048576, 943718, 'max'],
    ['tencent/hy4.1-flash', 'tencent:hy4-flash', 1048576, 65536, 'high'],
    ['anthropic/claude-opus-5.6', 'anthropic:claude-opus-5-6', 1000000, 128000, 'medium'],
    ['anthropic/claude-sonnet-5.6', 'anthropic:claude-sonnet-5-6', 1000000, 128000, 'medium'],
    ['google/gemini-helium', 'google:gemini-helium', 1048576, 65536, 'medium'],
    ['mistralai/mistral-5-flash', 'mistral:mistral-5-flash', 1048576, 262144, 'high'],
    ['mistralai/mistral-5-nano', 'mistral:mistral-5-nano', 1048576, 262144, 'high'],
    ['deepseek/deepseek-v4.1-flash-1214', 'deepseek:deepseek-v4.1-flash-1214', 524288, 32768, 'high'],
  ]
  for (const [id, ref, window, maxOutput, effort] of cases) {
    const spec = catalog.specs.find(s => s.modelRef === ref)
    const entry = access.models.find(m => m.apiModelId === id)
    assert.ok(spec.metadata.legacyIdentity.match.exact.includes(id), id)
    assert.equal(entry.modelRef, ref)
    assert.equal(entry.binding.kind, 'exact')
    const result = resolveEffectiveModel(spec, entry, {
      publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.218',
      now: '2026-12-26T00:00:00Z', connection: access.connection,
    })
    assert.equal(result.eligibleForCall, true, id)
    assert.equal(result.eligibleForAutoRouting, false, id)
    assert.deepEqual(result.pendingOverrides, [], id)
    assert.deepEqual([result.facts.contextWindow, result.facts.maxOutputTokens], [window, maxOutput], id)
    const row = model(id)
    assert.deepEqual([row.contextWindow, row.maxOutputTokens], [window, maxOutput], id)
    assert.deepEqual(row.extra.reasoning, result.request.reasoning, id)
    assert.equal(row.extra.reasoning.defaultEffort, effort, id)
    for (const [key, value] of Object.entries(result.facts.constraints)) assert.equal(row.extra[key], value, id)
    assert.equal(row.extra.adaptiveThinking, undefined, id)
  }
})

test('Mistral 与腾讯保留原厂预算，托管入口独立计费', () => {
  for (const [variant, input, output, cached] of [['flash', 0.084, 0.24, 0.01], ['nano', 0.042, 0.12, 0.005]]) {
    const id = `mistral-5-${variant}`
    const spec = catalog.specs.find(s => s.modelRef === `mistral:${id}`)
    assert.deepEqual([spec.facts.contextWindow, spec.facts.maxOutputTokens], [1000000, 256000])
    assert.ok(!read('compute/providers/mistral.json').models.some(m => m.modelName === id))
    const row = model(`mistralai/${id}`)
    assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cachedInputPrice], [input, output, cached])
  }
  const hy = catalog.specs.find(s => s.modelRef === 'tencent:hy4-flash')
  assert.deepEqual([hy.facts.contextWindow, hy.facts.maxInputTokens, hy.facts.maxOutputTokens], [1000000, 960000, 64000])
  assert.equal(model('tencent/hy4-preview'), undefined)
  assert.ok(provider.tombstones.includes('tencent/hy4-preview'))
  assert.ok(model('tencent/hy4'))
})

test('动态价格、未报价的缓存与正常费率分别处理', () => {
  const auto = model('openrouter/auto')
  assert.equal(auto.maxOutputTokens, 65536)
  assert.equal(auto.inputPrice, undefined)
  assert.equal(auto.outputPrice, undefined)
  assert.equal(model('qwen/qwen4-35b-a3b').extra.cachedInputPrice, undefined)
  for (const id of ['google/gemini-4-argon', 'google/gemini-4-carbon']) {
    const row = model(id)
    assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cachedInputPrice], [4, 20, 0.2])
  }
  for (const [name, cached, write] of [['opus', 0.2, 5], ['sonnet', 0.1, 2.5]]) {
    const row = model(`anthropic/claude-${name}-5.6`)
    assert.deepEqual([row.extra.cachedInputPrice, row.extra.cacheWritePrice], [cached, write])
    assert.equal(row.extra.forcedToolChoiceUnsupported, true)
  }
})
