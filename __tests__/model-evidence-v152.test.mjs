import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const provider = name => read(`compute/providers/${name}.json`)
const find = (name, id) => provider(name).models.find(m => m.modelName === id)
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const access = (name, id) => catalog.accesses.find(a => a.connection.id === name).models.find(m => m.apiModelId === id)

test('同传不再默认指向通用对话协议，旧 ID 只有历史规格和下架记录', () => {
  const serviceMap = read('compute/service-map.json')
  assert.ok(!Object.hasOwn(serviceMap, 'simultaneous_interpret'))
  assert.ok(!Object.values(serviceMap).some(m => m.modelName === 'volc-simultaneous'))
  assert.equal(find('volcengine', 'volc-simultaneous'), undefined)
  assert.ok(provider('volcengine').tombstones.includes('volc-simultaneous'))
  assert.equal(spec('volcengine:volc-simultaneous').lifecycle.status, 'historical')
})

test('夸娥云独立凭据与精确大写型号不继承其他 GLM 套餐，旧接入不借用官方限额', () => {
  const kuae = read('compute/coding-plans/moorethread-kuae-coding.json')
  const old = read('compute/coding-plans/moorethread-coding.json')
  assert.equal(kuae.enabled, false)
  assert.equal(kuae.apiKeyVerified, false)
  assert.equal(kuae.baseUrl, 'https://coding-plan-endpoint.kuaecloud.net/v1')
  assert.notEqual(kuae.baseUrl, old.baseUrl)
  assert.equal(kuae.apiKeyRef, 'moorethread-kuae-coding')
  assert.notEqual(kuae.apiKeyRef, old.apiKeyRef)
  assert.deepEqual(kuae.models.map(m => m.modelName), ['GLM-4.7'])
  assert.ok(old.models.some(m => m.modelName === 'mt-coder'))
  for (const plan of [kuae, read('compute/coding-plans/infini-coding.json')]) {
    const row = plan.models[0]
    const entry = access(plan.id, row.modelName)
    assert.equal(entry.binding.kind, 'access-local')
    assert.equal(entry.modelRef, null)
    assert.deepEqual(entry.billing, [])
    for (const key of ['contextWindow', 'maxOutputTokens', 'inputPrice', 'outputPrice']) {
      assert.equal(row[key], undefined)
      assert.equal(entry.overrides[key], undefined)
    }
  }
})

test('可灵模式不作视频型号，混元视觉短名不借用日期版本限制', () => {
  for (const id of ['kling-v2', 'kling-v2-5-turbo-pro']) {
    const legacy = spec('kling:' + id)
    assert.equal(legacy.lifecycle.status, 'historical')
    assert.deepEqual(legacy.metadata.legacyIdentity.match, { exact: [id] })
  }
  assert.deepEqual(find('kling', 'kling-v2-5-turbo').extra.supportedResolutions, ['720p', '1080p'])
  const tc = read('compute/model-specs/tencent.json').specs
  const vision = tc.find(s => s.id === 'hunyuan-turbos-vision').spec
  assert.deepEqual([vision.contextWindow, vision.maxOutputTokens, vision.supportsReasoning], [32000, 8000, false])
  for (const id of ['hunyuan-t1-vision', 'hunyuan-2.0-thinking-20251109', 'hunyuan-2.0-instruct-20251111']) {
    const row = tc.find(s => s.id === id)
    assert.deepEqual(row.match, { exact: [id] })
    assert.equal(row.spec.contextWindow, undefined)
    assert.equal(row.spec.maxOutputTokens, undefined)
  }
})

test('MiniMax 六项旧套餐媒体限制按接口独立保留，不给出按量价格', () => {
  const plan = read('compute/coding-plans/minimax-coding.json')
  for (const [prefix, suffixes, field, value] of [
    ['speech-2.8-', ['hd', 'turbo'], 'maxTextLength', 9999],
    ['image-01', ['', '-live'], 'maxPromptLength', 1500],
    ['MiniMax-Hailuo-2.3', ['', '-Fast'], 'maxVideoDuration', 10],
  ]) {
    for (const suffix of suffixes) {
      const id = prefix + suffix
      const model = plan.models.find(m => m.modelName === id)
      assert.equal(model.extra[field], value)
      assert.deepEqual(access(plan.id, id).billing, [])
      if (field === 'maxVideoDuration') {
        assert.deepEqual(model.extra.supportedResolutions, ['768p', '1080p'])
        assert.match(model.description, /1080[Pp].*6/)
      }
    }
  }
})

test('v152 两份逐项核查清单完整覆盖 v151 的基线文件和型号，不漏记同名套餐', async () => {
  const { createHash } = await import('node:crypto')
  // v151 (a82409e) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 55, '5c82f930536e9104563f98aeaf08e8fee5c81572f2e2e48c3fce11a73af95b3a'],
    ['specs', 54, '65c25f5f60fa5a3bdf75dfb271303e0c8e573a1f9cf852da7b383c8fbf64fb95'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v152/${file}.md`, import.meta.url)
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
