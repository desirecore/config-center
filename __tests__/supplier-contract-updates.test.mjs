import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { parseSourcePage } from '../scripts/validate-sources.mjs'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const read = path => JSON.parse(readFileSync(join(root, path), 'utf8'))
test('Kimi domestic token prices remain distinct from write TTL and subscription prices', () => {
  const provider = read('compute/providers/moonshot.json')
  const model = provider.models.find(item => item.modelName === 'kimi-k3')
  assert.equal(provider.priceCurrency, 'CNY')
  assert.deepEqual([model.inputPrice, model.outputPrice, model.extra.cacheHitPrice], [20, 100, 2])
  assert.equal(model.maxOutputTokens, 1048576)
  assert.match(model.extra.pricingNotes, /5 分钟写入 20，1 小时写入 40/)
  const page = parseSourcePage(readFileSync(join(root, 'docs/model-sources/providers/moonshot/models/kimi-k3.md'), 'utf8'))
  const proof = page.records.find(item => item.config === 'compute/providers/moonshot.json').fieldSources
  for (const field of ['inputPrice', 'outputPrice', 'extra.cacheHitPrice', 'extra.pricingNotes']) assert.ok(proof.some(item => item.field === field && item.source === 'km-price-v157'))
})
test('Xiaomi normal API prices do not use batch rates or ASR duration as token prices', () => {
  const provider = read('compute/providers/xiaomi.json')
  const pro = provider.models.find(item => item.modelName === 'mimo-v2.6-pro')
  assert.deepEqual([pro.inputPrice, pro.outputPrice, pro.extra.cachedInputPrice], [3, 6, 0.025])
  const asr = provider.models.find(item => item.modelName === 'mimo-v2.5-asr')
  assert.equal(asr.inputPrice, undefined)
  assert.equal(asr.outputPrice, undefined)
  const fast = provider.models.find(item => item.modelName === 'mimo-v2.6-pro-ultraspeed')
  assert.deepEqual([fast.inputPrice, fast.outputPrice], [30, 60])
})
test('Baidu Coding Plan does not inherit native ERNIE vision or obsolete quota multipliers', () => {
  const plan = read('compute/coding-plans/baidu-coding.json')
  assert.equal(plan.models.some(item => item.capabilities?.includes('vision')), false)
  assert.ok(plan.tombstones.includes('glm-5.1'))
  assert.ok(!plan.models.some(item => item.modelName === 'glm-5.1'))
  assert.doesNotMatch(plan.models.find(item => item.modelName === 'qianfan-code-latest').description, /抵扣|×\d/)
  assert.deepEqual(plan.codingPlan.quotas, {})
  const api = read('compute/providers/baidu.json')
  assert.ok(api.tombstones.includes('ernie-5.0'))
  assert.ok(!api.models.some(item => item.modelName === 'ernie-5.0'))
  assert.ok(read('compute/model-specs/baidu.json').specs.find(item => item.id === 'ernie-5.0').spec.capabilities.includes('vision'))
})
test('JavaScript shell pages cannot silently become verified Volcengine parameters', () => {
  const directory = join(root, 'docs/model-sources/providers/volcengine/models')
  const sources = parseSourcePage(readFileSync(join(directory, '../SOURCES.md'), 'utf8')).metadata.sources
  const fetched = new Set(sources.filter(source => source.retrieval === 'fetched').map(source => source.id))
  const shared = ['doubao-seed-evolving', 'coze-2-2-turbo-261215', 'doubao-seed-2-2-turbo-261215', 'doubao-seedream-4-0-260415']
  const historical = new Set(['doubao-seedance-1.0-pro', 'doubao-seedance-1.0-pro-fast', 'doubao-seedance-1.5-pro'])
  const retiredSeedSnapshots = new Set(['doubao-seed-2-0-lite-260215', 'doubao-seed-2-0-mini-260215'])
  const archivedShortNames = new Set([
    'doubao-seed-2.0-pro', 'doubao-seed-2.0-code', 'doubao-seed-code', 'doubao-seed-1.8',
    'doubao-seed-1.6', 'doubao-seed-1.6-flash', 'doubao-seed-1.6-lite', 'doubao-seed-1.6-thinking',
    'doubao-seed-1.6-vision', 'deepseek-r1', 'deepseek-v3.2', 'doubao-embedding', 'doubao-embedding-large',
    'volc-mega-tts-clone', 'volc-realtime-voice', 'volc-simultaneous', 'volc-translation',
    'coze-2.2-turbo', 'doubao-seed-2.1-lite', 'deepseek-v4.1-flash-economy',
  ])
  const videoSnapshots = [
    'doubao-seedance-2-6-261215', 'doubao-seedance-2-6-flash-261215',
    'doubao-seedance-2-5-260628', 'doubao-seedance-2-5-flash-261115',
  ]
  const allowed = {
    'compute/coding-plans/volcengine-coding.json': new Set(['ark-code-latest', 'doubao-seed-2.2-turbo', 'glm-5.4', 'deepseek-v4.1-flash-1214']),
    'compute/providers/volcengine.json': new Set([...videoSnapshots, 'doubao-seed-evolving', 'doubao-seed-2-2-turbo-261215', 'doubao-seedream-4-0-260415', 'doubao-seedance-2-0-260128']),
    'compute/model-specs/volcengine.json': new Set([...shared, ...videoSnapshots,
      'doubao-seed-2.1-pro', 'doubao-seed-2.0-mini', 'doubao-seed-2.2-turbo', 'doubao-seed-2.1-turbo',
      'doubao-seedance-2.0', 'doubao-seedance-2.0-fast', 'doubao-seedance-2.0-mini', 'doubao-seed-2.0-lite']),
  }
  for (const file of readdirSync(directory)) {
    const page = parseSourcePage(readFileSync(join(directory, file), 'utf8'))
    for (const record of page.records) {
      if (retiredSeedSnapshots.has(record.id)) {
        assert.equal(record.config, 'compute/model-specs/volcengine.json')
        assert.equal(record.status, 'historical')
        assert.deepEqual(record.fieldSources.map(f => [f.field, f.source]), [['id', 'ark-eos-v152']])
        assert.ok(fetched.has('ark-eos-v152'))
      } else if (historical.has(record.id)) {
        assert.equal(record.config, 'compute/model-specs/volcengine.json')
        assert.equal(record.status, 'historical')
        assert.deepEqual(record.fieldSources.map(f => [f.field, f.source]), [['match.exact.0', 'ark-eosmd-v151']])
        assert.ok(fetched.has('ark-eosmd-v151'))
      } else if (archivedShortNames.has(record.id)) {
        assert.equal(record.config, 'compute/model-specs/volcengine.json')
        assert.equal(record.status, 'historical', record.id)
        for (const field of record.fieldSources) {
          assert.equal(field.field, 'id')
          assert.ok(fetched.has(field.source), field.source)
        }
      } else if (record.id === 'doubao-seed-2-1-lite-260915-decision') {
        assert.equal(record.config, 'compute/providers/volcengine.json')
        assert.equal(record.status, 'partial')
        assert.deepEqual(record.fieldSources.map(f => [f.field, f.source]), [['apiModelId', 'ark-decision-beta']])
        assert.ok(fetched.has('ark-decision-beta'))
      } else if (allowed[record.config]?.has(record.id)) {
        assert.equal(record.status, 'partial', record.id)
        assert.ok(record.fieldSources.length > 0)
        for (const field of record.fieldSources) {
          assert.ok(fetched.has(field.source), field.source)
          if (videoSnapshots.includes(record.id)) {
            assert.equal(field.source, 'ark-video-v163')
          } else if (field.source === 'ark-video-fees-20261228') {
            assert.equal(record.config, 'compute/providers/volcengine.json')
            assert.equal(record.id, 'doubao-seedance-2-0-260128')
            assert.equal(field.field, 'extra.pricingNotes')
          } else if (field.source === 'ark-cp-release-v154') {
            assert.equal(record.id, 'doubao-seed-2.2-turbo')
            assert.equal(field.field, record.config.includes('coding-plans') ? 'capabilities.5' : 'spec.capabilities.5')
          } else if (field.source === 'ark-think-v158') {
            assert.equal(record.config, 'compute/providers/volcengine.json')
            assert.equal(record.id, 'doubao-seed-evolving')
            assert.equal(field.field, 'extra.reasoning.supportedEfforts')
          } else if (field.source === 'ark-chat-defaults-v159') {
            assert.equal(record.config, 'compute/model-specs/volcengine.json')
            assert.ok(['doubao-seed-2.0-lite', 'doubao-seed-2.0-mini'].includes(record.id))
            assert.equal(field.field, 'spec.defaultTemperature')
          } else if (field.source === 'ark-catalog-id-v159') {
            assert.equal(record.config, 'compute/model-specs/volcengine.json')
            assert.match(field.field, /^match\.exact\.[01]$/)
          } else if (field.source === 'ark-cp-pi-v152') {
            assert.equal(record.id, 'ark-code-latest')
            assert.ok(['serviceType.0', 'capabilities.2'].includes(field.field))
          } else if (record.config.includes('coding-plans')) assert.match(field.source, /^ark-cp-(?:list-20261226|v151|v152)$/)
          else if (field.source.endsWith('-v152')) {
            assert.match(field.source, /^ark-(?:registry|launch26|fees|cp|cp-eos|migration|sdk-(?:agentkit|app|seed|kb|node))-v152$/)
          }
          else if (shared.slice(0, 3).includes(record.id)) assert.match(field.source, /^volcengine-(?:turbo|news|price)-20261226$/)
          else if (field.source.endsWith('-v151')) assert.match(field.source, /^ark-(?:table|vidref|video-api|cp)-v151$/)
          else assert.match(field.source, /^ark-(?:cp-list|api-list|text-fees|seedream|image|image-price)-20261226$/)
        }
      } else {
        assert.equal(record.status, 'pending', record.id)
        assert.deepEqual(record.fieldSources, [])
      }
    }
  }
})

const catalog = read('catalog/v2/catalog.json')
const access = (file, id) => catalog.accesses.find(item => item.metadata.sourceFile === file).models.find(item => item.apiModelId === id)
const effective = (file, id) => {
  const connection = catalog.accesses.find(item => item.metadata.sourceFile === file).connection
  const model = access(file, id)
  const spec = catalog.specs.find(item => item.modelRef === model.modelRef)
  return resolveEffectiveModel(spec, model, {
    publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '999.0.0',
    now: '2026-10-28T00:00:00Z', connection,
  })
}
test('October additions are exact identities and do not enlarge default automatic routing', () => {
  const additions = ['gpt-6.1-terra', 'claude-haiku-5-5', 'MiniMax-M3.1-Flash', 'kimi-k3.1-pro', 'kimi-k3.1-pro-highspeed', 'gemini-4-argon', 'mistral-large-4']
  for (const id of additions) {
    const specs = catalog.specs.filter(item => item.identity.canonicalModelId === id)
    assert.equal(specs.length, 1, id)
    assert.equal(specs[0].routing.eligibleForAgent, false, id)
    assert.equal(specs[0].routing.defaultReference, false, id)
    assert.equal(specs[0].metadata.legacyIdentity.match.patterns, undefined, id)
    for (const endpoint of catalog.accesses) for (const model of endpoint.models.filter(item => item.modelRef === specs[0].modelRef)) {
      assert.equal(model.binding.kind, 'exact', model.apiModelId)
      const result = effective(endpoint.metadata.sourceFile, model.apiModelId)
      assert.equal(result.eligibleForCall, true, `${endpoint.id}:${model.apiModelId}`)
      assert.equal(result.eligibleForAutoRouting, false, model.apiModelId)
      assert.deepEqual(result.pendingOverrides, [], model.apiModelId)
    }
  }
  assert.equal(catalog.publication.state, 'candidate')
  assert.equal(catalog.publication.requiredClientVersion, null)
})
test('Terra native tools use Responses, independent input limit and subscription billing remain separate', () => {
  const result = effective('compute/providers/openai.json', 'gpt-6.1-terra')
  assert.equal(result.apiFormat, 'openai-responses')
  assert.equal(result.facts.contextWindow, 1050000)
  assert.equal(result.facts.maxInputTokens, 922000)
  assert.equal(result.facts.maxOutputTokens, 128000)
  assert.ok(result.request.reasoning.supportedEfforts.includes('none'))
  const api = read('compute/providers/openai.json').models.find(item => item.modelName === 'gpt-6.1-terra')
  assert.deepEqual([api.inputPrice, api.outputPrice, api.extra.cachedInputPrice], [1, 5, 0.05])
  const subscription = effective('compute/providers/openai-codex.json', 'gpt-6.1-terra')
  assert.equal(subscription.apiFormat, 'openai-codex-responses')
  assert.deepEqual(subscription.billing, [])
  assert.equal(subscription.request.reasoning.supportedEfforts.includes('none'), false)
})
test('Haiku tier and cache prices cannot collapse to its headline minimum or Batch output limit', () => {
  const model = read('compute/providers/anthropic.json').models.find(item => item.modelName === 'claude-haiku-5-5')
  assert.equal(model.maxOutputTokens, 128000)
  assert.deepEqual(model.extra.pricingTiers, [
    { maxInputTokens: 100000, inputPrice: 0.1, outputPrice: 0.5, cacheReadPrice: 0.01 },
    { maxInputTokens: 1000000, inputPrice: 0.5, outputPrice: 2.5, cacheReadPrice: 0.05 },
  ])
  for (const file of ['compute/providers/anthropic.json', 'compute/providers/anthropic-claude.json']) {
    const result = effective(file, 'claude-haiku-5-5')
    assert.equal(result.request.adaptiveThinking, true)
    assert.equal(result.request.reasoning.defaultEffort, 'medium')
    assert.deepEqual(result.request.reasoning.supportedEfforts, ['low', 'medium', 'high', 'xhigh', 'max'])
    assert.equal(result.facts.constraints.samplingParametersDeprecated, true)
    assert.equal(result.facts.constraints.forcedToolChoiceUnsupported, undefined)
    assert.equal(result.request.thinkingRoundTrip.protocol, 'anthropic-messages')
    assert.equal(result.request.thinkingRoundTrip.enabled, true)
    assert.equal(result.request.thinkingToolTurnValidation, 'accepts-thinkless')
  }
  assert.equal(effective('compute/providers/openrouter.json', 'anthropic/claude-haiku-5.5').request.adaptiveThinking, undefined)
})
test('MiniMax GA replaces the retired preview without mixing the native and hosted window or prices', () => {
  const plan = read('compute/coding-plans/minimax-coding.json')
  assert.equal(plan.models.some(item => item.modelName === 'MiniMax-M3.1-Flash-Preview'), false)
  assert.ok(plan.tombstones.includes('MiniMax-M3.1-Flash-Preview'))
  assert.equal(catalog.specs.find(item => item.modelRef === 'minimax:MiniMax-M3.1-Flash-Preview').lifecycle.status, 'historical')
  for (const file of ['compute/providers/minimax.json', 'compute/coding-plans/minimax-coding.json']) {
    const result = effective(file, 'MiniMax-M3.1-Flash')
    assert.equal(result.facts.contextWindow, 1000000)
    assert.equal(result.facts.maxOutputTokens, 524288)
    assert.equal(result.facts.constraints.thinkingOnly, true)
    assert.equal(result.request.adaptiveThinking, true)
    assert.equal(result.request.reasoning.defaultEffort, 'max')
  }
  const native = read('compute/providers/minimax.json').models.find(item => item.modelName === 'MiniMax-M3.1-Flash')
  const hosted = read('compute/providers/openrouter.json').models.find(item => item.modelName === 'minimax/minimax-m3.1-flash')
  assert.deepEqual([native.inputPrice, native.outputPrice, native.extra.cacheReadPrice], [1, 4, 0.1])
  assert.deepEqual([hosted.inputPrice, hosted.outputPrice, hosted.extra.cachedInputPrice], [0.15, 0.6, 0.015])
  assert.match(hosted.extra.pricingNotes, /UTC 15:00.*01:00.*0\.075\/0\.30\/0\.0075.*其余为 0\.15\/0\.60\/0\.015/)
  const resolved = effective('compute/providers/openrouter.json', hosted.modelName)
  assert.deepEqual([resolved.facts.contextWindow, resolved.facts.maxOutputTokens], [1000000, 131072])
  assert.equal(resolved.provenance.contextWindow.owner, 'access')
  assert.equal(resolved.provenance.maxOutputTokens.owner, 'access')
  assert.equal(resolved.request.adaptiveThinking, undefined)
})
test('Kimi API and Code retain distinct request IDs, defaults, tier caps and unknown subscription output', () => {
  for (const [apiId, codeId, window, input, output] of [
    ['kimi-k3.1-pro', 'k3.1-pro', 262144, 13, 68],
    ['kimi-k3.1-pro-highspeed', 'k3.1-pro-highspeed', 1048576, 26, 136],
  ]) {
    const api = effective('compute/providers/moonshot.json', apiId)
    const code = effective('compute/coding-plans/moonshot-coding.json', codeId)
    assert.equal(api.request.reasoning.defaultEffort, 'max')
    assert.equal(api.facts.maxOutputTokens, 1048576)
    assert.equal(code.request.reasoning.defaultEffort, 'high')
    assert.equal(code.apiModelId, codeId)
    assert.equal(code.facts.contextWindow, window)
    assert.equal(code.facts.maxOutputTokens, null)
    assert.deepEqual(code.billing, [])
    assert.equal(code.facts.constraints.thinkingOnly, true)
    const legacy = read('compute/coding-plans/moonshot-coding.json').models.find(item => item.modelName === codeId)
    assert.equal(legacy.maxOutputTokens, undefined)
    const row = read('compute/providers/moonshot.json').models.find(item => item.modelName === apiId)
    assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cacheHitPrice], [input, output, 1.3])
    assert.equal(api.request.thinking.preserveReasoningContent, true)
  }
})
test('Gemini synchronous access cannot claim long decode while the hosted output contract remains independent', () => {
  const native = effective('compute/providers/google.json', 'gemini-4-carbon')
  assert.equal(native.apiFormat, 'google-generative-ai')
  assert.equal(native.facts.contextWindow, 1048576)
  assert.equal(native.facts.maxOutputTokens, 32768)
  assert.equal(native.request.reasoning.defaultEffort, 'medium')
  const hosted = effective('compute/providers/openrouter.json', 'google/gemini-4-argon')
  assert.equal(hosted.facts.maxOutputTokens, 943718)
  assert.deepEqual(hosted.pendingOverrides, [])
  assert.equal(catalog.specs.find(item => item.modelRef === 'google:gemini-4-argon').facts.maxOutputTokens, 65536)
  const row = read('compute/providers/google.json').models.find(item => item.modelName === 'gemini-4-carbon')
  assert.match(row.extra.pricingNotes, /2026-12-01/)
  const argon = catalog.specs.find(item => item.modelRef === 'google:gemini-4-argon')
  assert.equal(argon.metadata.recordedFacts.googleApiRedirect.date, '2026-12-15')
})
test('Mistral original unknown budgets stay unknown rather than inheriting the gateway limits', () => {
  const native = effective('compute/providers/mistral.json', 'mistral-large-4')
  assert.equal(native.facts.contextWindow, undefined)
  assert.equal(native.facts.maxOutputTokens, undefined)
  assert.deepEqual(native.request.reasoning.supportedEfforts, ['low', 'medium', 'high'])
  assert.equal(native.request.reasoning.defaultEffort, 'high')
  assert.equal(native.facts.constraints.thinkingOnly, true)
  const hosted = effective('compute/providers/openrouter.json', 'mistralai/mistral-large-4-0')
  assert.equal(hosted.facts.contextWindow, 1048576)
  assert.equal(hosted.facts.maxOutputTokens, 262144)
})
test('ASR presets declare the protocol their client adapter implements', () => {
  const specs = {
    'fun-asr-realtime': read('compute/model-specs/qwen.json').specs.find(item => item.id === 'fun-asr-realtime'),
    'gpt-transcribe': read('compute/model-specs/openai.json').specs.find(item => item.id === 'gpt-transcribe'),
    'whisper-large-v3': read('compute/model-specs/openai.json').specs.find(item => item.id === 'whisper-large-v3'),
  }
  const protocols = { 'fun-asr-realtime': 'dashscope-websocket-asr', 'gpt-transcribe': 'openai-audio-transcriptions', 'whisper-large-v3': 'openai-audio-transcriptions' }
  for (const [id, spec] of Object.entries(specs)) {
    assert.deepEqual(spec.match.exact, [id], '只精确匹配，不能经 family 把协议扩散到其他型号')
    assert.deepEqual(spec.spec.serviceType, ['asr'])
    assert.equal(spec.spec.extra.modelOrigin.canonicalModelId, id)
    assert.equal(spec.spec.extra.speech.protocol, protocols[id])
    assert.equal(spec.spec.extra.speech.protocolVersion, '1')
    assert.equal(spec.routing, undefined, '语音模型不进入 Agent 自动路由')
  }
  // 客户端解析实时听写要求 PCM16/16k 流式；整段识别要求 wav。
  assert.deepEqual(specs['fun-asr-realtime'].spec.extra.speech.modes, ['batch', 'streaming'])
  assert.deepEqual(specs['fun-asr-realtime'].spec.extra.speech.sampleRates, [16000])
  for (const spec of Object.values(specs)) assert.ok(spec.spec.extra.speech.inputFormats.includes('wav'))
  // gpt-transcribe 用 languages 取代 language，协议 v1 发不了，声明不接受语言提示。
  assert.equal(specs['gpt-transcribe'].spec.extra.speech.languageHints, false)
  assert.equal(specs['whisper-large-v3'].spec.extra.speech.languageHints, true)
})
test('Paraformer leaves the DashScope preset while its spec stays, because it only accepts public URLs', () => {
  const provider = read('compute/providers/dashscope.json')
  assert.equal(provider.models.some(item => item.modelName === 'paraformer-v2'), false)
  assert.ok(provider.tombstones.includes('paraformer-v2'))
  assert.ok(provider.models.some(item => item.modelName === 'fun-asr-realtime'))
  assert.ok(read('compute/model-specs/qwen.json').specs.some(item => item.id === 'paraformer-v2'))
})
test('OpenAI API withdraws Whisper-1 after the shutdown announcement', () => {
  const provider = read('compute/providers/openai.json')
  assert.ok(!provider.models.some(item => item.modelName === 'whisper-1'))
  assert.ok(provider.tombstones.includes('whisper-1'))
  assert.ok(provider.models.some(item => item.modelName === 'gpt-transcribe'))
  const catalog = read('catalog/v2/catalog.json')
  const spec = catalog.specs.find(item => item.modelRef === 'openai:whisper-1')
  assert.equal(spec.lifecycle.status, 'historical')
  assert.equal(spec.metadata.recordedFacts.presetWithdrawal.serviceEnds, '2027-02-26')
  assert.ok(catalog.accesses.some(a => a.models.some(m => m.apiModelId === 'whisper-large-v3')))
})
test('MiniMax speech models declare the T2A protocol with PCM at the immersive sample rate', () => {
  const specs = read('compute/model-specs/minimax.json').specs
  const models = ['speech-2.8-hd', 'speech-2.8-turbo', 'speech-2.6-hd', 'speech-2.6-turbo', 'speech-02-hd', 'speech-02-turbo']
  for (const model of models) {
    const { modelOrigin, speech } = specs.find(item => item.id === model).spec.extra
    assert.deepEqual(modelOrigin, { vendor: 'minimax', canonicalModelId: model, family: 'minimax-speech' })
    assert.equal(speech.protocol, 'minimax-t2a-http')
    assert.ok(speech.modes.includes('batch'))
    assert.ok(speech.outputFormats.includes('pcm16le'))
    assert.ok(speech.sampleRates.includes(24000))
    assert.ok(speech.voices.some(voice => voice.id === speech.defaultVoice))
  }
  const catalog = read('catalog/v2/catalog.json')
  for (const id of ['provider-minimax-001', 'provider-minimax-coding-001']) {
    const rows = catalog.accesses.find(item => item.id === id).models.filter(item => models.includes(item.apiModelId))
    assert.equal(rows.length, id === 'provider-minimax-001' ? 6 : 2)
    for (const row of rows) assert.equal(row.protocol, undefined, `${id}:${row.apiModelId}`)
  }
})
test('credentialMode reaches V1 only: released clients reject unknown V2 connection keys', () => {
  assert.equal(read('compute/providers/local-whisper.json').credentialMode, 'none')
  for (const path of ['catalog/v2/catalog.json', 'compute/v2/catalog.json']) {
    const access = read(path).accesses.find(item => item.id === 'provider-local-whisper')
    assert.equal(access.connection.credentialMode, undefined, path)
  }
  const compiled = read('compute/v2/catalog.json')
  assert.equal(compiled.accesses.some(item => item.metadata.v1Connection !== undefined), false)
  const schema = read('schemas/catalog-v2.schema.json')
  const connection = schema.properties.accesses.items.properties.connection
  assert.equal(connection.additionalProperties, false)
  assert.equal(connection.properties.credentialMode, undefined, '放宽前先确认客户端 Schema 已接受并铺开')
})
