import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const data = file => JSON.parse(read(`compute/${file}.json`))
const catalog = JSON.parse(read('catalog/v2/catalog.json'))
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
function effective(file, id) {
  const provider = catalog.accesses.find(a => a.metadata.sourceFile === `compute/${file}.json`)
  const entry = provider.models.find(m => m.apiModelId === id)
  return resolveEffectiveModel(spec(entry.modelRef), entry, {
    connection: provider.connection, now: '2026-12-26T00:00:00Z', publicationState: 'published',
    requiredClientVersion: '0.0.0', clientVersion: '10.0.229',
  })
}

test('百炼旧 Coding Plan 以同端点目录为准，保留其他渠道同名模型', () => {
  const coding = data('coding-plans/dashscope-coding')
  assert.deepEqual(coding.models.map(m => m.modelName).sort(), [
    'MiniMax-M2.5', 'glm-5', 'kimi-k2.5', 'qwen3.5-plus', 'qwen3.6-plus', 'qwen3.7-plus',
  ])
  for (const id of ['glm-4.7', 'qwen3-coder-plus', 'qwen3-coder-next', 'qwen3-max-2026-01-23']) {
    assert.ok(coding.tombstones.includes(id), id)
  }
  for (const id of ['qwen3-coder-plus', 'qwen3-coder-next']) {
    const entry = spec(`qwen:${id}`)
    assert.equal(entry.lifecycle.status, 'historical')
    assert.deepEqual(Object.keys(entry.facts), ['description'])
    assert.deepEqual(entry.metadata.legacyIdentity.match, { exact: [id] })
  }
  for (const file of ['coding-plans/dashscope-token-plan', 'coding-plans/zhipu-coding', 'providers/zhipu']) {
    assert.ok(data(file).models.some(m => m.modelName === 'glm-4.7'), file)
    assert.equal(effective(file, 'glm-4.7').eligibleForCall, true)
  }
})

test('千帆已停售套餐和小米桌面邀测仅限制候选选择，显式请求仍可解析', () => {
  for (const [file, ids] of [
    ['coding-plans/baidu-coding', ['deepseek-v3.2', 'deepseek-v4-flash', 'ernie-4.5-turbo-20260402',
      'glm-5', 'kimi-k2.5', 'kimi-k2.6', 'minimax-m2.5', 'minimax-m2.7']],
    ['providers/xiaomi', ['mimo-x-flash-preview', 'mimo-x-pro-preview']],
  ]) {
    const legacy = data(file)
    const access = catalog.accesses.find(a => a.id === legacy.id)
    assert.deepEqual(legacy.models.filter(m => m.extra?.deprecated).map(m => m.modelName).sort(), [...ids].sort())
    for (const id of ids) {
      const result = effective(file, id)
      const entry = access.models.find(m => m.apiModelId === id)
      const extra = legacy.models.find(m => m.modelName === id).extra
      assert.equal(entry.lifecycle.deprecated, true)
      assert.equal(extra.deprecated, entry.lifecycle.deprecated)
      assert.equal(extra.deprecationNotice, entry.lifecycle.deprecationNotice)
      assert.match(extra.deprecationNotice, file === 'providers/xiaomi' ? /获邀内测/ : /停止新购/)
      assert.doesNotMatch(extra.deprecationNotice, /停服|停止服务|下线/)
      assert.notEqual(spec(entry.modelRef)?.lifecycle.deprecated, true)
      assert.equal(result.selectable, false, id)
      assert.equal(result.eligibleForAutoRouting, false, id)
      assert.equal(result.eligibleForCall, true, id)
      assert.ok(!legacy.tombstones?.includes(id))
    }
  }
  for (const id of ['qianfan-code-latest', 'glm-5.1']) assert.equal(effective('coding-plans/baidu-coding', id).selectable, true)
  assert.equal(effective('providers/xiaomi', 'mimo-v2.6-pro').selectable, true)
})

test('Max Prime 托管端点独立记录输入、输出与工具限制', () => {
  const id = 'qwen/qwen3.8-max-prime'
  const result = effective('providers/openrouter', id)
  assert.deepEqual([result.facts.contextWindow, result.facts.maxInputTokens, result.facts.maxOutputTokens],
    [1000000, 983616, 131072])
  assert.equal(result.request.constraints.forcedToolChoiceUnsupported, true)
  const row = data('providers/openrouter').models.find(m => m.modelName === id)
  assert.equal(row.extra.forcedToolChoiceUnsupported, true)
  assert.ok(row.capabilities.includes('tool_use'))
  assert.equal(row.maxInputTokens, undefined)
  assert.equal(spec('qwen:qwen3.8-max-prime').facts.maxInputTokens, undefined)
  assert.ok(!data('providers/dashscope').models.some(m => m.modelName === 'qwen3.8-max-prime'))
  const doc = parseSourcePage(read('docs/model-sources/providers/alibaba/models/qwen3.8-max-prime.md'))
  const proven = doc.records[0].fieldSources.filter(ref => ref.source === 'v152-openr-prime')
  assert.deepEqual(proven.map(ref => ref.field).sort(), ['spec.contextWindow', 'spec.supportsReasoning'])
})
