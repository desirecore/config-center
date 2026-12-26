import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const provider = name => read(`compute/providers/${name}.json`)
const model = (name, id) => provider(name).models.find(row => row.modelName === id)
const spec = (name, id) => read(`compute/model-specs/${name}.json`).specs.find(row => row.id === id)

test('Claude 5.6 精确匹配，直连和订阅等待多轮思考回放验收', () => {
  for (const family of ['opus', 'sonnet']) {
    const id = `claude-${family}-5-6`
    const row = spec('anthropic', id)
    assert.deepEqual(row.match, { exact: [id, `anthropic/claude-${family}-5.6`] })
    assert.deepEqual([row.spec.contextWindow, row.spec.maxOutputTokens], [1000000, 128000])
    assert.deepEqual(row.spec.extra, {
      adaptiveThinking: true, thinkingOnly: true,
      samplingParametersDeprecated: true, forcedToolChoiceUnsupported: true,
    })
    assert.deepEqual(row.routing.reasoning, {
      supportedModes: ['auto', 'low', 'medium', 'high', 'xhigh', 'max'], defaultMode: 'medium',
    })
    assert.equal(row.routing.eligibleForAgent, false)
    for (const name of ['anthropic', 'anthropic-claude']) assert.equal(model(name, id), undefined)
  }
  assert.deepEqual(model('anthropic', 'claude-sonnet-5-5').extra.cachePricing, {
    write5m: 2.5, write1h: 4, read: 0.1,
  })
  assert.equal(model('anthropic-claude', 'claude-sonnet-5-5').extra.cachePricing, undefined)
})

test('Codex 通用预置仅撤下 5.6 Sol 和 Terra，保留共享规格、Luna 和替代型号', () => {
  for (const id of ['gpt-5.6-sol', 'gpt-5.6-terra']) {
    assert.equal(model('openai-codex', id), undefined)
    assert.ok(provider('openai-codex').tombstones.includes(id))
    assert.ok(!provider('openai').tombstones.includes(id))
    assert.ok(spec('openai', id))
  }
  for (const id of ['gpt-5.6-luna', 'gpt-6.2-sol', 'gpt-6.1-terra']) assert.ok(model('openai-codex', id))
})

test('OpenAI 受限型号与 Live 会话只记录独立规格，保留未知限制', () => {
  const cyber = read('catalog/v2/catalog.json').specs.find(row => row.modelRef === 'openai:gpt-6.2-cyber')
  const { contextWindow, maxInputTokens, maxOutputTokens } = cyber.facts
  assert.deepEqual([contextWindow, maxInputTokens, maxOutputTokens], [1050000, 922000, 128000])
  const live = spec('openai', 'gpt-live-1.2').spec
  assert.ok(live.capabilities.includes('video_understanding'))
  assert.equal(live.contextWindow, undefined)
  assert.equal(live.maxOutputTokens, undefined)
  for (const id of ['gpt-6.2-cyber', 'gpt-live-1.2']) {
    assert.equal(spec('openai', id).routing, undefined)
    for (const name of ['openai', 'openai-codex']) assert.equal(model(name, id), undefined)
  }
})

test('xAI 移除 Grok Build，修正 4.20 窗口并按 200000 token 起全量切换阶梯价', () => {
  assert.ok(provider('xai').tombstones.includes('grok-build-0.1'))
  assert.equal(model('xai', 'grok-build-0.1'), undefined)
  const fixed = 'grok-4.20-0309-reasoning'
  assert.equal(spec('xai', fixed).spec.contextWindow, 1000000)
  assert.equal(model('xai', fixed).contextWindow, 1000000)
  for (const id of ['grok-4.7', 'grok-4.3', fixed]) {
    const { contextWindow, inputPrice, outputPrice, extra } = model('xai', id)
    const { cachedInputPrice, pricingTiers } = extra
    assert.deepEqual(pricingTiers, [
      { maxInputTokens: 199999, inputPrice, outputPrice, cacheReadPrice: cachedInputPrice },
      { maxInputTokens: contextWindow, inputPrice: inputPrice * 2, outputPrice: outputPrice * 2, cacheReadPrice: cachedInputPrice * 2 },
    ])
  }
})
