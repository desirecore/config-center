import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))

test('OpenRouter 的 GLM-5.3 使用该接入独立核实的输出预算', () => {
  const catalog = read('catalog/v2/catalog.json')
  const provider = catalog.accesses.find(row => row.id === 'provider-openrouter-001')
  const model = provider.models.find(row => row.apiModelId === 'z-ai/glm-5.3')
  const spec = catalog.specs.find(row => row.modelRef === model.modelRef)
  assert.ok(spec)
  assert.equal(spec.facts.maxOutputTokens, 131072)
  const originalPreset = read('compute/providers/zhipu.json').models.find(row => row.modelName === 'glm-5.3')
  assert.equal(originalPreset.maxOutputTokens, 128000)
  assert.equal(model.overrides.maxOutputTokens.verification, 'officially-verified-access-contract')
  assert.equal(model.overrides.maxOutputTokens.evidence, 'https://openrouter.ai/api/v1/models/z-ai/glm-5.3/endpoints')
  const v1 = read('compute/providers/openrouter.json').models.find(row => row.modelName === model.apiModelId)
  const result = resolveEffectiveModel(spec, model, {
    publicationState: 'published', requiredClientVersion: '10.0.216', clientVersion: '10.0.229',
    connection: provider.connection, now: '2026-12-26',
  })
  assert.equal(v1.maxOutputTokens, 131072)
  assert.equal(result.facts.maxOutputTokens, v1.maxOutputTokens)
})

test('硅基流动非 Pro BGE-M3 只声明免费输入与嵌入能力', () => {
  const model = read('compute/providers/siliconflow.json').models.find(row => row.modelName === 'BAAI/bge-m3')
  assert.ok(model.serviceType.includes('embedding'))
  assert.equal(model.contextWindow, 8192)
  assert.equal(model.inputPrice, 0)
  assert.equal(model.maxOutputTokens, undefined)
  assert.equal(model.outputPrice, undefined)
})
