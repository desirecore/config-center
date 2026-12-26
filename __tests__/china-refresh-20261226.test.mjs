import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedArkModel } from './ark-history.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const data = file => JSON.parse(read(`compute/${file}.json`))
const model = (file, id) => data(file).models.find(row => row.modelName === id)
const catalog = JSON.parse(read('catalog/v2/catalog.json'))
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const access = (file, id) => catalog.accesses.find(a => a.metadata.sourceFile === `compute/${file}.json`)
  .models.find(m => m.apiModelId === id)

test('DeepSeek 直连使用滚动 ID 和峰谷费率，日期快照供其他接入显式绑定', () => {
  const direct = 'providers/deepseek'
  const flash = access(direct, 'deepseek-flash')
  assert.equal(flash.modelRef, 'deepseek:deepseek-flash')
  assert.equal(data('service-map').reasoning.modelName, flash.apiModelId)
  const pro = model(direct, 'deepseek-v4-pro')
  assert.deepEqual([pro.inputPrice, pro.outputPrice, pro.extra.cacheHitPrice], [4.5, 13.5, 0.15])
  assert.deepEqual(pro.extra.pricingTiers, [
    { condition: 'idle', inputPrice: 4.5, outputPrice: 13.5, cacheHitPrice: 0.15 },
    { condition: 'peak', inputPrice: 9, outputPrice: 27, cacheHitPrice: 0.3 },
  ])
  for (const id of ['deepseek-v4-flash', 'deepseek-v4-flash-vision-exp']) {
    assert.equal(model(direct, id), undefined)
    assert.ok(data(direct).tombstones.includes(id))
    assert.equal(spec(`deepseek:${id}`).metadata.recordedFacts.deepseekApiRedirect.target, 'deepseek-flash')
  }
  assert.equal(model(direct, 'deepseek-v4.1-flash-1214'), undefined)
})

test('百炼 Token Plan 通过精确 ID 绑定，不继承按量计价和其他端点的思考参数', () => {
  const plan = 'coding-plans/dashscope-token-plan'
  for (const ref of ['deepseek:deepseek-v4.1-flash-1214', 'zhipu:glm-5.4', 'qwen:qwen4-35b-a3b']) {
    const id = ref.split(':')[1]
    const row = access(plan, id)
    assert.equal(row.modelRef, ref)
    assert.equal(row.binding.kind, 'exact')
    assert.equal(spec(ref).routing.eligibleForAgent, false)
    assert.deepEqual(row.billing, [])
    assert.deepEqual(model(plan, id).capabilities, ['chat', 'reasoning', 'vision'])
    assert.equal(row.request.adaptiveThinking, undefined)
    assert.equal(row.overrides.maxOutputTokens.verification, 'local-policy-not-vendor-limit-proof')
    assert.ok(model(plan, id).maxOutputTokens <= spec(ref).facts.maxOutputTokens)
  }
})

test('Kimi Code K3.2 Flash 使用短 ID，按套餐限制推理和输出', () => {
  const file = 'coding-plans/moonshot-coding'
  const row = access(file, 'k3.2-flash')
  assert.equal(row.modelRef, 'moonshot:kimi-k3.2-flash')
  assert.equal(row.overrides.maxOutputTokens.value, null)
  assert.equal(model(file, 'k3.2-flash').maxOutputTokens, undefined)
  assert.deepEqual(row.request.reasoning, { supportedEfforts: ['low', 'high', 'max'], defaultEffort: 'high' })
  assert.equal(row.request.thinking.disableSupported, false)
  assert.equal(model('providers/moonshot', 'kimi-k3.2-flash'), undefined)
  assert.equal(spec(row.modelRef).metadata.legacyIdentity.match.exact.includes('k3.2-flash'), false)
})

test('MiniMax 高速版仅按量接入，Internal 多轮签名待客户端验收', () => {
  const api = 'providers/minimax'
  const plan = 'coding-plans/minimax-coding'
  const fast = model(api, 'MiniMax-M4-Highspeed')
  assert.deepEqual([fast.inputPrice, fast.outputPrice, fast.extra.cacheReadPrice], [10, 40, 0.6])
  assert.equal(fast.extra.adaptiveThinking, true)
  assert.equal(fast.extra.forcedToolChoiceUnsupported, true)
  assert.equal(model(plan, fast.modelName), undefined)
  assert.equal(spec('minimax:MiniMax-Internal-Model').lifecycle.selectable, false)
  for (const file of [api, plan]) {
    assert.equal(model(file, 'MiniMax-Internal-Model'), undefined)
    for (const id of ['MiniMax-M2.5', 'MiniMax-M2.5-highspeed', 'MiniMax-M2.7', 'MiniMax-M2.7-highspeed']) {
      assert.equal(model(file, id), undefined)
      assert.ok(data(file).tombstones.includes(id))
    }
    assert.ok(model(file, 'MiniMax-M3.1-Flash'))
  }
  for (const id of ['music-2.5', 'music-2.5+']) {
    assert.ok(data(api).tombstones.includes(id))
    assert.equal(model(api, id), undefined)
  }
  assert.ok(model(api, 'music-2.6'))
})

test('火山方舟按独立型号页确认窗口与音频费率，不使用空壳页作证据', () => {
  const dir = 'docs/model-sources/providers/volcengine'
  const sources = parseSourcePage(read(`${dir}/SOURCES.md`)).metadata.sources
  for (const id of ['doubao-seed-evolving', 'coze-2-2-turbo-261215', 'doubao-seed-2-2-turbo-261215']) {
    const archived = id === 'coze-2-2-turbo-261215'
    const row = archived ? archivedArkModel(id).fields : model('providers/volcengine', id)
    if (archived) assert.ok(data('providers/volcengine').tombstones.includes(id))
    assert.deepEqual([row.contextWindow, row.maxOutputTokens], [1048576, 262144])
    assert.ok(row.capabilities.includes('audio_understanding'))
    assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cacheHitPrice], [3, 15, 0.15])
    assert.deepEqual([row.extra.audioInputPrice, row.extra.audioCachedInputPrice], [45, 2.25])
    assert.equal(row.extra.reasoning.supportedEfforts.includes('ultra'), false)
    const page = parseSourcePage(read(`${dir}/models/${id}.md`))
    for (const rec of page.records) {
      assert.equal(rec.status, 'partial')
      for (const proof of rec.fieldSources) {
        const source = sources.find(item => item.id === proof.source)
        assert.equal(source.retrieval, 'fetched')
        assert.ok(source.contentSha256)
      }
    }
  }
})
