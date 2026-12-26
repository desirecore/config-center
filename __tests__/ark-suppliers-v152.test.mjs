import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedArkModel } from './ark-history.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const json = path => JSON.parse(read(path))
const catalog = json('compute/v2/catalog.json')
const original = json('compute/providers/volcengine.json')
const plan = json('compute/coding-plans/volcengine-coding.json')
const specs = json('compute/model-specs/volcengine.json').specs
const row = (cfg, id) => cfg.models.find(m => m.modelName === id)

function resolve(cfg, id) {
  const provider = catalog.accesses.find(a => a.id === cfg.id)
  const model = provider.models.find(m => m.apiModelId === id)
  return resolveEffectiveModel(catalog.specs.find(s => s.modelRef === model.modelRef), model, {
    publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.225',
    connection: provider.connection, now: '2026-12-26T00:00:00Z',
  })
}

test('Seed 2.0 Lite 与 Mini 撤下固定请求 ID，LTS 和旧版保留独立精确匹配', () => {
  for (const [variant, input, output] of [['lite', 0.6, 3.6], ['mini', 0.2, 2]]) {
    const id = `doubao-seed-2.0-${variant}`
    const actual = `doubao-seed-2-0-${variant}-260428`
    const old = `doubao-seed-2-0-${variant}-260215`
    const pinned = specs.find(s => s.id === id)
    assert.deepEqual(pinned.match, { exact: [id, actual] })
    assert.equal(pinned.family, undefined)
    assert.equal(pinned.spec.maxInputTokens, undefined)
    const legacy = archivedArkModel(id).fields
    for (const name of [id, actual, old]) {
      assert.equal(row(original, name), undefined)
      assert.ok(original.tombstones.includes(name), name)
    }
    assert.equal(legacy.apiModelId, actual)
    assert.deepEqual([legacy.contextWindow, legacy.maxOutputTokens], [262144, 131072])
    assert.deepEqual([legacy.inputPrice, legacy.outputPrice], [input, output])
    const historical = specs.find(s => s.id === old)
    assert.deepEqual(historical.match, { exact: [old] })
    assert.deepEqual(Object.keys(historical.spec), ['description'])
    assert.equal(catalog.specs.find(s => s.modelRef === `volcengine:${old}`).lifecycle.status, 'historical')
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.apiModelId === old)))
  }
  const mini = archivedArkModel('doubao-seed-2.0-mini', 'coding-plans').fields
  assert.equal(mini.apiModelId, undefined)
  assert.equal(mini.maxInputTokens, undefined)
  assert.deepEqual([mini.contextWindow, mini.maxOutputTokens], [262144, 131072])
})

test('个人版预算与工具配置区分当前和已撤下型号，Auto 不静态指定限制', () => {
  for (const [id, context, output] of [
    ['doubao-seed-2.2-turbo', 1024000, 256000], ['glm-5.4', 1000000, 128000],
    ['deepseek-v4.1-flash-1214', 1000000, 384000], ['ark-code-latest', undefined, undefined],
  ]) {
    const model = row(plan, id)
    assert.deepEqual([model.contextWindow, model.maxOutputTokens], [context, output], id)
    const result = resolve(plan, id)
    assert.equal(result.apiModelId, id)
    assert.equal(result.eligibleForCall, true)
    assert.equal(result.eligibleForAutoRouting, false)
    assert.deepEqual(result.billing, [])
  }
  for (const [id, context, output] of [
    ['doubao-seed-2.1-pro', 1024000, 256000], ['deepseek-v4.1-flash-economy', 1024000, 384000],
    ['kimi-k3.1-pro', 1024000, 1024000], ['kimi-k3.2-flash', 1048576, 1024000],
  ]) {
    const { fields } = archivedArkModel(id, 'coding-plans')
    assert.deepEqual([fields.contextWindow, fields.maxOutputTokens], [context, output], id)
    assert.equal(row(plan, id), undefined)
    assert.ok(plan.tombstones.includes(id))
  }
})

test('四个未适配入口从通用请求中撤下，原有弃用提示保留在历史快照中', () => {
  for (const id of ['volc-mega-tts-clone', 'volc-realtime-voice', 'volc-simultaneous', 'volc-translation']) {
    const { fields } = archivedArkModel(id)
    assert.equal(fields.extra.deprecated, true)
    assert.ok(fields.extra.deprecationNotice)
    assert.equal(fields.apiModelId, undefined)
    assert.ok(original.tombstones.includes(id))
    assert.equal(row(original, id), undefined)
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.apiModelId === id)))
  }
})

test('产品展示名、其他渠道的示例和鉴权错误不能证明按量短名及费率', () => {
  for (const id of ['doubao-seed-1.6-flash', 'doubao-seed-1.8', 'deepseek-v3.2', 'doubao-embedding']) {
    const record = archivedArkModel(id).record
    assert.equal(record.status, 'pending')
    assert.deepEqual(record.fieldSources, [])
  }
  const vector = archivedArkModel('doubao-embedding-large').record
  assert.deepEqual(vector.fieldSources.map(f => [f.field, f.source]), [['modelName', 'ark-sdk-node-v152']])
})
