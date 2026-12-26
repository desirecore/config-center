import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const catalog = JSON.parse(read('catalog/v2/catalog.json'))
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const provider = slug => JSON.parse(read(`compute/providers/${slug}.json`))
const access = slug => catalog.accesses.find(a => a.metadata.sourceFile === `compute/providers/${slug}.json`)
const entry = (slug, id) => access(slug).models.find(m => m.apiModelId === id)
const projected = (slug, id) => provider(slug).models.find(m => m.modelName === id)
function resolve(slug, id) {
  const row = entry(slug, id)
  return resolveEffectiveModel(spec(row.modelRef), row, {
    publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.229',
    now: '2026-12-26T00:00:00Z', connection: access(slug).connection,
  })
}

test('Mistral Large 浮动名称使用 Large 4 的原厂合同，固定 Large 3 维持独立匹配', () => {
  const name = 'mistral-large-latest'
  const latest = projected('mistral', name)
  assert.equal(latest.contextWindow, 1000000)
  assert.equal(latest.maxOutputTokens, undefined)
  assert.equal(latest.defaultTemperature, undefined)
  assert.equal(latest.defaultTopP, undefined)
  assert.deepEqual([latest.inputPrice, latest.outputPrice, latest.extra.cachedInputPrice], [0.7, 2.1, 0.07])
  assert.deepEqual(latest.extra.reasoning, { supportedEfforts: ['low', 'medium', 'high'], defaultEffort: 'high' })
  assert.equal(resolve('mistral', name).facts.constraints.thinkingOnly, true)
  assert.equal(resolve('mistral', name).eligibleForAutoRouting, false)
  const v3 = spec('mistral:mistral-large-2512')
  assert.equal(v3.facts.contextWindow, 256000)
  assert.deepEqual(v3.metadata.legacyIdentity.match.exact, ['mistral-large-2512', 'mistral-large-3-25-12'])
  assert.deepEqual(spec('mistral:' + name).metadata.legacyIdentity.match, { exact: [name] })
  assert.equal(projected('mistral', 'mistral-large-2512'), undefined)
})

test('Codex Luna Reserve 是临时手动入口，不套用常规模型参数或固定推理档', () => {
  const id = 'gpt-reserve'
  const legacy = projected('openai-codex', id)
  assert.equal(legacy.displayName, 'Luna Reserve')
  assert.match(legacy.description, /额度.*临时/)
  assert.deepEqual(spec('openai:' + id).metadata.legacyIdentity.match, { exact: [id] })
  const result = resolve('openai-codex', id)
  assert.equal(result.selectable, true)
  assert.equal(result.eligibleForAutoRouting, false)
  assert.equal(spec('openai:' + id).routing.defaultReference, false)
  assert.equal(result.request.reasoning, undefined)
  assert.equal(legacy.extra?.reasoning, undefined)
  for (const row of [legacy, result.facts]) {
    assert.equal(row.contextWindow, undefined)
    assert.equal(row.maxOutputTokens, undefined)
    assert.deepEqual(row.capabilities, ['chat'])
  }
  assert.equal(projected('openai', id), undefined)
})

test('GPT-5.6 Pro 的完整托管名只匹配对应规格，不增加 OpenAI 和 Codex 同名入口', () => {
  for (const variant of ['sol', 'terra', 'luna']) {
    const id = `gpt-5.6-${variant}-pro`
    const row = spec('openai:' + id)
    assert.deepEqual(row.metadata.legacyIdentity.match, { exact: [id, 'openai/' + id] })
    assert.deepEqual([row.facts.contextWindow, row.facts.maxInputTokens, row.facts.maxOutputTokens], [1050000, 922000, 128000])
    assert.equal(row.metadata.recordedFacts.openrouterListing.id, 'openai/' + id)
    for (const provider of ['openai', 'openai-codex']) {
      for (const alias of row.metadata.legacyIdentity.match.exact) assert.equal(projected(provider, alias), undefined)
    }
    const page = parseSourcePage(read(`docs/model-sources/providers/openai/models/${id}.md`))
    const record = page.records.find(r => r.config === 'compute/model-specs/openai.json')
    for (const field of ['spec.contextWindow', 'spec.maxOutputTokens', 'spec.supportsReasoning']) {
      assert.ok(record.fieldSources.some(ref => ref.field === field && ref.source === `or-56-${variant}-pro-v152`))
    }
  }
})

test('Sonar 数值仅约束旧入口的本地预算，不提升为通用模型上限', () => {
  for (const [id, context, output] of [
    ['sonar', 128000, 4096], ['sonar-pro', 200000, 8192], ['sonar-reasoning-pro', 128000, 8192],
  ]) {
    const reference = spec('perplexity:' + id)
    const resolved = resolve('perplexity', id)
    const legacy = projected('perplexity', id)
    assert.deepEqual([legacy.contextWindow, legacy.maxOutputTokens], [context, output])
    assert.deepEqual([resolved.facts.contextWindow, resolved.facts.maxOutputTokens], [context, output])
    for (const key of ['contextWindow', 'maxOutputTokens']) {
      assert.equal(reference.facts[key], undefined)
      assert.equal(entry('perplexity', id).overrides[key].verification, 'local-policy-not-vendor-limit-proof')
    }
    assert.equal(resolved.request.reasoning, undefined)
    assert.equal(legacy.capabilities.includes('tool_use'), false)
  }
  assert.equal(spec('perplexity:sonar-reasoning-pro').facts.supportsReasoning, true)
})

test('无版本家族键和旧实时标识不携带从其他版本借来的数值', () => {
  for (const ref of ['anthropic:claude-opus', 'anthropic:claude-sonnet', 'openai:gpt-4o-realtime']) {
    const { facts } = spec(ref)
    assert.equal(facts.contextWindow, undefined)
    assert.equal(facts.maxOutputTokens, undefined)
    assert.equal(facts.supportsReasoning, undefined)
    assert.equal(facts.capabilities.includes('tool_use'), false)
  }
  assert.equal(spec('openai:gpt-4o-realtime-preview').facts.contextWindow, 32000)
  assert.equal(spec('anthropic:claude-opus-5-6').facts.contextWindow, 1000000)
  assert.equal(spec('desirecore:desirecore-flash').routing.eligibleForAgent, false)
})
