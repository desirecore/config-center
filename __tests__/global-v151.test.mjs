import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const provider = name => read(`compute/providers/${name}.json`)
const model = (name, id) => provider(name).models.find(row => row.modelName === id)
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
function effective(name, id) {
  const access = catalog.accesses.find(a => a.id === provider(name).id)
  const row = access.models.find(m => m.apiModelId === id)
  return resolveEffectiveModel(spec(row.modelRef), row, {
    connection: access.connection, publicationState: 'published', requiredClientVersion: '0.0.0',
    clientVersion: '10.0.229', now: '2026-12-26T00:00:00Z',
  })
}

test('Stability 旧接入保留凭据归属，清退图像型号，不改派至音频端点', () => {
  const old = provider('stability')
  assert.equal(old.id, 'provider-stability-001')
  assert.equal(old.baseUrl, 'https://api.stability.ai/v2beta')
  assert.equal(old.apiKeyRef, 'stability')
  assert.deepEqual(old.services, [])
  assert.deepEqual(old.models, [])
  for (const id of ['stable-diffusion-3.5-large', 'sd3.5-large', 'sd3-large']) assert.ok(old.tombstones.includes(id))
  const audio = spec('stability:stable-audio-3.0')
  assert.ok(audio.metadata.legacyIdentity.match.exact.includes('stable-audio-3'))
  assert.ok(catalog.accesses.every(a => a.models.every(m => m.modelRef !== audio.modelRef)))
})

test('Gemini 3.1 正式、预览与图像身份分离，独立输入不替代总窗口', () => {
  const id = 'gemini-3.1-flash-lite'
  const stable = spec(`google:${id}`)
  assert.deepEqual(stable.metadata.legacyIdentity.match, { exact: [id] })
  assert.equal(stable.metadata.legacyIdentity.family, undefined)
  assert.equal(stable.facts.maxInputTokens, 1048576)
  assert.equal(stable.facts.contextWindow, undefined)
  const direct = effective('google', id)
  assert.equal(direct.identity.canonicalModelId, id)
  assert.equal(direct.eligibleForCall, true)
  assert.equal(direct.eligibleForAutoRouting, false)
  assert.equal(direct.request.reasoning.defaultEffort, 'minimal')
  assert.ok(!direct.facts.capabilities.includes('image_generation'))
  const preview = spec(`google:${id}-preview`)
  assert.equal(preview.lifecycle.status, 'historical')
  assert.equal(preview.metadata.legacyIdentity.match.patterns, undefined)
  for (const variant of ['gemini-3.1-flash-image', 'gemini-3.1-pro-preview']) {
    assert.equal(spec(`google:${variant}`).metadata.legacyIdentity.family, variant)
  }
  for (const [variant, input, output] of [
    ['gemini-3.1-flash-image', 131072, 32768], ['gemini-3.1-flash-lite-image', 65536, 4096],
    ['gemini-3.8-live', 131072, 65536], ['gemini-3.8-live-extended-thinking', 131072, 65536],
    ['gemini-3.8-flash-lite-tts', 8192, 16384],
  ]) {
    const facts = spec(`google:${variant}`).facts
    assert.deepEqual([facts.maxInputTokens, facts.maxOutputTokens, facts.contextWindow], [input, output, undefined])
  }
  assert.equal(spec('google:gemini-3.5-transcribe-live').facts.maxOutputTokens, undefined)
})

test('Cloud 区域预测 ID 不作为 Gemini Developer API 的嵌入预设', () => {
  assert.ok(provider('google').tombstones.includes('text-embedding-005'))
  assert.equal(model('google', 'text-embedding-005'), undefined)
  assert.ok(model('google', 'gemini-embedding-2'))
  assert.equal(spec('google:text-embedding-005').facts.maxInputTokens, 2048)
})

test('Codex 订阅采用自身默认窗口和支持的推理档，不扩大到原厂 API 预算', () => {
  for (const [id, window, effort] of [
    ['gpt-5.6-luna', 272000, 'medium'], ['gpt-6-astra', 272000, 'low'],
    ['gpt-6-luna', 272000, 'medium'], ['gpt-6-sol', 272000, 'medium'],
    ['gpt-6.1-terra', 500000, 'low'], ['gpt-6.1-sol', 500000, 'low'],
  ]) {
    const codex = effective('openai-codex', id)
    assert.equal(codex.facts.contextWindow, window)
    assert.equal(codex.facts.maxInputTokens, null)
    assert.equal(codex.request.reasoning.defaultEffort, effort)
    assert.ok(!codex.request.reasoning.supportedEfforts.includes('ultra'))
    assert.deepEqual(codex.billing, [])
    assert.equal(model('openai-codex', id).contextWindow, window)
    assert.equal(spec(`openai:${id}`).facts.contextWindow, 1050000)
  }
  assert.equal(spec('openai:gpt-5.3-codex-spark').routing.eligibleForAgent, false)
  assert.equal(spec('openai:gpt-oss-120b').facts.maxOutputTokens, 131072)
})

test('Sonar 转发仅保留兼容路径，不宣称固定模型费率', () => {
  assert.equal(provider('perplexity').baseUrl, 'https://api.perplexity.ai')
  for (const id of ['sonar', 'sonar-pro', 'sonar-reasoning-pro']) {
    const row = model('perplexity', id)
    assert.equal(row.inputPrice, undefined)
    assert.equal(row.outputPrice, undefined)
    assert.equal(row.extra.requestPricingPer1k, undefined)
    assert.match(row.extra.pricingNotes, /转发/)
    assert.deepEqual(effective('perplexity', id).billing.map(b => b.unit), ['annotation'])
  }
})

test('Claude 历史窗口与可用型号独立，Cohere 的原生规格不扩大兼容端点能力', () => {
  assert.equal(spec('anthropic:claude-sonnet-4-5').lifecycle.status, 'historical')
  assert.equal(spec('anthropic:claude-sonnet-4-5').facts.contextWindow, 200000)
  assert.equal(spec('anthropic:claude-sonnet-4-6').facts.maxOutputTokens, 128000)
  for (const name of ['north-small-translate', 'north-mini-code']) {
    assert.ok(spec(`cohere:${name}-1-0`).metadata.legacyIdentity.match.exact.includes(`${name}-1.0`))
  }
  for (const id of ['rerank-v4.0-pro', 'rerank-v4.0-fast']) {
    assert.equal(spec(`cohere:${id}`).facts.contextWindow, 32000)
    assert.equal(model('cohere', id), undefined)
  }
})
