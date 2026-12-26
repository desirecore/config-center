import { archivedModel } from './model-history.mjs'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const provider = name => read(`compute/providers/${name}.json`)
const find = (name, id) => provider(name).models.find(m => m.modelName === id)
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const access = (name, id) => catalog.accesses.find(a => a.connection.id === name).models.find(m => m.apiModelId === id)

test('Kimi 原厂下线范围不跨套餐，K2.8 Preview 使用独立订阅窗口和推理档位', () => {
  const cloud = provider('moonshot')
  const old = ['8k', '32k', '128k'].flatMap(k => [`moonshot-v1-${k}`, `moonshot-v1-${k}-vision-preview`])
  for (const id of [...old, 'moonshot-v1-auto', 'kimi-k2.5']) {
    assert.ok(cloud.tombstones.includes(id), id)
    assert.equal(find('moonshot', id), undefined)
  }
  assert.notEqual(spec('moonshot:kimi-k2.5').lifecycle.status, 'historical')
  assert.equal(access('provider-dashscope-token-plan-001', 'kimi-k2.5').modelRef, 'moonshot:kimi-k2.5')
  assert.equal(spec('moonshot:kimi-k2.5').facts.contextWindow, 262144)
  assert.equal(spec('moonshot:kimi-k2.5').facts.maxOutputTokens, undefined)
  for (const plan of ['dashscope-coding', 'dashscope-token-plan']) {
    const m = access(`provider-${plan}-001`, 'kimi-k2.5')
    assert.equal(m.overrides.maxOutputTokens.value, 32768)
    assert.equal(m.overrides.maxOutputTokens.verification, 'local-policy-not-vendor-limit-proof')
  }
  const code = access('provider-moonshot-coding-001', 'kimi-for-coding')
  assert.equal(code.binding.kind, 'dynamic')
  assert.equal(code.modelRef, null)
  assert.deepEqual(code.billing, [])
  assert.equal(code.overrides.maxOutputTokens.value, null)
  const row = read('compute/coding-plans/moonshot-coding.json').models.find(m => m.modelName === 'kimi-for-coding')
  assert.equal(row.contextWindow, 1048576)
  assert.equal(row.maxOutputTokens, undefined)
  assert.deepEqual(row.extra.reasoning, { supportedEfforts: ['none', 'low', 'high', 'max'], defaultEffort: 'max' })
  assert.ok(row.capabilities.includes('video_understanding'))
  for (const id of ['kimi-k2.6', 'kimi-k2.7-code', 'kimi-k2.7-code-highspeed']) {
    assert.ok(cloud.tombstones.includes(id))
    assert.equal(find('moonshot', id), undefined)
    const model = archivedModel('moonshot', id).fields
    assert.equal(model.defaultTemperature, undefined)
    assert.equal(model.defaultTopP, undefined)
    assert.equal(model.extra.forcedToolChoiceUnsupported, true)
  }
})

test('百川总窗口不冒充最大输出，Plus 单独说明按次收费', () => {
  for (const [id, input, output] of [
    ['Baichuan-M3-Plus', 5, 9], ['Baichuan-M3', 10, 30],
    ['Baichuan-M2-Plus', 10, 30], ['Baichuan-M2', 2, 20],
  ]) {
    const model = find('baichuan', id)
    assert.deepEqual([model.contextWindow, model.inputPrice, model.outputPrice], [32000, input, output])
    assert.equal(model.maxOutputTokens, undefined)
    assert.equal(spec(`baichuan:${id}`).facts.maxOutputTokens, undefined)
    assert.equal(model.extra.pricingNotes?.includes('0.03') ?? false, id.endsWith('-Plus'))
  }
})

test('硅基流动只清退旧托管 ID，保留独立计费与本地 Ollama 的运行限制', () => {
  const hosted = provider('siliconflow')
  for (const id of ['Qwen/Qwen3-235B-A22B-Instruct-2507', 'Qwen/Qwen3-Coder-480B-A35B-Instruct']) {
    assert.ok(hosted.tombstones.includes(id))
    assert.equal(find('siliconflow', id), undefined)
  }
  const chat = find('siliconflow', 'Qwen/Qwen3.8-27B')
  assert.deepEqual([chat.contextWindow, chat.inputPrice, chat.outputPrice], [262144, 3, 12])
  assert.equal(chat.maxOutputTokens, undefined)
  assert.equal(access(hosted.id, chat.modelName).binding.kind, 'access-local')
  assert.equal(find('siliconflow', 'BAAI/bge-m3').inputPrice, 0)
  assert.equal(access('provider-local-ollama', 'llama3.1:70b').overrides.contextWindow.value, 131072)
})

test('旧 MiniMax 套餐不承诺固定日额度，按量视频和音乐保留独立计量', () => {
  const plan = read('compute/coding-plans/minimax-coding.json')
  for (const m of plan.models) assert.doesNotMatch(m.description, /\d+(张|个|字符|首)\/天/)
  assert.equal(find('minimax', 'S2V-01').extra.maxVideoDuration, 6)
  assert.equal(find('minimax', 'music-cover').extra.maxAudioDuration, 360)
  assert.match(find('minimax', 'MiniMax-Hailuo-2.3-Fast').extra.pricingNotes, /1080P 6 秒/)
  assert.equal(spec('minimax:music-2.5+').lifecycle.status, 'historical')
  assert.equal(spec('deepseek:deepseek-v4-flash-vision-exp').routing.eligibleForAgent, false)
  for (const s of catalog.specs.filter(s => s.lifecycle.status === 'historical')) {
    assert.notEqual(s.routing.eligibleForAgent, true, s.modelRef)
  }
})

test('Stability 的受管旧入口按 ID 与主机路径限定，其他云供应商不继承国内百度 family', () => {
  const rules = read('catalog/v2/retirements.json').rules.filter(r => r.providerId === 'provider-stability-001')
  assert.equal(rules.length, 1)
  assert.deepEqual(rules[0].origin, {exactHost: 'api.stability.ai', pathPrefix: '/v2beta'})
  assert.equal(rules[0].preserveCredentials, true)
  assert.equal(rules[0].vendorDomainShutdownConfirmed, false)
  assert.equal(rules[0].effectiveAt, '2026-12-11T04:59:00Z')
  const cn = spec('baidu:ernie-light-dt-1.0')
  assert.equal(cn.metadata.legacyIdentity.family, undefined)
  assert.deepEqual(cn.metadata.legacyIdentity.match, {exact: ['ernie-light-dt-1.0']})
  assert.equal(access('provider-openrouter-001', 'baidu/ernie-light-dt-1.0-intl').modelRef, null)
})

test('v151 两份逐项核查清单完整覆盖 v150 的基线文件和型号，不漏记同名套餐', async () => {
  const { createHash } = await import('node:crypto')
  // v150 (2324a7a) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 115, '30a978733b187c8bfd538eda84ff47d4ab2602168e9f6a2c6f5d498e7cc78fd6'],
    ['specs', 177, '7816c214defb78bbeecb91519e48cc289260c51279cdad9d0b3465f7522e2e66'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v151/${file}.md`, import.meta.url)
    const keys = readFileSync(url, 'utf8').split('\n').filter(line => line.startsWith('| [`')).map(line => {
      const [, config, model, note, evidence] = line.split('|')
      const name = text => text.match(/\[`([^`]+)`\]/)[1]
      assert.ok(note.trim())
      assert.match(evidence, /SOURCES\.md#[a-z0-9-]+/i)
      return `${name(config)}#${name(model)}`
    })
    assert.equal(keys.length, count)
    assert.equal(new Set(keys).size, count)
    assert.equal(createHash('sha256').update(keys.sort().join('\n')).digest('hex'), digest)
  }
})
