import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = name => JSON.parse(readFileSync(new URL('../compute/' + name + '.json', import.meta.url), 'utf8'))
const catalog = read('v2/catalog')
const direct = vendor => read('providers/' + vendor)
const spec = (vendor, id) => read('model-specs/' + vendor).specs.find(row => row.id === id)

function exactAccess(provider, vendor, id) {
  const access = catalog.accesses.find(entry => entry.id === provider.id)
  const matches = access.models.filter(model => model.apiModelId === id)
  assert.equal(matches.length, 1, id)
  const [model] = matches
  assert.equal(model.modelRef, vendor + ':' + id)
  assert.equal(model.binding.kind, 'exact')
  assert.deepEqual(model.billing, [])
  const shared = spec(vendor, id)
  assert.deepEqual(shared.match, { exact: [id] })
  assert.equal(shared.routing.eligibleForAgent, false)
  assert.equal(shared.routing.defaultReference, false)
  const projected = provider.models.find(row => row.modelName === id)
  assert.deepEqual(projected.serviceType, ['video_gen'])
  assert.deepEqual(projected.capabilities, shared.spec.capabilities)
  for (const [field, value] of Object.entries(shared.spec.extra)) {
    assert.deepEqual(projected.extra[field], value, id + '.' + field)
  }
  return projected
}

test('方舟视频优先列出 2.6 标准版，日期版本分别限制分辨率和素材数量', () => {
  const provider = direct('volcengine')
  const variants = [
    ['doubao-seedance-2-6-261215', ['720p', '1080p', '4K'], 30, 10],
    ['doubao-seedance-2-6-flash-261215', ['480p', '720p', '1080p'], 10, 5],
    ['doubao-seedance-2-5-260628', ['480p', '720p', '1080p', '4K'], 30, 10],
    ['doubao-seedance-2-5-flash-261115', ['480p', '720p'], 10, 5],
  ]
  const videos = provider.models.filter(row => row.serviceType.includes('video_gen')).map(row => row.modelName)
  assert.deepEqual(videos, [...variants.map(([id]) => id), 'doubao-seedance-2-0-260128'])
  for (const [id, resolutions, images, clips] of variants) {
    const { extra } = exactAccess(provider, 'volcengine', id)
    assert.equal(extra.endpoint, '/contents/generations/tasks')
    assert.deepEqual(extra.supportedResolutions, resolutions)
    assert.equal(extra.maxVideoDuration, 30)
    assert.equal(extra.fps, 24)
    assert.deepEqual([extra.maxReferenceImages, extra.maxReferenceVideos, extra.maxReferenceAudios], [images, clips, clips])
  }
})

test('百炼直接接入保留万相 3.0，万相 2.7 文生视频不接受图片输入', () => {
  const provider = direct('dashscope')
  const row = exactAccess(provider, 'wan', 'wan2.7-t2v')
  assert.deepEqual(row.capabilities, ['video_generation', 'text_to_video'])
  assert.deepEqual(row.extra.supportedResolutions, ['720P', '1080P'])
  assert.equal(row.extra.maxVideoDuration, 15)
  assert.equal(row.extra.endpoint, '/services/aigc/video-generation/video-synthesis')
  const ids = provider.models.map(item => item.modelName)
  for (const id of ['wan3.0-video', 'wan3.0-video-prime']) {
    assert.ok(ids.includes(id) && ids.indexOf(id) < ids.indexOf(row.modelName))
  }
})

test('空间域名、套餐专属路径和原生视频 V2 不借用旧接入，也不改写跨平台默认映射', () => {
  for (const id of ['happywan', 'happywan-prime']) {
    const { extra } = spec('wan', id).spec
    assert.equal(extra.maxVideoDuration, 45)
    assert.equal(extra.supportedResolutions.includes('4K'), id === 'happywan-prime')
    assert.deepEqual([extra.maxReferenceImages, extra.maxReferenceVideos, extra.maxReferenceAudios], [50, 10, 10])
    assert.ok(!direct('dashscope').models.some(row => row.modelName === id))
  }
  const plan = read('coding-plans/dashscope-token-plan')
  assert.ok(!plan.services.includes('video_gen'))
  assert.ok(!plan.models.some(row => /^happywan|^wan3\.0-video/.test(row.modelName)))
  for (const id of ['MiniMax-H3-Highspeed', 'MiniMax-H3-Lite']) {
    const { extra } = spec('minimax', id).spec
    assert.deepEqual(extra.supportedResolutions, ['480P', '768P'])
    assert.equal(extra.maxVideoDuration, 15)
  }
  assert.ok(!direct('minimax').models.some(row => row.modelName.startsWith('MiniMax-H3')))
  assert.deepEqual(read('service-map').video_gen, { modelName: 'MiniMax-Hailuo-2.3', providerId: 'provider-minimax-001' })
})
