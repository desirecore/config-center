import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const findSpec = ref => catalog.specs.find(spec => spec.modelRef === ref)
const projected = (file, id) => read(`compute/${file}.json`).models.find(row => row.modelName === id)

test('OpenAI 原厂预置移除到期型号和快照，保留历史规格', () => {
  const { models, tombstones } = read('compute/providers/openai.json')
  const ids = [
    ['gpt-5', 'gpt-5-2025-08-07'],
    ['gpt-5-mini', 'gpt-5-mini-2025-08-07'],
    ['gpt-5-nano', 'gpt-5-nano-2025-08-07'],
    ['gpt-5-pro', 'gpt-5-pro-2025-10-06'],
    ['o3', 'o3-2025-04-16'],
    ['o3-pro', 'o3-pro-2025-06-10'],
  ]
  for (const [id, snapshot] of ids) {
    assert.ok(tombstones.includes(id) && tombstones.includes(snapshot), id)
    assert.ok(models.every(row => row.modelName !== id && row.modelName !== snapshot), id)
    assert.equal(findSpec(`openai:${id}`).lifecycle.status, 'historical')
  }
  for (const id of ['gpt-5.4-mini', 'gpt-5.4-nano', 'gpt-5.5', 'o3-mini']) {
    assert.ok(models.some(row => row.modelName === id), id)
    assert.ok(!tombstones.includes(id), id)
  }
})

test('新增接入默认手动选择，保留原厂、订阅与托管端点限制', () => {
  const astra = projected('providers/openai', 'gpt-6.3-astra')
  const astraCodex = projected('providers/openai-codex', 'gpt-6.3-astra')
  assert.equal(astra.extra.apiFormatOverride, 'openai-responses')
  assert.deepEqual([astra.contextWindow, astraCodex.contextWindow], [1050000, 272000])
  assert.equal(astraCodex.inputPrice, undefined)
  assert.equal(astraCodex.extra.reasoning.defaultEffort, undefined)

  const miniDirect = projected('providers/minimax', 'MiniMax-M4')
  const miniPlan = projected('coding-plans/minimax-coding', 'MiniMax-M4')
  const miniHosted = projected('providers/openrouter', 'minimax/minimax-m4')
  assert.deepEqual([miniDirect.maxOutputTokens, miniPlan.maxOutputTokens, miniHosted.maxOutputTokens],
    [262144, 131072, 524288])
  assert.equal(miniDirect.extra.forcedToolChoiceUnsupported, true)
  assert.equal(miniPlan.outputPrice, undefined)
  assert.equal(miniHosted.extra.adaptiveThinking, undefined)

  for (const ref of ['openai:gpt-6.3-astra', 'minimax:MiniMax-M4', 'zhipu:glm-5.4', 'qwen:qwen4-35b-a3b', 'google:gemini-4-neon']) {
    const spec = findSpec(ref)
    assert.equal(spec.routing.eligibleForAgent, false, ref)
    for (const access of catalog.accesses) {
      for (const row of access.models.filter(model => model.modelRef === ref)) {
        const result = resolveEffectiveModel(spec, row, {
          connection: access.connection,
          publicationState: 'published',
          requiredClientVersion: '0.0.0',
          clientVersion: '10.0.218',
          now: '2026-12-12T00:00:00Z',
        })
        assert.equal(result.eligibleForCall, true, row.apiModelId)
        assert.equal(result.eligibleForAutoRouting, false, row.apiModelId)
      }
    }
  }
})

test('Google 已生效费率与原生媒体接入边界', () => {
  const google = read('compute/providers/google.json')
  const carbon = google.models.find(row => row.modelName === 'gemini-4-carbon')
  assert.deepEqual([carbon.inputPrice, carbon.outputPrice, carbon.extra.cachedInputPrice], [4, 20, 0.2])
  for (const [id, target] of [
    ['gemini-2.5-pro', 'gemini-3.8-flash'],
    ['gemini-2.5-flash', 'gemini-3.5-flash-lite'],
    ['gemini-4-argon', 'gemini-4-carbon'],
  ]) {
    assert.ok(google.tombstones.includes(id), id)
    assert.ok(google.models.every(row => row.modelName !== id), id)
    assert.ok(google.models.some(row => row.modelName === target), target)
    assert.equal(findSpec(`google:${id}`).metadata.recordedFacts.googleApiRedirect.target, target)
  }
  for (const id of ['gemini-nano-banana-3', 'gemini-transcribe-1', 'gemini-transcribe-live-1',
    'gemini-4-live', 'gemini-4-live-translate']) {
    const spec = findSpec(`google:${id}`)
    assert.ok(spec.facts.maxInputTokens > 0 && spec.facts.maxOutputTokens > 0, id)
    assert.equal(spec.facts.contextWindow, undefined, id)
    assert.ok(catalog.accesses.every(access => access.models.every(row => row.modelRef !== spec.modelRef)), id)
  }
})
