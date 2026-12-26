import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedArkModel } from './ark-history.mjs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const json = path => JSON.parse(read(path))
const catalog = json('compute/v2/catalog.json')
const spec = ref => catalog.specs.find(s => s.modelRef === ref)
const access = id => catalog.accesses.find(a => a.id === id)
const model = (file, name) => json(`compute/${file}.json`).models.find(m => m.modelName === name)
const sources = (supplier, id) => parseSourcePage(read(`docs/model-sources/providers/${supplier}/models/${id}.md`)).records
const options = {
  publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.218',
  now: '2026-12-26T00:00:00Z',
}

test('Seed 2.1 旧按量预算归档，短名与实际请求版本都从该入口移除', () => {
  const provider = access('provider-volcengine-001')
  for (const variant of ['pro', 'turbo']) {
    const id = `doubao-seed-2.1-${variant}`
    const { fields } = archivedArkModel(id)
    assert.equal(fields.apiModelId, `doubao-seed-2-1-${variant}-260628`)
    assert.deepEqual([fields.contextWindow, fields.maxOutputTokens], [262144, 262144])
    for (const name of [id, fields.apiModelId]) {
      assert.ok(provider.connection.tombstones.includes(name))
      assert.equal(model('providers/volcengine', name), undefined)
      assert.ok(!provider.models.some(m => m.apiModelId === name || m.request.upstreamModelId === name))
    }
    const kept = spec(`volcengine:${id}`)
    assert.equal(kept.facts.maxInputTokens, undefined)
    assert.notEqual(kept.routing.eligibleForAgent, true)
  }
})

test('Seedance 旧快照保留历史匹配，当前视频任务与同传短名分别核实', () => {
  for (const id of ['doubao-seedance-1.0-pro', 'doubao-seedance-1.0-pro-fast', 'doubao-seedance-1.5-pro']) {
    const s = spec(`volcengine:${id}`)
    assert.equal(s.lifecycle.status, 'historical')
    const row = json('compute/model-specs/volcengine.json').specs.find(item => item.id === id)
    assert.equal(s.metadata.recordedFacts.arkSnapshotShutdown.apiModelId, row.match.exact[0])
    assert.ok(catalog.accesses.every(a => !a.models.some(m => m.modelRef === s.modelRef)))
  }
  const video = sources('volcengine', 'doubao-seedance-2-0-260128')[0]
  assert.ok(video.fieldSources.some(f => f.field === 'extra.maxReferenceImages' && f.source === 'ark-video-api-v151'))
  for (const id of ['volc-simultaneous', 'volc-realtime-voice', 'volc-translation', 'volc-mega-tts-clone']) {
    assert.deepEqual(sources('volcengine', id).map(r => r.status), ['historical'])
    assert.equal(archivedArkModel(id).record.status, 'pending')
  }
})

test('可灵任务保持协议门控，按秒计费不能冒充人民币固定单次价格', () => {
  const provider = access('provider-kling-001')
  for (const m of provider.models) {
    const result = resolveEffectiveModel(spec(m.modelRef), m, { ...options, connection: provider.connection })
    assert.ok(result.blockedReasons.includes('unsupported-adapter'), m.apiModelId)
    assert.equal(model('providers/kling', m.apiModelId).extra?.pricePerGeneration, undefined)
  }
  assert.deepEqual(model('providers/kling', 'kling-v2-master').extra.supportedResolutions, ['1080p'])
  assert.equal(model('providers/kling', 'kling-v3').extra.maxVideoDuration, 15)
  for (const id of ['kling-v2', 'kling-v2-5-turbo-pro']) {
    assert.equal(model('providers/kling', id), undefined)
    assert.ok(provider.connection.tombstones.includes(id))
    assert.deepEqual(sources('kling', id).map(r => r.status), ['historical'])
  }
})

test('腾讯渠道日期公告不全局退役共享标识，其他平台短名仍须独立核验', () => {
  for (const [id, target] of [['hy3-preview', 'hy3'], ['hy3', 'hy4-flash']]) {
    const s = spec(`tencent:${id}`)
    assert.equal(s.metadata.recordedFacts.tokenHubRetirement.conditionalRedirect, target)
    assert.equal(s.lifecycle.retiredAt, undefined)
  }
  const old = sources('tencent', 'tc-code-latest').find(r => r.config === 'compute/coding-plans/tencent-token.json')
  assert.deepEqual(old.fieldSources.map(f => f.field), ['modelName', 'capabilities.1'])
  for (const [supplier, id] of [['kwai', 'kwai-coder'], ['infini', 'deepseek-v3']]) {
    assert.deepEqual(sources(supplier, id), [])
    const legacy = access(`provider-${supplier}-coding-001`)
    assert.deepEqual(legacy.models, [])
    assert.ok(legacy.connection.tombstones.includes(id))
  }
  {
    const supplier = 'moorethread', id = 'mt-coder'
    const [record] = sources(supplier, id)
    assert.equal(record.status, 'pending')
    assert.deepEqual(record.fieldSources, [])
    assert.equal(access(`provider-${supplier}-coding-001`).models.find(m => m.apiModelId === id).modelRef, null)
  }
})
