import { archivedModel } from './model-history.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseSourcePage } from '../scripts/validate-sources.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const data = file => JSON.parse(read(`compute/${file}.json`))
const catalog = data('v2/catalog')
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const row = (file, id) => data(file).models.find(m => m.modelName === id)
function record(vendor, id, file) {
  const page = parseSourcePage(read(`docs/model-sources/providers/${vendor}/models/${id}.md`))
  return page.records.find(r => r.config === `compute/${file}.json`)
}

test('已撤下接入的旧短名和免费路由只保留精确匹配，不提供参数或扩大路由', () => {
  for (const [vendor, supplier, provider, id, names] of [
    ['qwen', 'alibaba', 'dashscope', 'qwen3-max-trans'],
    ['qwen', 'alibaba', 'openrouter', 'qwen3-coder', ['qwen3-coder', 'qwen/qwen3-coder:free', 'qwen3-coder:free']],
    ['tencent', 'tencent', 'tencent', 'hunyuan-t1-vision'],
    ['zhipu', 'zhipu', 'zhipu', 'glm-4.7-thinking'],
  ]) {
    const access = data(`providers/${provider}`)
    const exact = names ?? [id]
    assert.ok(access.tombstones.includes(names ? 'qwen/qwen3-coder:free' : id))
    const s = spec(vendor + ':' + id)
    assert.equal(s.lifecycle.status, 'historical')
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.modelRef === s.modelRef || exact.includes(m.apiModelId))))
    const file = `model-specs/${vendor}`
    const legacy = data(file).specs.find(r => r.id === id)
    assert.equal(legacy.family, undefined)
    assert.deepEqual(legacy.match, { exact })
    assert.deepEqual(Object.keys(legacy.spec), ['description'])
    assert.equal(record(supplier, id, file).status, 'historical')
  }
})

test('ZCode 的思考开关仅确认推理适配，Turbo 输出预算限制在国际套餐', () => {
  const plan = 'coding-plans/zhipu-coding'
  const provider = catalog.accesses.find(a => a.id === data(plan).id)
  for (const id of ['glm-4.7', 'glm-5-turbo']) {
    const proofs = record('zhipu', id, plan).fieldSources.filter(f => f.field !== 'modelName')
    assert.deepEqual(proofs.map(f => [f.field, f.source]), [['capabilities.1', 'v152-glm-builtin']])
    assert.equal(row(plan, id).capabilities[1], 'reasoning')
  }
  const entry = provider.models.find(m => m.apiModelId === 'glm-5-turbo')
  assert.equal(entry.overrides.maxOutputTokens.verification, 'local-policy-not-vendor-limit-proof')
  assert.match(entry.overrides.maxOutputTokens.evidence, /zcode-builtin\.json#L1485-L1502$/)
  const actual = resolveEffectiveModel(spec(entry.modelRef), entry, {
    connection: provider.connection, now: '2026-12-26T00:00:00Z', publicationState: 'published',
    requiredClientVersion: '0.0.0', clientVersion: '10.0.229',
  })
  assert.equal(actual.facts.maxOutputTokens, 64000)
  assert.equal(row(plan, 'glm-5-turbo').maxOutputTokens, 64000)
  assert.equal(row('providers/zhipu', 'glm-5-turbo').maxOutputTokens, 131072)
  assert.equal(spec('zhipu:glm-5-turbo').facts.maxOutputTokens, 128000)
  const file = 'coding-plans/dashscope-token-plan'
  assert.equal(record('alibaba', 'glm-4.7', file), undefined)
  const prior = archivedModel('alibaba', 'glm-4.7', file)
  assert.deepEqual(prior.record.fieldSources.map(f => f.field), ['modelName'])
})

test('存量音乐接口的歌词与纯音乐能力不外推到套餐额度或价格', () => {
  const file = 'coding-plans/minimax-coding'
  const model = row(file, 'music-2.6')
  assert.match(model.description, /2000.*3500.*账号/)
  assert.equal(model.extra, undefined)
  assert.deepEqual(model.capabilities.slice(1), ['lyrics_input', 'instrumental'])
  assert.deepEqual(record('minimax', model.modelName, file).fieldSources.map(f => f.field),
    ['modelName', 'capabilities.1', 'capabilities.2'])
  const plan = catalog.accesses.find(a => a.id === data(file).id)
  assert.deepEqual(plan.models.find(m => m.apiModelId === model.modelName).billing, [])
  assert.equal(row('providers/minimax', model.modelName).extra.pricePerSongUpToFiveMinutes, 1)
})
