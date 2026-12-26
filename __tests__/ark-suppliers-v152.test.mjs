import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseSourcePage } from '../scripts/validate-sources.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const json = path => JSON.parse(read(path))
const catalog = json('compute/v2/catalog.json')
const original = json('compute/providers/volcengine.json')
const plan = json('compute/coding-plans/volcengine-coding.json')
const specs = json('compute/model-specs/volcengine.json').specs
const row = (cfg, id) => cfg.models.find(m => m.modelName === id)
const records = id => parseSourcePage(read(`docs/model-sources/providers/volcengine/models/${id}.md`)).records

function resolve(cfg, id) {
  const provider = catalog.accesses.find(a => a.id === cfg.id)
  const model = provider.models.find(m => m.apiModelId === id)
  return resolveEffectiveModel(catalog.specs.find(s => s.modelRef === model.modelRef), model, {
    publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.225',
    connection: provider.connection, now: '2026-12-26T00:00:00Z',
  })
}

test('Seed 2.0 Lite 与 Mini 按量请求显式指定 LTS，旧版本不继承新版规格', () => {
  for (const [variant, input, output] of [['lite', 0.6, 3.6], ['mini', 0.2, 2]]) {
    const id = `doubao-seed-2.0-${variant}`
    const actual = `doubao-seed-2-0-${variant}-260428`
    const old = `doubao-seed-2-0-${variant}-260215`
    const pinned = specs.find(s => s.id === id)
    assert.deepEqual(pinned.match, { exact: [id, actual] })
    assert.equal(pinned.family, undefined)
    assert.equal(pinned.spec.maxInputTokens, undefined)
    const result = resolve(original, id)
    assert.equal(result.apiModelId, actual)
    assert.equal(result.eligibleForCall, true)
    assert.equal(result.eligibleForAutoRouting, false)
    assert.deepEqual(result.pendingOverrides, [])
    assert.deepEqual([result.facts.contextWindow, result.facts.maxInputTokens, result.facts.maxOutputTokens],
      [262144, 229376, 131072])
    const legacy = row(original, id)
    assert.equal(legacy.apiModelId, actual)
    assert.deepEqual([legacy.contextWindow, legacy.maxOutputTokens], [262144, 131072])
    assert.deepEqual([legacy.inputPrice, legacy.outputPrice], [input, output])
    const historical = specs.find(s => s.id === old)
    assert.deepEqual(historical.match, { exact: [old] })
    assert.deepEqual(Object.keys(historical.spec), ['description'])
    assert.equal(catalog.specs.find(s => s.modelRef === `volcengine:${old}`).lifecycle.status, 'historical')
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.apiModelId === old)))
  }
  const mini = resolve(plan, 'doubao-seed-2.0-mini')
  assert.equal(mini.apiModelId, 'doubao-seed-2.0-mini')
  assert.equal(mini.facts.maxInputTokens, undefined)
  assert.deepEqual([mini.facts.contextWindow, mini.facts.maxOutputTokens], [262144, 131072])
})

test('个人版预算受套餐和工具配置约束，动态 Auto 不静态指定限制', () => {
  for (const [id, context, output] of [
    ['doubao-seed-2.1-pro', 1024000, 256000], ['glm-5.4', 1000000, 128000],
    ['deepseek-v4.1-flash-1214', 1000000, 384000], ['deepseek-v4.1-flash-economy', 1024000, 384000],
    ['kimi-k3.1-pro', 1024000, 1024000], ['kimi-k3.2-flash', 1048576, 1024000],
    ['ark-code-latest', undefined, undefined],
  ]) {
    const model = row(plan, id)
    assert.deepEqual([model.contextWindow, model.maxOutputTokens], [context, output], id)
    const result = resolve(plan, id)
    assert.equal(result.apiModelId, id)
    assert.equal(result.eligibleForAutoRouting, false)
    assert.deepEqual(result.billing, [])
  }
  const pro = catalog.accesses.find(a => a.id === plan.id).models.find(m => m.apiModelId === 'doubao-seed-2.1-pro')
  assert.match(pro.overrides.contextWindow.evidence, /coding-plan-personal-plan-overview/)
})

test('四个未适配入口对旧客户端隐藏，候选目录禁止以普通对话请求调用', () => {
  for (const id of ['volc-mega-tts-clone', 'volc-realtime-voice', 'volc-simultaneous', 'volc-translation']) {
    const model = row(original, id)
    assert.equal(model.extra.deprecated, true)
    assert.ok(model.extra.deprecationNotice)
    assert.equal(model.apiModelId, undefined)
    assert.ok(!original.tombstones?.includes(id))
    const result = resolve(original, id)
    assert.equal(result.eligibleForCall, false)
    assert.equal(result.selectable, false)
    assert.ok(result.blockedReasons.includes('unsupported-adapter'))
  }
})

test('产品展示名、其他渠道的示例和鉴权错误不能证明按量短名及费率', () => {
  for (const id of ['doubao-seed-1.6-flash', 'doubao-seed-1.8', 'deepseek-v3.2', 'doubao-embedding']) {
    const record = records(id).find(r => r.config === 'compute/providers/volcengine.json')
    assert.equal(record.status, 'pending')
    assert.deepEqual(record.fieldSources, [])
  }
  const vector = records('doubao-embedding-large').find(r => r.config === 'compute/providers/volcengine.json')
  assert.deepEqual(vector.fieldSources.map(f => [f.field, f.source]), [['modelName', 'ark-sdk-node-v152']])
})
