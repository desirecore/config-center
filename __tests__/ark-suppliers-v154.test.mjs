import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedArkModel } from './ark-history.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const json = file => JSON.parse(read(`compute/${file}.json`))
const catalog = json('v2/catalog')
const direct = json('providers/volcengine')
const plan = json('coding-plans/volcengine-coding')
const legacy = json('model-specs/volcengine').specs
const spec = id => catalog.specs.find(s => s.modelRef === `volcengine:${id}`)

const removedDirect = [
  'coze-2-2-turbo-261215', 'deepseek-r1', 'deepseek-v3.2', 'doubao-embedding', 'doubao-embedding-large',
  'doubao-seed-1.6', 'doubao-seed-1.6-flash', 'doubao-seed-1.6-lite', 'doubao-seed-1.6-thinking',
  'doubao-seed-1.6-vision', 'doubao-seed-1.8', 'doubao-seed-2.0-code', 'doubao-seed-2.0-lite',
  'doubao-seed-2.0-mini', 'doubao-seed-2.0-pro', 'doubao-seed-2.1-pro', 'doubao-seed-2.1-turbo',
  'doubao-seed-code', 'volc-mega-tts-clone', 'volc-realtime-voice', 'volc-simultaneous', 'volc-translation',
]
const removedPlan = [
  'coze-2.2-turbo', 'deepseek-v4.1-flash-economy', 'doubao-seed-2.0-mini', 'doubao-seed-2.1-lite',
  'doubao-seed-2.1-pro', 'doubao-seed-evolving', 'kimi-k3.1-pro', 'kimi-k3.2-flash',
]

test('方舟直连和编程套餐分别只保留已核验的预设，服务声明和实际请求均不指向下架项', () => {
  for (const [file, provider, retained] of [
    ['providers/volcengine', direct, ['doubao-seed-evolving', 'doubao-seed-2-2-turbo-261215', 'doubao-seedream-4-0-260415', 'doubao-seedance-2-0-260128',
      'doubao-seedance-2-6-261215', 'doubao-seedance-2-6-flash-261215',
      'doubao-seedance-2-5-260628', 'doubao-seedance-2-5-flash-261115', 'doubao-seed-2-1-lite-260915-decision',
    ]],
    ['coding-plans/volcengine-coding', plan, ['ark-code-latest', 'doubao-seed-2.2-turbo', 'glm-5.4', 'deepseek-v4.1-flash-1214']],
  ]) {
    const access = catalog.accesses.find(a => a.id === provider.id)
    assert.deepEqual(json(`v2/compatibility/${file}`), provider)
    assert.deepEqual(access.connection.tombstones, provider.tombstones)
    assert.deepEqual(access.connection.services, provider.services)
    assert.equal(new Set(provider.tombstones).size, provider.tombstones.length)
    assert.deepEqual(provider.models.map(m => m.modelName).sort(), retained.sort())
    assert.deepEqual(access.models.map(m => m.apiModelId).sort(), retained)
    for (const row of access.models) {
      const projected = provider.models.find(m => m.modelName === row.apiModelId)
      const wire = row.request.upstreamModelId ?? row.apiModelId
      assert.equal(projected.apiModelId ?? projected.modelName, wire)
      assert.ok(!provider.tombstones.includes(wire) && !provider.tombstones.includes(row.apiModelId))
    }
  }
  assert.deepEqual(direct.services.toSorted(), ['chat', 'decision', 'image_gen', 'reasoning', 'video_gen', 'vision'])
  assert.deepEqual(plan.services.toSorted(), ['chat', 'reasoning'])
  assert.ok(!Object.values(json('service-map')).some(r => [direct.id, plan.id].includes(r.providerId)))
})

test('按量日期版本与套餐短名分别清退，保留原厂和其他渠道', () => {
  for (const id of [
    'doubao-seed-2-0-pro-260215', 'doubao-seed-2-0-code-preview-260215', 'doubao-seed-code-preview-251028',
    'doubao-seed-1-8-251228', 'doubao-seed-1-6-flash-250828', 'deepseek-v3-2-251201', 'deepseek-r1-250528',
    'doubao-embedding-text-240715', 'doubao-embedding-large-text-250515', 'doubao-embedding-vision-250615',
    'doubao-seedream-4-0-250828', 'doubao-seedream-4-5-251128', 'doubao-seedream-5-0-260128',
    'doubao-seedance-1-0-pro-250528', 'doubao-seedance-1-0-pro-fast-251015', 'doubao-seedance-1-5-pro-251215',
    'glm-5-1-260428', 'deepseek-v4-pro-260425', 'deepseek-v4-flash-260425', 'kimi-k2-5-260127',
  ]) assert.ok(direct.tombstones.includes(id), id)
  for (const id of ['glm-5.3', 'deepseek-v4-flash', 'kimi-k2.8-preview']) {
    assert.ok(plan.tombstones.includes(id), id)
  }
  for (const [file, id] of [
    ['providers/volcengine', 'doubao-seed-evolving'], ['providers/moonshot', 'kimi-k3.1-pro'],
    ['providers/zhipu', 'glm-5.3'], ['coding-plans/dashscope-token-plan', 'glm-5.3'],
  ]) {
    const other = json(file)
    assert.ok(other.models.some(m => m.modelName === id), file)
    assert.ok(!other.tombstones?.includes(id), file)
  }
})

test('v153 的 22 条按量和 8 条套餐旧记录完整存档，实际别名随所属入口下架', () => {
  // v153 (e35214b) 的原始参数、指纹、字段来源和状态按入口及 ID 核对。
  for (const [type, provider, ids, digest] of [
    ['providers', direct, removedDirect, '6fa38ee13c1156ad10a165f7de28b2c1f1b155fb1da044dfdd3270f6cdd13c38'],
    ['coding-plans', plan, removedPlan, '0c8f059ee2677b9886d65fbb95413bc4a8f28123d3643142f153e92abee15807'],
  ]) {
    const snapshots = ids.toSorted().map(id => {
      const { record, fields } = archivedArkModel(id, type)
      assert.ok(provider.tombstones.includes(id), id)
      if (fields.apiModelId) assert.ok(provider.tombstones.includes(fields.apiModelId), fields.apiModelId)
      return [id, record.fingerprint, record.status, record.fieldSources.map(f => [f.field, f.source]), fields]
    })
    assert.equal(createHash('sha256').update(JSON.stringify(snapshots)).digest('hex'), digest, type)
  }
})

test('二十个缺证短名仅保留历史精确匹配，不跨代、不作为 Agent 自动候选', () => {
  const retained = ['coze-2-2-turbo-261215', 'doubao-seed-2.0-lite', 'doubao-seed-2.0-mini', 'doubao-seed-2.1-pro', 'doubao-seed-2.1-turbo']
  const history = [...removedDirect.filter(id => !retained.includes(id)), 'coze-2.2-turbo', 'deepseek-v4.1-flash-economy', 'doubao-seed-2.1-lite']
  assert.equal(history.length, 20)
  for (const id of history) {
    const s = spec(id)
    assert.equal(s.lifecycle.status, 'historical', id)
    const old = legacy.find(m => m.id === id)
    assert.deepEqual(old.match, { exact: [id] })
    assert.equal(old.family, undefined)
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.modelRef === s.modelRef)))
  }
  for (const id of retained) assert.notEqual(spec(id).lifecycle.status, 'historical', id)
  for (const s of catalog.specs.filter(s => s.modelRef.startsWith('volcengine:'))) {
    assert.notEqual(s.routing.eligibleForAgent, true, s.modelRef)
  }
})

test('Auto 只核实聊天用途，Seed 2.2 套餐工具证据与按量窗口分离', () => {
  const proofs = id => parseSourcePage(read(`docs/model-sources/providers/volcengine/models/${id}.md`)).records
  const auto = proofs('ark-code-latest')[0].fieldSources
  const entry = plan.models.find(m => m.modelName === 'ark-code-latest')
  assert.equal(entry.serviceType[0], 'chat')
  assert.equal(entry.capabilities[2], 'chat')
  for (const field of ['serviceType.0', 'capabilities.2']) {
    assert.ok(auto.some(f => f.field === field && f.source === 'ark-cp-pi-v152'))
  }
  assert.ok(!auto.some(f => /contextWindow|maxOutputTokens/.test(f.field)))
  const id = 'doubao-seed-2.2-turbo'
  const records = proofs(id)
  assert.equal(records.length, 2)
  for (const { config, fieldSources } of records) {
    const key = config.includes('model-specs') ? 'spec.capabilities.5' : 'capabilities.5'
    assert.ok(fieldSources.some(f => f.field === key && f.source === 'ark-cp-release-v154'))
  }
  assert.equal(spec(id).facts.capabilities[5], 'tool_use')
  assert.deepEqual([spec(id).facts.contextWindow, spec(id).facts.maxOutputTokens], [undefined, undefined])
  assert.equal(spec('doubao-seed-2-2-turbo-261215').facts.contextWindow, 1048576)
})
