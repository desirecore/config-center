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

test('Codex Luna Reserve 只保留临时会话的显式 ID，不能从常规菜单选取或固定推理档', () => {
  const id = 'gpt-reserve'
  const legacy = projected('openai-codex', id)
  assert.equal(legacy.displayName, 'Luna Reserve')
  assert.match(legacy.description, /额度.*临时/)
  assert.deepEqual(spec('openai:' + id).metadata.legacyIdentity.match, { exact: [id] })
  const result = resolve('openai-codex', id)
  const route = entry('openai-codex', id)
  assert.equal(result.selectable, false)
  assert.equal(result.eligibleForCall, true)
  assert.equal(result.apiModelId, id)
  assert.equal(route.lifecycle.selectable, false)
  assert.equal(route.lifecycle.status, 'unknown')
  assert.equal(route.lifecycle.deprecated, true)
  assert.equal(legacy.extra.deprecated, route.lifecycle.deprecated)
  assert.equal(legacy.extra.deprecationNotice, route.lifecycle.deprecationNotice)
  assert.match(legacy.extra.deprecationNotice, /授权当前会话/)
  assert.doesNotMatch(legacy.extra.deprecationNotice, /已下线|停服|退役/)
  assert.ok(!provider('openai-codex').tombstones?.includes(id))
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

test('Sonar 的旧兼容请求名独立匹配，内置检索和外部工具分开核对', () => {
  const specs = JSON.parse(read('compute/model-specs/perplexity.json')).specs
  for (const id of ['sonar', 'sonar-pro', 'sonar-reasoning-pro']) {
    const shared = specs.find(row => row.id === id)
    const providerRow = projected('perplexity', id)
    // sonar-reasoning 已移除，sonar-deep-research 有独立合同。都不能由旧通配规则代选。
    assert.deepEqual(shared.match, { exact: [id] })
    assert.equal(shared.family, undefined)
    for (const row of [providerRow, shared.spec]) {
      assert.ok(row.capabilities.includes('web_search'))
      assert.equal(row.capabilities.includes('tool_use'), false)
      assert.equal(row.capabilities.includes('reasoning'), id === 'sonar-reasoning-pro')
      if (id !== 'sonar-reasoning-pro') assert.ok(row.capabilities.includes('citation'))
    }
    const page = parseSourcePage(read(`docs/model-sources/providers/perplexity/models/${id}.md`))
    for (const prefix of ['', 'spec.']) {
      const file = prefix ? 'model-specs' : 'providers'
      const rec = page.records.find(r => r.config === `compute/${file}/perplexity.json`)
      assert.ok(rec.fieldSources.some(f => f.field === prefix + 'capabilities.1' && f.source === 'p-chat-ids-v154'))
      assert.ok(rec.fieldSources.some(f => f.field === prefix + 'capabilities.2' && f.source === 'p-release-v152'))
      assert.ok(!rec.fieldSources.some(f => /(?:contextWindow|maxOutputTokens|Price)$/.test(f.field)))
    }
  }
})

test('Realtime 无后缀旧预设退出目录后仅作精确历史匹配，保留独立的 Preview 规格', () => {
  const id = 'gpt-4o-realtime'
  const legacy = spec('openai:' + id)
  assert.equal(legacy.lifecycle.status, 'historical')
  assert.equal(legacy.metadata.legacyIdentity.family, undefined)
  assert.deepEqual(legacy.metadata.legacyIdentity.match, { exact: [id] })
  assert.ok(JSON.parse(read('compute/providers/openai.json')).tombstones.includes(id))
  assert.ok(catalog.accesses.every(a => a.models.every(m => m.modelRef !== legacy.modelRef)))
  assert.ok(spec('openai:gpt-4o-realtime-preview'))
})

test('Codex 会话和 Claude 家族的补证限于文本对话，不能推定其他参数或渠道授权', () => {
  const sources = (vendor, id) =>
    parseSourcePage(read(`docs/model-sources/providers/${vendor}/models/${id}.md`)).records
  const reserve = sources('openai', 'gpt-reserve')
  assert.equal(reserve.length, 2)
  for (const record of reserve) {
    const shared = record.config === 'compute/model-specs/openai.json'
    const prefix = shared ? 'spec.' : ''
    assert.equal(record.status, 'partial')
    assert.deepEqual(record.fieldSources.map(f => [f.field, f.source]), [
      [shared ? 'id' : 'modelName', 'reserve-id-v152'],
      [prefix + 'serviceType.0', 'reserve-input-v155'],
      [prefix + 'capabilities.0', 'reserve-turn-v154'],
    ])
  }
  for (const id of ['claude-opus', 'claude-sonnet']) {
    const family = spec('anthropic:' + id)
    assert.deepEqual(family.metadata.legacyIdentity, { family: id })
    assert.deepEqual(family.facts.capabilities, ['chat'])
    assert.deepEqual(family.facts.serviceType, ['chat'])
    assert.ok(catalog.accesses.every(a => a.models.every(m => m.apiModelId !== id)))
    const [row] = sources('anthropic', id)
    assert.equal(row.status, 'partial')
    assert.deepEqual(row.fieldSources.map(f => [f.field, f.source]), [
      ['spec.serviceType.0', 'a-family-chat-v155'],
      ['spec.capabilities.0', 'a-family-overview-v155'],
    ])
  }
  const [flash] = sources('desirecore', 'desirecore-flash')
  assert.equal(flash.status, 'pending')
  assert.deepEqual(flash.fieldSources, [])
})
