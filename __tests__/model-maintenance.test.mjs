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

test('停服与调价提示按精确接入和 UTC 日期检查，不修改价格或默认值', () => {
  const original = JSON.stringify([catalog, reviews, routes])
  const events = reviewDeadlines(catalog, reviews, routes, '2026-12-26')
  for (const id of ['codestral-latest', 'tts-1', 'tts-1-hd', 'gpt-4o', 'gpt-4o-mini', 'gpt-4.1', 'gpt-4.1-mini',
    'kimi-k2.6', 'kimi-k2.7-code', 'kimi-k2.7-code-highspeed']) {
    assert.ok(!events.some(e => e.id === id), id)
  }
  assert.equal(events.find(e => e.id === 'whisper-1').days, 62)
  assert.deepEqual(events.filter(e => e.id === 'qwen3-vl-plus').map(e => e.kind), ['停售', '停服'])
  assert.deepEqual(events.find(e => e.id === 'gpt-5.4-nano').defaults, ['fast'])
  assert.equal(events.filter(e => e.kind === '计价' && e.accessId === 'provider-google-001').length, 5)
  assert.ok(events.every(e => e.accessId !== 'provider-openrouter-001'))
  const due = reviewDeadlines(catalog, reviews, routes, '2027-02-26')
  assert.equal(due.find(e => e.id === 'whisper-1').days, 0)
  assert.equal(JSON.stringify([catalog, reviews, routes]), original)
  assert.throws(() => reviewDeadlines(catalog, reviews, routes, '2027-02-29'), /Invalid review date/)
  assert.throws(() => reviewDeadlines(catalog, [{...reviews[0], accessId: 'unknown'}], routes, '2027-01-01'), /Stale supplier review/)
})

test('独立巡检到期返回失败，预告阶段保持通过', () => {
  const script = fileURLToPath(new URL('../scripts/check-model-deadlines.mjs', import.meta.url))
  const run = date => spawnSync(process.execPath, [script, date], {encoding: 'utf8'})
  const early = run('2026-12-26')
  assert.equal(early.status, 0, early.stderr)
  assert.match(early.stdout, /预告.*停售.*qwen3-vl-plus/)
  assert.doesNotMatch(early.stdout, /codestral-latest|tts-1|kimi-k2\.7-code/)
  const due = run('2027-01-06')
  assert.equal(due.status, 1, due.stderr)
  assert.match(due.stdout, /到期.*停售.*provider-dashscope-001\/qwen3-vl-plus/)
  const retirement = run('2027-02-26')
  assert.equal(retirement.status, 1, retirement.stderr)
  assert.match(retirement.stdout, /到期.*停服.*provider-openai-001\/whisper-1/)
  assert.match(due.stdout, /预告.*gemini-4-carbon/)
})
