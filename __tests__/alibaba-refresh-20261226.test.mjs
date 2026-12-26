import { archivedModel } from './model-history.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const data = path => JSON.parse(read(path))
const api = data('compute/providers/dashscope.json')
const model = id => api.models.find(row => row.modelName === id)
const catalog = data('catalog/v2/catalog.json')
const spec = id => catalog.specs.find(row => row.modelRef === `qwen:${id}`)

test('百炼默认 OCR 使用北京专用型号，按量费率与其他用途分开', () => {
  const routes = data('compute/service-map.json')
  for (const [purpose, id] of Object.entries({
    ocr: 'qwen-vl-ocr', rerank: 'qwen3-rerank', voice_clone: 'cosyvoice-clone', translation: 'qwen-mt-plus',
  })) {
    assert.deepEqual(routes[purpose], { modelName: id, providerId: api.id })
    assert.ok(model(id))
  }
  const ocr = model('qwen-vl-ocr')
  assert.deepEqual([ocr.contextWindow, ocr.maxOutputTokens, ocr.inputPrice, ocr.outputPrice], [38192, 4096, 0.3, 0.5])
  assert.deepEqual([spec(ocr.modelName).facts.maxInputTokens, spec(ocr.modelName).facts.maxOutputTokens], [30000, 8192])
  assert.ok(ocr.capabilities.includes('ocr'))
  const vl = archivedModel('alibaba', 'qwen3-vl-plus', 'providers/dashscope').fields
  assert.deepEqual([vl.contextWindow, vl.maxOutputTokens, vl.inputPrice, vl.outputPrice], [262144, 32768, 1, 10])
  assert.deepEqual(vl['extra.pricingTiers'].map(t => [t.maxInputTokens, t.inputPrice, t.outputPrice, t.thinkingOutputPrice]), [
    [32000, 1, 10, 10], [128000, 1.5, 15, 15], [256000, 3, 30, 30],
  ])
  for (const id of ['qwen3-rerank', 'qwen3.7-text-rerank', 'text-embedding-v3']) {
    assert.equal(model(id).inputPrice, 0.5)
    assert.equal(model(id).outputPrice, undefined)
  }
  assert.equal(model('qwen3-rerank').contextWindow, 120000)
  assert.equal(model('cosyvoice-clone').extra.minCloneDuration, 5)
  const clone = parseSourcePage(read('docs/model-sources/providers/alibaba/models/cosyvoice-clone.md'))
  assert.ok(clone.records.every(r => r.fieldSources.every(f => !['id', 'modelName'].includes(f.field))))
  const mt = model('qwen-mt-plus')
  assert.deepEqual([mt.contextWindow, mt.maxOutputTokens, mt.inputPrice, mt.outputPrice], [16384, 8192, 1.8, 5.4])
})

test('百炼原厂预算与套餐输出分别维护，思考预算不作总窗口', () => {
  assert.equal(archivedModel('alibaba', 'qwen-long', 'providers/dashscope').fields.maxOutputTokens, 8192)
  for (const id of ['qwen3.5-27b', 'qwen3.5-35b-a3b']) {
    const { contextWindow, maxInputTokens, maxOutputTokens } = spec(id).facts
    assert.deepEqual([contextWindow, maxInputTokens, maxOutputTokens], [262144, 258048, 65536])
  }
  const id = 'qwen3.7-plus'
  assert.equal(model(id).maxOutputTokens, 131072)
  assert.deepEqual(model(id).extra.pricingTiers.map(t => t.cacheReadPrice), [0.4, 1.2])
  for (const file of ['dashscope-coding', 'dashscope-token-plan']) {
    const plan = data(`compute/coding-plans/${file}.json`)
    const row = plan.models.find(m => m.modelName === id)
    assert.equal(row.maxOutputTokens, 65536)
    assert.equal(row.inputPrice, undefined)
    const access = catalog.accesses.find(a => a.id === plan.id)
    assert.equal(access.models.find(m => m.apiModelId === id).overrides.maxOutputTokens.verification, 'local-policy-not-vendor-limit-proof')
  }
})

test('百炼北京按量清退已停服和明确公告停服的型号', () => {
  for (const id of ['qwen3-vl-flash', 'qwen-omni-turbo']) {
    assert.equal(model(id), undefined)
    assert.ok(api.tombstones.includes(id))
    assert.equal(spec(id).lifecycle.status, 'historical')
  }
  for (const alias of ['qwen3-vl-flash-2025-10-15', 'qwen3-vl-flash-2026-01-22', 'qwen-omni-turbo-latest',
    'qwen-omni-turbo-2025-01-19', 'qwen-omni-turbo-2025-03-26']) assert.ok(api.tombstones.includes(alias))
  assert.ok(!api.services.includes('omni'))
  assert.deepEqual(model('qwen3.8-omni-flash').serviceType, ['chat', 'vision'])
  const access = catalog.accesses.find(a => a.id === api.id)
  for (const id of ['qwen-long', 'qwen3-vl-plus', 'wan2.2-t2i-plus', 'wan2.6-t2i', 'wan2.6-t2v',
    'happyhorse-1.0-i2v', 'happyhorse-1.0-t2v', 'happyhorse-1.0-r2v']) {
    assert.ok(!access.models.some(m => m.apiModelId === id), id)
    assert.ok(api.tombstones.includes(id), id)
    const namespace = id.startsWith('happyhorse-') ? 'happyhorse' : 'qwen'
    const record = catalog.specs.find(s => s.modelRef === `${namespace}:${id}`)
    assert.equal(record.lifecycle.status, 'historical')
    assert.equal(record.metadata.recordedFacts.presetWithdrawal.serviceEnds, '2027-03-01')
  }
  assert.equal(access.models.find(m => m.apiModelId === 'qwen3.6-flash').metadata.retirementNotice, undefined)
})
