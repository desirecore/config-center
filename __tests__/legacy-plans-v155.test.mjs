import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedModel } from './model-history.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const data = file => JSON.parse(read(`compute/${file}.json`))
const catalog = data('v2/catalog')
const access = id => catalog.accesses.find(entry => entry.id === id)

test('快手停服型号和无问芯穹个人套餐撤下，仅保留旧地址、凭据边界与历史快照', () => {
  for (const [supplier, id, endpoint] of [
    ['kwai', 'kwai-coder', 'https://wanqing.streamlakeapi.com/api/gateway/coding/v1'],
    ['infini', 'deepseek-v3', 'https://cloud.infini-ai.com/maas/coding/v1'],
  ]) {
    const file = `coding-plans/${supplier}-coding`
    const plan = data(file)
    assert.equal(plan.baseUrl, endpoint)
    assert.equal(plan.enabled, false)
    assert.equal(plan.apiKeyVerified, false)
    assert.equal(plan.apiKeyRef, '')
    assert.deepEqual(plan.models, [])
    assert.deepEqual(plan.services, [])
    assert.ok(plan.tombstones.includes(id))
    assert.deepEqual(data(`v2/compatibility/${file}`), plan)
    const compiled = access(plan.id)
    assert.deepEqual(compiled.models, [])
    assert.deepEqual(compiled.connection.services, [])
    assert.deepEqual(compiled.connection.tombstones, plan.tombstones)
    assert.ok(!Object.values(data('service-map')).some(entry => entry.providerId === plan.id))
    const {record, fields} = archivedModel(supplier, id, file)
    assert.equal(record.status, 'pending')
    assert.deepEqual(record.fieldSources, [])
    assert.deepEqual(fields.serviceType, ['chat'])
  }
})

test('KwaiKAT 下线名称与小写兼容值限国内编程套餐，不推定整个网关停服', () => {
  const plan = data('coding-plans/kwai-coding')
  for (const name of ['KAT-Coder', 'KAT-Coder-Air-V1', 'KAT-Coder-Air-V2.5', 'KAT-Coder-Pro-V1',
    'KAT-Coder-Pro-V2', 'KAT-Coder-Pro-V2.5', 'KAT-Coder-Exp-72B-1010']) {
    assert.ok(plan.tombstones.includes(name), name)
    assert.ok(plan.tombstones.includes(name.toLowerCase()), name)
  }
  assert.ok(!JSON.parse(read('catalog/v2/retirements.json')).rules.some(rule => rule.providerId === plan.id))
})

test('旧 mt-coder 不参与常规选择或自动路由，显式调用资格与夸娥云隔离', () => {
  const old = data('coding-plans/moorethread-coding')
  const current = data('coding-plans/moorethread-kuae-coding')
  const row = old.models.find(m => m.modelName === 'mt-coder')
  assert.equal(old.baseUrl, 'https://api.mthreads.com/v1')
  assert.notEqual(old.apiKeyRef, current.apiKeyRef)
  assert.equal(row.extra.deprecated, true)
  assert.ok(!old.tombstones?.includes(row.modelName))
  assert.equal(current.models[0].modelName, 'GLM-4.7')
  assert.ok(!current.models[0].extra?.deprecated)
  const compiled = access(old.id)
  const entry = compiled.models.find(m => m.apiModelId === row.modelName)
  assert.equal(entry.modelRef, null)
  assert.equal(entry.binding.kind, 'dynamic')
  assert.equal(entry.lifecycle.status, 'unknown')
  assert.equal(entry.lifecycle.deprecationNotice, row.extra.deprecationNotice)
  const result = resolveEffectiveModel(undefined, entry, {
    publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.229',
    connection: compiled.connection, now: '2026-12-26T00:00:00Z',
  })
  assert.equal(result.apiModelId, row.modelName)
  assert.equal(result.eligibleForCall, true)
  assert.equal(result.selectable, false)
  assert.equal(result.eligibleForAutoRouting, false)
  assert.deepEqual(result.billing, [])
})
