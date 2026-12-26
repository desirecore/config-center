import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const google = read('compute/providers/google.json')
const spec = id => catalog.specs.find(s => s.modelRef === `google:${id}`)

test('Helium 直连采用单次输出上限和 Standard 价格，推理档位受原生适配器限制', () => {
  const helium = spec('gemini-helium')
  assert.deepEqual(helium.metadata.legacyIdentity.match.exact, ['gemini-helium', 'google/gemini-helium'])
  assert.deepEqual(helium.routing.reasoning.supportedModes, ['auto', 'minimal', 'low', 'medium', 'high', 'xhigh'])
  const access = catalog.accesses.find(a => a.id === google.id)
  const model = access.models.find(m => m.apiModelId === 'gemini-helium')
  assert.equal(model.binding.kind, 'exact')
  const result = resolveEffectiveModel(helium, model, {
    connection: access.connection, publicationState: 'published',
    requiredClientVersion: '0.0.0', clientVersion: '10.0.218', now: '2026-12-26T00:00:00Z',
  })
  assert.equal(result.eligibleForCall, true)
  assert.equal(result.eligibleForAutoRouting, false)
  const row = google.models.find(m => m.modelName === model.apiModelId)
  assert.deepEqual([row.contextWindow, row.maxOutputTokens], [1048576, 65536])
  assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cachedInputPrice], [1.5, 7.5, 0.075])
  assert.deepEqual(row.extra.reasoning, { supportedEfforts: ['minimal', 'low', 'medium', 'high'], defaultEffort: 'high' })
  assert.equal(row.extra.thinkingOnly, true)
  assert.equal(row.extra.samplingParametersDeprecated, true)
  assert.equal(row.defaultTemperature, undefined)
  assert.equal(row.defaultTopP, undefined)
})

test('Google 专用接口仅登记规格，独立输入、零输出和未知窗口分别保留', () => {
  for (const [id, service, input, output] of [
    ['gemini-live-1', 'omni', 131072, 65536],
    ['gemini-live-duplex-1', 'omni', undefined, undefined],
    ['gemini-decision-2', 'decision', 262144, 0],
    ['lyria-4', 'music_gen', 1048576, 65536],
  ]) {
    const entry = spec(id)
    assert.deepEqual(entry.metadata.legacyIdentity.match, { exact: [id] })
    assert.deepEqual(entry.facts.serviceType, [service])
    assert.equal(entry.facts.contextWindow, undefined)
    assert.equal(entry.facts.maxInputTokens, input)
    assert.equal(entry.facts.maxOutputTokens, output)
    assert.ok(catalog.accesses.every(a => a.models.every(m => m.modelRef !== entry.modelRef)), id)
  }
})

test('Flash 原生接入省略弃用的采样默认值，思考默认值与转发目标准确', () => {
  for (const [id, defaultEffort, target] of [
    ['gemini-3.5-flash', 'medium', 'gemini-3.6-flash'],
    ['gemini-3.5-flash-lite', 'minimal'],
    ['gemini-3.7-flash', 'medium', 'gemini-3.8-flash'],
    ['gemini-3.8-flash', 'medium'],
  ]) {
    const entry = spec(id)
    const row = google.models.find(m => m.modelName === id)
    for (const obj of [row, entry.facts]) {
      assert.equal(obj.defaultTemperature, undefined, id)
      assert.equal(obj.defaultTopP, undefined, id)
      assert.equal((obj.extra ?? obj.constraints).samplingParametersDeprecated, true, id)
      assert.equal((obj.extra ?? obj.constraints).thinkingOnly, true, id)
    }
    assert.equal(row.extra.reasoning.defaultEffort, defaultEffort, id)
    assert.equal(row.extra.reasoning.supportedEfforts.includes('minimal'), id.startsWith('gemini-3.5-'), id)
    if (entry.routing.reasoning) assert.equal(entry.routing.reasoning.defaultMode, defaultEffort, id)
    assert.equal(entry.metadata.recordedFacts?.googleApiRedirect?.target, target, id)
  }
})
