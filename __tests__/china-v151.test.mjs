import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
const data = path => JSON.parse(read(`compute/${path}.json`))
const catalog = JSON.parse(read('catalog/v2/catalog.json'))
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const row = (path, id) => data(path).models.find(m => m.modelName === id)
const source = (supplier, id) => parseSourcePage(read(`docs/model-sources/providers/${supplier}/models/${id}.md`))

test('千帆按量旧型号仅保留历史规格，旧套餐撤下的 4.5 快照按日期精确匹配', () => {
  const paid = data('providers/baidu')
  for (const id of ['ernie-5.0', 'ernie-5.0-thinking-latest', 'ernie-4.5-turbo-128k', 'ernie-4.5-turbo-20260402', 'ernie-x1.1']) {
    assert.ok(paid.tombstones.includes(id))
    assert.ok(!paid.models.some(m => m.modelName === id))
    assert.equal(spec(`baidu:${id}`).lifecycle.status, 'historical', id)
  }
  const id = 'ernie-4.5-turbo-20260402'
  const snapshot = spec(`baidu:${id}`)
  assert.equal(snapshot.metadata.recordedFacts.originRetirement.date, '2026-10-29')
  assert.deepEqual(snapshot.metadata.legacyIdentity.match, { exact: [id] })
  assert.equal(snapshot.metadata.legacyIdentity.family, undefined)
  assert.ok(catalog.accesses.every(a => !a.models.some(m => m.modelRef === snapshot.modelRef)))
  const legacy = data('model-specs/baidu').specs.find(s => s.id === id)
  assert.deepEqual(legacy.match, { exact: [id] })
  assert.equal(legacy.family, undefined)
  const dynamic = row('coding-plans/baidu-coding', 'qianfan-code-latest')
  assert.match(dynamic.description, /控制台/)
  assert.equal(dynamic.inputPrice, undefined)
})

test('国内文心预设限精确名称，避免国际托管 ID 继承国内的窗口和费率', () => {
  const paid = data('providers/baidu')
  const access = catalog.accesses.find(a => a.id === paid.id)
  const retained = [
    ['ernie-5.1', 131072, 65536, 4, 18],
    ['ernie-light-dt-1.0', 1000000, 131072, 8, 28],
    ['ernie-5.5-flash-preview', 1000000, 1000000, 2, 8],
  ]
  assert.deepEqual(paid.models.map(m => m.modelName).sort(), retained.map(([id]) => id).sort())
  for (const [id, window, output, inputRate, outputRate] of retained) {
    const s = spec(`baidu:${id}`)
    assert.deepEqual(s.metadata.legacyIdentity.match, { exact: [id] })
    assert.equal(s.metadata.legacyIdentity.family, undefined)
    const entry = access.models.find(m => m.apiModelId === id)
    assert.equal(entry.binding.kind, 'exact')
    const resolved = resolveEffectiveModel(s, entry, {
      publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.218',
      now: '2026-12-26T00:00:00Z', connection: access.connection,
    })
    assert.equal(resolved.eligibleForCall, true)
    assert.equal(resolved.eligibleForAutoRouting, false)
    const m = row('providers/baidu', id)
    assert.deepEqual([m.contextWindow, m.maxOutputTokens, m.inputPrice, m.outputPrice], [window, output, inputRate, outputRate])
    assert.equal(m.extra?.reasoning, undefined)
    assert.ok(m.capabilities.includes('tool_use'))
  }
  const preview = row('providers/baidu', 'ernie-5.5-flash-preview')
  assert.equal(preview.extra.samplingParametersDeprecated, true)
  assert.equal(preview.defaultTemperature, undefined)
  assert.equal(preview.defaultTopP, undefined)
  assert.deepEqual(preview.extra.pricingTiers.map(t => [t.condition, t.inputPrice, t.outputPrice, t.cacheHitPrice]), [
    ['peak', 2, 8, 0.2], ['idle', 1, 4, 0.1],
  ])
})

test('小米旧版本下线，三种语音合成仍保留，桌面内测公告不充当 API 证据', () => {
  const p = data('providers/xiaomi')
  for (const id of ['mimo-v2-flash', 'mimo-v2-omni', 'mimo-v2-pro', 'mimo-v2-tts']) {
    assert.ok(p.tombstones.includes(id))
    assert.equal(spec(`xiaomi:${id}`).lifecycle.status, 'historical')
  }
  for (const id of ['mimo-v2.5-tts', 'mimo-v2.5-tts-voiceclone', 'mimo-v2.5-tts-voicedesign']) {
    const m = row('providers/xiaomi', id)
    assert.deepEqual([m.contextWindow, m.maxOutputTokens], [8192, 8192])
    assert.equal(m.inputPrice, undefined)
  }
  for (const id of ['mimo-x-pro-preview', 'mimo-x-flash-preview']) {
    const { records } = source('xiaomi', id)
    assert.equal(records.length, 1)
    assert.equal(records[0].config, 'compute/model-specs/xiaomi.json')
    assert.equal(records[0].status, 'historical')
    assert.deepEqual(records[0].fieldSources, [])
  }
})

test('星火 Ultra 与独立思考端点分开，GLM-5.2 共享上限不扩大百炼套餐', () => {
  const ultra = row('providers/xunfei', '4.0Ultra')
  assert.ok(!ultra.capabilities.includes('reasoning'))
  assert.ok(ultra.capabilities.includes('tool_use'))
  assert.equal(ultra.maxOutputTokens, 32768)
  assert.equal(row('providers/xunfei-x2', 'spark-x').maxOutputTokens, 131072)
  assert.equal(spec('zhipu:glm-5.2').facts.maxOutputTokens, 131072)
  assert.equal(row('providers/zhipu', 'glm-5.2').maxOutputTokens, 128000)
  assert.equal(row('coding-plans/dashscope-token-plan', 'glm-5.2').maxOutputTokens, 32768)
  for (const id of ['qwen3-235b', 'qwen3-coder-480b']) {
    const proofs = source('alibaba', id).records.find(r => r.config === 'compute/model-specs/qwen.json').fieldSources
    assert.ok(proofs.some(f => f.field === 'spec.contextWindow'))
    assert.ok(proofs.every(f => f.field !== 'spec.maxOutputTokens'))
  }
})
