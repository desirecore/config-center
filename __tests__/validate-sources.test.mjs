import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { modelFingerprint, configFingerprint, hostedSourceMatches, sourceUrlError, validateSources } from '../scripts/validate-sources.mjs'

function fixture(callback) {
  const root = mkdtempSync(join(tmpdir(), 'model-sources-'))
  const model = { modelName: 'gpt-test', contextWindow: 1000 }
  const provider = { priceCurrency: 'USD', models: [model] }
  for (const folder of ['providers', 'coding-plans', 'model-specs']) {
    mkdirSync(join(root, 'compute', folder), { recursive: true })
    writeFileSync(join(root, 'compute', folder, '_index.json'), JSON.stringify({ order: folder === 'providers' ? ['openai'] : [] }))
  }
  mkdirSync(join(root, 'docs/model-sources/providers'), { recursive: true })
  const dataPath = join(root, 'compute/providers/openai.json')
  const docPath = join(root, 'docs/model-sources/providers/openai.md')
  writeFileSync(dataPath, JSON.stringify(provider))
  const source = { id: 'official', url: 'https://developers.openai.com/api/docs/models', kind: 'official-doc', scope: 'OpenAI 测试接入', retrieval: 'fetched', checkedAt: '2026-10-03' }
  const metadata = { formatVersion: 1, supplier: 'openai', checkedAt: '2026-10-03', sources: [source] }
  const page = (status = 'partial', src = metadata) => `# OpenAI\n\n### official\n\n<!-- source-config: compute/providers/openai.json -->\n<!-- source-config-fingerprint: ${configFingerprint(provider)} -->\n\n| \`gpt-test\` | 1000 / 未声明 | USD：未声明 / 未声明 | \`contextWindow\`→[official](#official) | [official](#official) | ${status} | \`${modelFingerprint(model)}\` |\n\n<!-- source-metadata:start -->\n\`\`\`json\n${JSON.stringify(src)}\n\`\`\`\n<!-- source-metadata:end -->\n`
  writeFileSync(docPath, page())
  try { callback({ root, model, provider, dataPath, docPath, page, metadata }) }
  finally { rmSync(root, { recursive: true, force: true }) }
}

test('配置已变而来源记录未复核时必须失败', () => fixture(({ root, provider, dataPath }) => {
  assert.equal(validateSources(root).errors.length, 0)
  provider.models[0].contextWindow = 2000
  writeFileSync(dataPath, JSON.stringify(provider))
  assert.ok(validateSources(root).errors.some((message) => message.includes('来源记录过期')))
}))

test('来源覆盖遗漏及重复配置 ID 都会失败', () => fixture(({ root, provider, dataPath }) => {
  provider.models.push({ modelName: 'undocumented' })
  writeFileSync(dataPath, JSON.stringify(provider))
  assert.ok(validateSources(root).errors.some((message) => message.includes('undocumented') && message.includes('缺少 Markdown')))
  provider.models.push({ ...provider.models[0] })
  writeFileSync(dataPath, JSON.stringify(provider))
  assert.ok(validateSources(root).errors.some((message) => message.includes('配置中存在重复 ID')))
}))

test('页面壳不能支持已核字段，整条全部核实标记被拒绝', () => fixture(({ root, metadata, page, docPath }) => {
  metadata.sources[0].retrieval = 'shell'
  writeFileSync(docPath, page('partial', metadata))
  assert.ok(validateSources(root).errors.some((message) => message.includes('不能以页面壳')))
  metadata.sources[0].retrieval = 'fetched'
  writeFileSync(docPath, page('verified', metadata))
  assert.ok(validateSources(root).errors.some((message) => message.includes('禁止将整条模型标为全部核实')))
}))

test('拒绝第三方、社区、伪官方仓库和带凭据的来源 URL', () => {
  assert.equal(sourceUrlError('openai', 'https://developers.openai.com/api/docs/models'), null)
  assert.ok(sourceUrlError('openai', 'https://example.com/openai/models'))
  assert.ok(sourceUrlError('openai', 'https://github.com/unrelated/models'))
  assert.ok(sourceUrlError('volcengine', 'https://www.volcengine.com/article/123'))
  assert.ok(sourceUrlError('openai', 'https://developers.openai.com/docs?api_key=secret'))
})

test('订阅专属模型文档只接受对应供应商的精确官网域名', () => {
  assert.equal(sourceUrlError('moonshot', 'https://www.kimi.com/code/docs/en/kimi-code/models'), null)
  assert.equal(sourceUrlError('anthropic', 'https://code.claude.com/docs/en/model-config.md'), null)
  assert.ok(sourceUrlError('moonshot', 'https://www.kimi.com.example.org/code/docs/en/'))
  assert.ok(sourceUrlError('anthropic', 'https://code.claude.com.example.org/docs/en/'))
  assert.ok(sourceUrlError('openai', 'https://code.claude.com/docs/en/model-config.md'))
  assert.ok(sourceUrlError('anthropic', 'https://www.kimi.com/code/docs/en/'))
})

test('Google 新文档入口仅接受精确 AI Studio 官方域名', () => {
  assert.equal(sourceUrlError('google', 'https://aistudio.google.com/docs/models/gemini-4-hydrogen.md'), null)
  assert.ok(sourceUrlError('google', 'https://aistudio.google.com.example.org/docs/models'))
  assert.ok(sourceUrlError('openai', 'https://aistudio.google.com/docs/models'))
})

test('xAI 文档迁移后只认官方文档域名', () => {
  assert.equal(sourceUrlError('xai', 'https://docs.grok.com/developers/release-notes'), null)
  assert.ok(sourceUrlError('xai', 'https://docs.grok.com.example.org/developers/release-notes'))
  assert.ok(sourceUrlError('openai', 'https://docs.grok.com/developers/release-notes'))
})

test('端点变化也必须复核来源，即使模型参数完全未变', () => fixture(({ root, provider, dataPath }) => {
  assert.equal(validateSources(root).errors.length, 0)
  provider.baseUrl = 'https://api.openai.com/v1'
  writeFileSync(dataPath, JSON.stringify(provider))
  assert.ok(validateSources(root).errors.some((message) => message.includes('平台元数据来源记录过期')))
}))

function splitFixture(f) {
  const dir = join(f.root, 'docs/model-sources/providers/openai')
  mkdirSync(join(dir, 'models'), { recursive: true })
  mkdirSync(join(dir, 'access'), { recursive: true })
  const meta = { formatVersion: 1, supplier: 'openai', checkedAt: '2026-10-03', sourceCatalog: '../SOURCES.md' }
  const metadataBlock = (value) => `<!-- source-metadata:start -->\n\`\`\`json\n${JSON.stringify(value)}\n\`\`\`\n<!-- source-metadata:end -->\n`
  writeFileSync(join(dir, 'SOURCES.md'), '# 官网证据\n\n### official\n\n' + metadataBlock(f.metadata))
  const details = '<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-test"} -->\n```json\n{"contextWindow":1000}\n```\n<!-- source-details:end -->\n'
  const original = f.page('partial', meta).replace(/^<!-- source-config-fingerprint:.*\n/m, '').replace(/\]\(#official\)/g, '](../SOURCES.md#official)')
  const modelPath = join(dir, 'models/gpt-test.md')
  writeFileSync(modelPath, details + original)
  writeFileSync(join(dir, 'access/providers--openai.md'), `<!-- source-config: compute/providers/openai.json -->\n<!-- source-config-fingerprint: ${configFingerprint(f.provider)} -->\n\n${metadataBlock(meta)}`)
  rmSync(f.docPath)
  return { dir, modelPath }
}

test('分层单模型/接入面文档可复用官网目录且参数详情必须保持一致', () => fixture((f) => {
  const { modelPath } = splitFixture(f)
  assert.equal(validateSources(f.root).errors.length, 0)
  const text = readFileSync(modelPath, 'utf8').replace('"contextWindow":1000', '"contextWindow":2000')
  writeFileSync(modelPath, text)
  assert.ok(validateSources(f.root).errors.some((message) => message.includes('参数详情与配置不一致')))
}))

test('拒绝分层文档越级引用及跨供应商证据目录', () => fixture((f) => {
  const { dir, modelPath } = splitFixture(f)
  const original = readFileSync(modelPath, 'utf8')
  writeFileSync(modelPath, original.replaceAll('../SOURCES.md', '../../SOURCES.md'))
  assert.ok(validateSources(f.root).errors.some((message) => message.includes('非法官网证据目录引用')))
  writeFileSync(modelPath, original)
  writeFileSync(join(dir, 'SOURCES.md'), readFileSync(join(dir, 'SOURCES.md'), 'utf8').replace('"supplier":"openai"', '"supplier":"cohere"'))
  assert.ok(validateSources(f.root).errors.some((message) => message.includes('证据目录供应商不一致')))
}))

test('本地 Whisper 只接受 OpenAI 发布的精确模型卡', () => {
  const card = 'https://huggingface.co/openai/whisper-large-v3'
  assert.equal(sourceUrlError('openai', card), null)
  assert.ok(sourceUrlError('openai', card.replace('openai/', 'other/')))
  assert.ok(sourceUrlError('openai', card + '/discussions/1'))
  assert.ok(sourceUrlError('openai', card + '-fork'))
  assert.ok(sourceUrlError('google', card))
})

test('共享托管域名只允许登记的原厂证据文件，拒绝其他组织、衍生库和讨论页', () => {
  for (const [vendor, path] of [
    ['alibaba', 'Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md'],
    ['deepseek', 'deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json'],
    ['minimax', 'MiniMaxAI/MiniMax-Text-01'],
    ['moonshot', 'moonshotai/Kimi-K2.5/raw/main/config.json'],
  ]) {
    const url = 'https://huggingface.co/' + path
    assert.equal(sourceUrlError(vendor, url), null)
    assert.ok(sourceUrlError('openai', url))
    assert.ok(sourceUrlError(vendor, url + '/discussions/1'))
    assert.ok(sourceUrlError(vendor, url.replace('huggingface.co/', 'huggingface.co/fork/')))
    assert.ok(sourceUrlError(vendor, url.replace('huggingface.co/', 'huggingface.co.example.com/')))
  }
  assert.equal(sourceUrlError('google', 'https://docs.cloud.google.com/gemini/platform/models/model-versions'), null)
  assert.ok(sourceUrlError('google', 'https://docs.cloud.google.com/example'))
  assert.ok(sourceUrlError('stability', 'https://docs.stability.ai.example.com'))
})

test('公开目录精确限定供应商和路径，官方开源文件必须锁定完整提交', () => {
  const commit = 'a'.repeat(40)
  const file = `https://github.com/Tencent/WeKnora/blob/${commit}/README.md`
  const api = 'https://tokenhub.tencentmaas.com/plan/v3/models'
  assert.equal(sourceUrlError('tencent', file), null)
  assert.equal(sourceUrlError('tencent', api), null)
  assert.equal(sourceUrlError('minimax', file.replace('Tencent/WeKnora', 'MiniMax-AI/cli')), null)
  for (const url of [
    file.replace(commit, 'main'), file.replace(commit, 'abcdef0'), file.replace('WeKnora', 'other'),
    file.replace('github.com', 'github.com.evil.example'), file.replace('https://', 'https://user@'),
    file.replace('github.com', 'github.com:8443'), file + '?download=1',
    api + '?limit=5', api + '/hy4', api.replace('/plan/', '/other/'),
  ]) assert.ok(sourceUrlError('tencent', url), url)
  assert.ok(sourceUrlError('openai', file))
  assert.ok(sourceUrlError('openai', api))
})

test('托管端点只证明同一条托管规格，跳转地址同样受限', () => {
  for (const [supplier, slug, ids] of [
    ['openai', 'openai', ['gpt-5.6-sol-pro', 'gpt-5.6-terra-pro', 'gpt-5.6-luna-pro']],
    ['alibaba', 'qwen', ['qwen3.8-max-prime']],
  ]) {
    for (const id of ids) {
      const url = `https://openrouter.ai/api/v1/models/${slug}/${id}/endpoints`
      const path = `compute/model-specs/${slug}.json`
      assert.equal(sourceUrlError(supplier, url), null)
      assert.ok(sourceUrlError(supplier, url.replace(id, 'unlisted')))
      assert.ok(sourceUrlError(supplier, url + '?key=example'))
      assert.ok(hostedSourceMatches(supplier, { url }, path, id))
      assert.equal(hostedSourceMatches(supplier, { url }, path, 'other'), false)
      assert.equal(hostedSourceMatches(supplier, { url }, path.replace('model-specs', 'providers'), id), false)
      assert.equal(hostedSourceMatches(supplier, { url, resolvedUrl: url.replace(id, 'other') }, path, id), false)
    }
  }
})

test('无问芯穹个人套餐公告仅允许已核对的官方静态文件', () => {
  const url = 'https://content.cloud.infini-ai.com/platform-web-prod/assets/js/main.ebcab7ee.js'
  const portal = 'https://cloud.infini-ai.com/genstudio/model'
  assert.equal(sourceUrlError('infini', portal), null)
  for (const bad of [portal + 's', portal + '?page=1', portal + '#key', portal.replace('/genstudio/', '/other/')]) {
    assert.ok(sourceUrlError('infini', bad), bad)
  }
  assert.equal(sourceUrlError('infini', url), null)
  assert.ok(sourceUrlError('kwai', url))
  for (const bad of [url + '?download=1', url + '#section', url.replace('ebcab7ee', 'other'),
    url.replace('content.', 'user@content.'), url.replace('.com/', '.com.evil.example/'),
    url.replace('.com/', '.com:8443/'), url.replace('/assets/', '/uploads/')]) {
    assert.ok(sourceUrlError('infini', bad), bad)
  }
})

test('Stability 开放权重来源只允许原厂的精确模型卡', () => {
  const original = 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large'
  assert.equal(sourceUrlError('stability', original), null)
  assert.ok(sourceUrlError('stability', original.replace('stabilityai/', 'fork/')))
  assert.ok(sourceUrlError('stability', original + '/discussions/1'))
  assert.ok(sourceUrlError('openai', original))
})
