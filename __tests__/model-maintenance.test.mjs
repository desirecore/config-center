import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { reviewDeadlines } from '../scripts/check-model-deadlines.mjs'
import { validateMediaBeta } from '../scripts/catalog-v2/media-beta.mjs'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const reviews = read('docs/data-maintenance/supplier-reviews.json')
const routes = read('compute/service-map.json')
const provider = name => read(`compute/providers/${name}.json`)

test('默认语音使用独立 MiniMax 按量入口和可解码的单声道 PCM 协议', () => {
  const mini = provider('minimax')
  assert.deepEqual(routes.tts, { modelName: 'speech-2.8-turbo', providerId: mini.id })
  assert.equal(mini.enabled, false)
  assert.notEqual(mini.apiKeyRef, provider('openai').apiKeyRef)
  const row = mini.models.find(m => m.modelName === routes.tts.modelName)
  assert.equal(row.extra.pricePerMillionCharacters, 200)
  assert.equal(row.extra.maxTextLength, 9999)
  assert.deepEqual(row.extra.supportedFormats, ['mp3', 'wav', 'pcm', 'flac'])
  const spec = read('compute/model-specs/minimax.json').specs.find(s => s.id === row.modelName)
  const speech = spec.spec.extra.speech
  assert.equal(speech.protocol, 'minimax-t2a-http')
  assert.equal(speech.defaultVoice, 'female-shaonv')
  assert.ok(speech.outputFormats.includes('pcm16le') && speech.sampleRates.includes(24000))
  assert.match(mini.models.find(m => m.modelName === routes.music_gen.modelName).description, /历史付费用户/)
})

test('Seedream 4.0 按新 ID 发布，长日期兼容名不与停服型号共用', () => {
  const ark = provider('volcengine')
  const old = 'doubao-seedream-4-0-250828'
  const id = 'doubao-seedream-4-0-260415'
  assert.ok(ark.tombstones.includes(old))
  assert.ok(!ark.models.some(m => m.modelName === old))
  const row = ark.models.find(m => m.modelName === id)
  assert.deepEqual(row.extra.supportedSizes, ['1K', '2K', '4K'])
  assert.equal(row.extra.pricePerImage, 0.2)
  assert.equal(row.inputPrice, undefined)
  const spec = read('compute/model-specs/volcengine.json').specs.find(s => s.id === id)
  assert.deepEqual(spec.match, { exact: [id, 'doubao-seedream-4-0-20260415'] })
  const beta = validateMediaBeta().catalog.accesses.find(a => a.id === ark.id)
  const model = beta.models.find(m => m.apiModelId === id)
  assert.equal(model.modelRef, `volcengine:${id}`)
  const profile = model.request.constraints.mediaGeneration
  assert.equal(profile.protocol, 'volcengine-seedream')
  assert.equal(profile.capabilities.maxForwardedReferenceImages, 10)
  assert.equal(profile.capabilities.maxForwardedReferenceImages, row.extra.maxFusionImages)
})

test('旧图像入口只推荐已支持的按量端点，清退型号仍保留精确墓碑', () => {
  for (const [slug, retired, disabled] of [
    ['openai', ['gpt-image-2', 'gpt-image-2-2026-04-21'], 2],
    ['dashscope', ['wan2.6-t2i', 'wan2.2-t2i-plus'], 7],
  ]) {
    const legacy = provider(slug)
    const access = catalog.accesses.find(a => a.id === legacy.id)
    assert.ok(!legacy.services.includes('image_gen'))
    assert.ok(!legacy.models.some(m => [m.serviceType].flat().includes('image_gen')))
    for (const id of retired) {
      assert.ok(legacy.tombstones.includes(id))
      assert.ok(!legacy.models.some(m => m.modelName === id))
    }
    const unavailable = access.models.filter(m => m.protocol?.adapterId === `required-adapter:image_gen:${slug}`)
    assert.equal(unavailable.length, disabled)
    for (const model of unavailable) {
      const record = legacy.models.find(m => m.modelName === model.apiModelId)
      assert.deepEqual(record.serviceType, [])
      assert.equal(record.extra.verified, false)
      assert.equal(model.protocol.state, 'unsupported')
      assert.ok(catalog.specs.find(s => s.modelRef === model.modelRef).facts.serviceType.includes('image_gen'))
    }
  }
  const minimax = provider('minimax')
  assert.deepEqual(routes.image_gen, { modelName: 'image-01', providerId: minimax.id })
  assert.equal(minimax.mediaBaseUrl, 'https://api.minimaxi.com/v1')
  for (const [slug, modelId] of [['minimax', 'image-01'], ['volcengine', 'doubao-seedream-4-0-260415']]) {
    const available = provider(slug)
    const row = available.models.find(m => m.modelName === modelId)
    assert.ok(available.services.includes('image_gen'))
    assert.ok([row.serviceType].flat().includes('image_gen'))
    assert.notEqual(row.extra?.verified, false)
  }
})

test('图像回退规则只认受管原端点与确切的历史图像型号', () => {
  const rules = read('catalog/v2/retirements.json').imageModelFallbacks
  assert.deepEqual(rules.map(rule => rule.providerId), ['provider-openai-001', 'provider-dashscope-001'])
  assert.deepEqual(rules.flatMap(rule => rule.modelIds), [
    'gpt-image-2', 'gpt-image-2-2026-04-21', 'wan2.6-t2i', 'wan2.2-t2i-plus',
  ])
  for (const rule of rules) {
    const access = catalog.accesses.find(item => item.id === rule.providerId)
    assert.equal(rule.baseUrl, access.connection.baseUrl)
    assert.equal(new URL(rule.baseUrl).protocol, 'https:')
    for (const modelId of rule.modelIds) {
      assert.ok(access.connection.tombstones.includes(modelId))
      assert.ok(!access.models.some(model => model.apiModelId === modelId))
      const spec = catalog.specs.find(s => s.identity.vendor === (rule.providerId === 'provider-openai-001' ? 'openai' : 'qwen')
        && s.metadata.legacyIdentity.match?.exact?.includes(modelId))
      assert.equal(spec.lifecycle.status, 'historical')
      assert.ok(spec.facts.serviceType.includes('image_gen'))
    }
  }
})

test('停服与调价提示按精确接入和 UTC 日期检查，不修改价格或默认值', () => {
  const original = JSON.stringify([catalog, reviews, routes])
  const events = reviewDeadlines(catalog, reviews, routes, '2026-12-26')
  for (const id of ['codestral-latest', 'tts-1', 'tts-1-hd', 'gpt-4o', 'gpt-4o-mini', 'gpt-4.1', 'gpt-4.1-mini',
    'kimi-k2.6', 'kimi-k2.7-code', 'kimi-k2.7-code-highspeed', 'whisper-1', 'qwen3-vl-plus', 'gpt-5.4-nano']) {
    assert.ok(!events.some(e => e.id === id), id)
  }
  const lite = events.find(e => e.id === 'gemini-3.1-flash-lite')
  assert.equal(lite.kind, '复核')
  assert.equal(lite.date, '2027-03-07')
  assert.equal(events.filter(e => e.kind === '计价' && e.accessId === 'provider-google-001').length, 5)
  assert.ok(events.every(e => e.accessId !== 'provider-openrouter-001'))
  const due = reviewDeadlines(catalog, reviews, routes, '2027-03-07')
  assert.equal(due.find(e => e.id === lite.id).days, 0)
  assert.equal(JSON.stringify([catalog, reviews, routes]), original)
  assert.throws(() => reviewDeadlines(catalog, reviews, routes, '2027-02-29'), /Invalid review date/)
  assert.throws(() => reviewDeadlines(catalog, [{...reviews[0], accessId: 'unknown'}], routes, '2027-01-01'), /Stale supplier review/)
})

test('独立巡检到期返回失败，预告阶段保持通过', () => {
  const script = fileURLToPath(new URL('../scripts/check-model-deadlines.mjs', import.meta.url))
  const run = date => spawnSync(process.execPath, [script, date], {encoding: 'utf8'})
  const early = run('2026-12-26')
  assert.equal(early.status, 0, early.stderr)
  assert.match(early.stdout, /预告.*计价.*gemini-3.8-flash/)
  assert.doesNotMatch(early.stdout, /codestral-latest|tts-1|kimi-k2\.7-code/)
  const due = run('2027-01-01')
  assert.equal(due.status, 1, due.stderr)
  assert.match(due.stdout, /到期.*计价.*provider-google-001\/gemini-3.8-flash/)
  const review = run('2027-03-07')
  assert.equal(review.status, 1, review.stderr)
  assert.match(review.stdout, /到期.*复核.*provider-google-001\/gemini-3.1-flash-lite/)
  assert.match(due.stdout, /预告.*gemini-4-carbon/)
})
