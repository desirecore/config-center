import { archivedModel } from './model-history.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const provider = name => read(`compute/providers/${name}.json`)
const access = name => catalog.accesses.find(a => a.metadata.sourceFile === `compute/providers/${name}.json`)
const model = (name, id) => provider(name).models.find(m => m.modelName === id)
const entry = (name, id) => access(name).models.find(m => m.apiModelId === id)
const spec = ref => catalog.specs.find(s => s.modelRef === ref)

test('OpenAI 已停服的三个原厂 ID 和日期快照退出直连，历史规格仍可识别', () => {
  for (const [id, snapshot] of [
    ['gpt-4.1-nano', 'gpt-4.1-nano-2025-04-14'],
    ['o3-mini', 'o3-mini-2025-01-31'],
    ['o4-mini', 'o4-mini-2025-04-16'],
  ]) {
    for (const key of [id, snapshot]) {
      assert.ok(provider('openai').tombstones.includes(key))
      assert.equal(model('openai', key), undefined)
      assert.equal(entry('openai', key), undefined)
    }
    const record = spec(`openai:${id}`)
    assert.equal(record.lifecycle.status, 'historical')
    assert.equal(record.metadata.recordedFacts.openaiApiShutdown.date, '2026-10-23')
    assert.deepEqual(record.metadata.recordedFacts.openaiApiShutdown.apiIds, [id, snapshot])
  }
  assert.ok(model('openai', 'gpt-5.4-nano'))
})

test('历史语音按字符计价，仍可用的转写按分钟计价，均不冒用 token 单价', () => {
  for (const [id, amount] of [['tts-1', 15], ['tts-1-hd', 30]]) {
    const { fields, record } = archivedModel('openai', id)
    assert.equal(fields['extra.pricePerMillionCharacters'], amount)
    assert.equal(record.pricing, 'USD：未声明 / 未声明')
    assert.ok(fields['extra.pricingNotes'].includes(String(amount)))
    assert.equal(entry('openai', id), undefined)
  }
  const charges = entry('openai', 'whisper-1').billing.filter(b => b.unit !== 'annotation')
  assert.deepEqual(charges.map(b => [b.currency, b.unit, b.amount]), [['USD', 'minute', 0.006]])
  const row = model('openai', 'whisper-1')
  assert.equal(row.inputPrice, undefined)
  assert.equal(row.outputPrice, undefined)
  assert.match(row.extra.pricingNotes, /分钟/)
})

test('较远的原厂退役日期仍按入口记录，不跨供应商影响托管型号', () => {
  const hosts = { openai: 'developers.openai.com', mistral: 'docs.mistral.ai', google: 'aistudio.google.com' }
  for (const [name, date, ids] of [
    ['openai', '2027-02-10', ['gpt-image-2']],
    ['openai', '2027-02-26', ['whisper-1']],
    ['openai', '2027-04-01', ['gpt-5.1', 'gpt-5.4-nano']],
    ['mistral', '2027-04-30', ['mistral-medium-3-5', 'mistral-medium-latest']],
    ['google', '2027-05-07', ['gemini-3.1-flash-lite']],
  ]) {
    for (const id of ids) {
      const row = entry(name, id)
      assert.equal(row.metadata.retirementNotice.date, date)
      assert.equal(new URL(row.metadata.retirementNotice.source).hostname, hosts[name])
      assert.ok(model(name, id).description.includes(date))
      assert.ok(!provider(name).tombstones?.includes(id))
    }
  }
  assert.equal(entry('mistral', 'mistral-large-latest').metadata.retirementNotice, undefined)
  assert.equal(entry('openrouter', 'mistralai/mistral-medium-3-5').metadata.retirementNotice, undefined)
})

test('OpenAI API 保留各型号的缓存读价和可用推理档位，5.2 Pro 限 Responses', () => {
  for (const [id, cached] of [
    ['gpt-4.1', 0.5], ['gpt-4.1-mini', 0.1], ['gpt-4o', 1.25], ['gpt-4o-mini', 0.075],
  ]) assert.equal(archivedModel('openai', id).fields['extra.cachedInputPrice'], cached)
  for (const [id, cached] of [
    ['gpt-5.1', 0.125], ['gpt-5.2', 0.175],
  ]) assert.equal(model('openai', id).extra.cachedInputPrice, cached)
  const pro = model('openai', 'gpt-5.2-pro')
  assert.equal(pro.extra.responsesOnly, true)
  assert.equal(pro.extra.apiFormatOverride, 'openai-responses')
  assert.deepEqual(pro.extra.reasoning.supportedEfforts, ['medium', 'high', 'xhigh'])
  for (const id of ['gpt-5.1', 'gpt-5.2']) {
    const row = model('openai', id)
    assert.ok(row.extra.reasoning.supportedEfforts.includes('none'))
    assert.equal(row.extra.reasoning.defaultEffort, undefined)
    assert.equal(row.extra.responsesOnly, undefined)
  }
})

test('Gemini 3.6 Flash 使用独立精确规格，直连价格与兼容转发分开', () => {
  const id = 'gemini-3.6-flash'
  const s = spec(`google:${id}`)
  const m = entry('google', id)
  assert.deepEqual(s.metadata.legacyIdentity.match, { exact: [id] })
  assert.equal(m.modelRef, s.modelRef)
  assert.equal(m.binding.kind, 'exact')
  assert.deepEqual([s.facts.maxInputTokens, s.facts.maxOutputTokens], [1048576, 65536])
  const resolved = resolveEffectiveModel(s, m, {
    connection: access('google').connection, publicationState: 'published', clientVersion: '10.0.218',
    requiredClientVersion: '0.0.0', now: '2026-12-26T00:00:00Z',
  })
  assert.equal(resolved.eligibleForCall, true)
  assert.equal(resolved.eligibleForAutoRouting, false)
  const row = model('google', id)
  assert.equal(row.defaultTemperature, undefined)
  assert.equal(row.defaultTopP, undefined)
  assert.equal(row.extra.samplingParametersDeprecated, true)
  assert.equal(row.extra.thinkingOnly, true)
  assert.deepEqual(row.extra.reasoning, { supportedEfforts: ['minimal', 'low', 'medium', 'high'], defaultEffort: 'medium' })
  for (const [alias, target] of [['gemini-3.5-flash', id], ['gemini-3.7-flash', 'gemini-3.8-flash']]) {
    assert.equal(spec(`google:${alias}`).metadata.recordedFacts.googleApiRedirect.target, target)
    const legacy = model('google', alias)
    assert.match(legacy.extra.pricingNotes, /历史快照/)
    assert.equal(legacy.inputPrice, undefined)
    assert.equal(legacy.outputPrice, undefined)
    assert.equal(legacy.extra.cachePricing, undefined)
    const direct = model('google', target)
    assert.deepEqual([direct.inputPrice, direct.outputPrice, direct.extra.cachePricing.inputCacheRead], [0.75, 3.75, 0.075])
    assert.match(direct.extra.pricingNotes, /2027-01-01/)
  }
})

test('Google 3.1 Flash-Lite 使用 Standard 缓存读和存储费率', () => {
  const row = model('google', 'gemini-3.1-flash-lite')
  assert.deepEqual([row.inputPrice, row.extra.audioInputPrice, row.outputPrice], [0.25, 0.5, 1.5])
  assert.deepEqual(row.extra.cachePricing, {
    inputCacheRead: 0.025, audioInputCacheRead: 0.05, storagePerMillionTokensPerHour: 1,
  })
})
