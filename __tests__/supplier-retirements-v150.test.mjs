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
  assert.ok(model('openai', 'gpt-6-luna'))
})

test('历史语音和转写保留原计价单位', () => {
  for (const [id, amount] of [['tts-1', 15], ['tts-1-hd', 30]]) {
    const { fields, record } = archivedModel('openai', id)
    assert.equal(fields['extra.pricePerMillionCharacters'], amount)
    assert.equal(record.pricing, 'USD：未声明 / 未声明')
    assert.ok(fields['extra.pricingNotes'].includes(String(amount)))
    assert.equal(entry('openai', id), undefined)
  }
  const whisper = archivedModel('openai', 'whisper-1')
  assert.equal(whisper.record.pricing, 'USD：未声明 / 未声明')
  assert.match(whisper.fields['extra.pricingNotes'], /每分钟 0\.006 美元/)
})

test('明确公告停服的原厂与聚合入口按精确 ID 清退', () => {
  const openaiSource = 'https://developers.openai.com/api/docs/deprecations.md'
  for (const [id, date, snapshot] of [
    ['gpt-image-2', '2027-02-10', 'gpt-image-2-2026-04-21'],
    ['whisper-1', '2027-02-26'],
    ['gpt-5.1', '2027-04-01', 'gpt-5.1-2025-11-13'],
    ['gpt-5.4-nano', '2027-04-01', 'gpt-5.4-nano-2026-03-17'],
  ]) {
    for (const key of [id, snapshot].filter(Boolean)) {
      assert.equal(entry('openai', key), undefined)
      assert.ok(provider('openai').tombstones.includes(key))
    }
    const record = spec(`openai:${id}`)
    assert.equal(record.lifecycle.status, 'historical')
    const withdrawal = record.metadata.recordedFacts.presetWithdrawal
    assert.equal(withdrawal.serviceEnds, date)
    assert.equal(withdrawal.source, openaiSource)
  }
  for (const id of ['mistral-medium-3-5', 'mistral-medium-latest', 'mistral-medium-3-5-26-04', 'mistral-medium-3.5']) {
    assert.equal(entry('mistral', id), undefined)
    assert.ok(provider('mistral').tombstones.includes(id))
  }
  const medium = spec('mistral:mistral-medium-3.5')
  assert.equal(medium.lifecycle.status, 'historical')
  assert.equal(medium.metadata.recordedFacts.presetWithdrawal.serviceEnds, '2027-04-30')
  const hosted = 'mistralai/mistral-medium-3-5'
  assert.equal(entry('openrouter', hosted), undefined)
  assert.ok(provider('openrouter').tombstones.includes(hosted))
  assert.ok(entry('mistral', 'mistral-large-latest'))

  const fast = read('compute/service-map.json').fast
  assert.deepEqual(fast, { providerId: 'provider-openai-001', modelName: 'gpt-6-luna' })
  assert.ok(model('openai', fast.modelName).serviceType.includes('fast'))
  const lite = 'gemini-3.1-flash-lite'
  assert.equal(entry('google', lite).metadata.retirementNotice, undefined)
  assert.match(model('google', lite).description, /最早可能.*2027-05-07|2027-05-07.*最早可能/)
})

test('OpenAI API 保留各型号的缓存读价和可用推理档位，5.2 Pro 限 Responses', () => {
  for (const [id, cached] of [
    ['gpt-4.1', 0.5], ['gpt-4.1-mini', 0.1], ['gpt-4o', 1.25], ['gpt-4o-mini', 0.075],
  ]) assert.equal(archivedModel('openai', id).fields['extra.cachedInputPrice'], cached)
  const historical = archivedModel('openai', 'gpt-5.1').fields
  assert.equal(historical['extra.cachedInputPrice'], 0.125)
  assert.ok(historical['extra.reasoning'].supportedEfforts.includes('none'))
  assert.equal(historical['extra.reasoning'].defaultEffort, undefined)
  assert.equal(historical['extra.responsesOnly'], undefined)
  const gpt52 = model('openai', 'gpt-5.2').extra
  assert.equal(gpt52.cachedInputPrice, 0.175)
  assert.ok(gpt52.reasoning.supportedEfforts.includes('none'))
  assert.equal(gpt52.reasoning.defaultEffort, undefined)
  assert.equal(gpt52.responsesOnly, undefined)
  const pro = model('openai', 'gpt-5.2-pro')
  assert.equal(pro.extra.responsesOnly, true)
  assert.equal(pro.extra.apiFormatOverride, 'openai-responses')
  assert.deepEqual(pro.extra.reasoning.supportedEfforts, ['medium', 'high', 'xhigh'])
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
