#!/usr/bin/env node
import { pendingSourceFiles } from './catalog-v2/pending-decisions.mjs'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, resolve, relative, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHash } from 'node:crypto'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const OFFICIAL_HOSTS = {
  openai: ['openai.com', 'developers.openai.com', 'platform.openai.com', 'learn.chatgpt.com', 'github.com', 'huggingface.co'],
  anthropic: ['platform.claude.com', 'docs.claude.com', 'code.claude.com', 'anthropic.com', 'www.anthropic.com'],
  'github-copilot': ['docs.github.com', 'github.com'],
  deepseek: ['huggingface.co', 'api-docs.deepseek.com'],
  desirecore: ['docs.desirecore.com'],
  alibaba: ['huggingface.co', 'help.aliyun.com', 'www.alibabacloud.com'],
  antdigital: ['maas.antdigital.com'],
  bocha: ['docs.bocha.cn'],
  volcengine: ['docs.volcengine.com', 'www.volcengine.com'],
  moonshot: ['huggingface.co', 'platform.kimi.com', 'platform.kimi.ai', 'www.kimi.com', 'platform.moonshot.cn', 'platform.moonshot.ai'],
  zhipu: ['docs.bigmodel.cn', 'open.bigmodel.cn', 'docs.z.ai'],
  baichuan: ['www.baichuan-ai.com', 'platform.baichuan-ai.com'],
  minimax: ['huggingface.co', 'platform.minimax.cn', 'platform.minimaxi.com', 'platform.minimax.io'],
  xiaomi: ['mimo.mi.com', 'mimo.xiaomi.com', 'platform.xiaomimimo.com'],
  baidu: ['cloud.baidu.com', 'intl.cloud.baidu.com', 'ernie.baidu.com'],
  tencent: ['www.tencent.com', 'cloud.tencent.com', 'cloud.tencent.com.cn', 'intl.cloud.tencent.com'],
  xunfei: ['www.xfyun.cn', 'xinghuo.xfyun.cn'],
  siliconflow: ['www.siliconflow.cn', 'docs.siliconflow.cn', 'www.siliconflow.com', 'docs.siliconflow.com'],
  ollama: ['ollama.com', 'docs.ollama.com'],
  google: ['ai.google.dev', 'aistudio.google.com', 'cloud.google.com', 'docs.cloud.google.com'],
  mistral: ['docs.mistral.ai', 'mistral.ai'],
  xai: ['docs.x.ai', 'x.ai', 'docs.grok.com'],
  cohere: ['docs.cohere.com', 'cohere.com'],
  typesafe: ['docs.typesafe.ai', 'api.typesafe.ai'],
  kling: ['kling.ai', 'app.klingai.com', 'ir.kuaishou.com'],
  openrouter: ['openrouter.ai'],
  perplexity: ['docs.perplexity.ai', 'www.perplexity.ai', 'research.perplexity.ai'],
  stability: ['stability.ai', 'platform.stability.ai', 'docs.stability.ai', 'huggingface.co'],
  stealth: ['openrouter.ai', 'docs.bigmodel.cn'],
  infini: ['docs.infini-ai.com', 'cloud.infini-ai.com'],
  moorethread: ['code.mthreads.com', 'www.mthreads.com', 'developer.mthreads.com', 'docs.mthreads.com'],
  kwai: ['www.streamlake.ai', 'streamlake.com', 'www.streamlake.com'],
}

// A public host also carries third-party repos, discussions and forks.
const modelCards = {
  openai: ['/openai/whisper-large-v3'],
  stability: ['/stabilityai/stable-diffusion-3.5-large'],
  alibaba: [
    '/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md',
    '/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md',
  ],
  deepseek: [
    '/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json',
    '/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json',
  ],
  minimax: ['/MiniMaxAI/MiniMax-Text-01', '/MiniMaxAI/MiniMax-M2.5/raw/main/README.md'],
  moonshot: [
    '/moonshotai/Kimi-K2-Instruct', '/moonshotai/Kimi-K2-Instruct-0905',
    '/moonshotai/Kimi-K2.5', '/moonshotai/Kimi-K2-Thinking',
    '/moonshotai/Kimi-K2.5/raw/main/config.json', '/moonshotai/Kimi-K2.5/raw/main/README.md',
    '/moonshotai/Kimi-K2-Thinking/raw/main/config.json',
  ],
}

// Only public, credential-free model directories are eligible as API sources.
// An authentication error is an audit result, never evidence for a model field.
const publicCatalogs = {
  openai: ['api.openai.com/v1/models/gpt-4o-realtime'],
  anthropic: ['api.anthropic.com/v1/models'],
  mistral: ['api.mistral.ai/v1/models/mistral-large-latest'],
  perplexity: ['api.perplexity.ai/v1/models'],
  alibaba: ['coding.dashscope.aliyuncs.com/v1/models', 'dashscope.aliyuncs.com/compatible-mode/v1/models', 'token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/models'],
  baidu: ['qianfan.baidubce.com/v2/coding/models', 'qianfan.baidubce.com/v2/models'],
  xiaomi: ['api.xiaomimimo.com/v1/models'],
  zhipu: ['api.z.ai/api/coding/paas/v4/models', 'api.z.ai/api/anthropic/v1/models', 'open.bigmodel.cn/api/paas/v4/models'],
  volcengine: ['ark.cn-beijing.volces.com/api/v3/models', 'ark.cn-beijing.volces.com/api/coding/v3/models'],
  tencent: ['tokenhub.tencentmaas.com/plan/v3/models', 'api.lkeap.cloud.tencent.com/plan/v3/models'],
  kwai: ['wanqing.streamlakeapi.com/api/gateway/coding/v1/models'],
  moorethread: ['api.mthreads.com/v1/models', 'coding-plan-endpoint.kuaecloud.net/v1/models'],
  infini: ['cloud.infini-ai.com/maas/coding/v1/models', 'cloud.infini-ai.com/maas/v1/models'],
  minimax: ['api.minimaxi.com/v1/models', 'api.minimax.cn/v1/models'],
}
const catalogHosts = new Set(Object.values(publicCatalogs).flat().map(path => path.split('/')[0]))

// Use an immutable file in a supplier-owned project, not search results, branches or issues.
const repositories = {
  openai: ['openai/codex', 'openai/whisper', 'openai/openai-python'],
  alibaba: ['QwenLM/qwen-code'],
  anthropic: ['anthropics/anthropic-sdk-python'],
  baidu: ['baidubce/qianfan-cli'],
  xiaomi: ['XiaomiMiMo/MiMo-Code'],
  zhipu: ['zai-org/ZCode'],
  desirecore: ['desirecore/docs', 'desirecore/new-api'],
  mistral: ['mistralai/client-python'],
  perplexity: ['perplexityai/perplexity-py', 'perplexityai/perplexity-node', 'perplexityai/api-platform-developers'],
  minimax: ['MiniMax-AI/cli'],
  tencent: ['Tencent/WeKnora', 'Tencent-Hunyuan/HunyuanVision', 'Tencent/campus-tokenhub', 'TencentCloud/Octop', 'TencentCloud/octop-harness',
    'TencentCloud/octop-memory', 'TencentCloud/THCLI'],
  volcengine: ['MineContext', 'OpenViking', 'agentkit-sdk-python', 'ai-app-lab', 'ark-cli', 'ark-runtime-python',
    'onesdk', 've-tos-golang-sdk', 'veadk-python', 'volc-sdk-python', 'volcengine-nodejs-sdk'].map(repo => 'volcengine/' + repo),
}

// These are platform-specific legacy specs. A matching slug cannot establish a
// direct vendor API contract, a different version, or a subscription entitlement.
const hostedSpecs = {
  openai: {
    config: 'compute/model-specs/openai.json',
    path: /^\/api\/v1\/models\/openai\/(gpt-5\.6-(?:sol|terra|luna)-pro)\/endpoints$/,
  },
  alibaba: {
    config: 'compute/model-specs/qwen.json',
    path: /^\/api\/v1\/models\/qwen\/(qwen3\.8-max-prime)\/endpoints$/,
  },
}

export function hostedSourceMatches(supplier, source, config, id) {
  const scope = hostedSpecs[supplier]
  if (!scope) return true
  for (const url of [source.url, source.resolvedUrl].filter(Boolean)) {
    let parsed
    try { parsed = new URL(url) } catch { return false }
    if (parsed.hostname !== 'openrouter.ai') continue
    if (config !== scope.config || scope.path.exec(parsed.pathname)?.[1] !== id) return false
  }
  return true
}

export function sourceUrlError(supplier, value) {
  let u
  try { u = new URL(value) } catch { return '不是合法 URL' }
  if (u.protocol !== 'https:' || u.username || u.password) return '必须是无凭据的 HTTPS URL'
  if (u.port) return '不允许非标准端口'
  // The portal shell links to the public release containing the personal plan notice.
  // Other paths on the API host must still match the model directory allowlist.
  if (supplier === 'infini' && [
    'https://cloud.infini-ai.com/genstudio/model',
    'https://content.cloud.infini-ai.com/platform-web-prod/assets/js/main.ebcab7ee.js',
  ].includes(value)) return null
  if (catalogHosts.has(u.hostname)) {
    return publicCatalogs[supplier]?.includes(u.hostname + u.pathname) && !u.search && !u.hash
      ? null : '模型目录必须匹配官方接入地址且不含查询参数'
  }
  if (u.hostname === 'github.com') {
    if (supplier === 'openai' && u.pathname === '/openai/whisper' && !u.search) return null
    const file = u.pathname.match(/^\/([^/]+\/[^/]+)\/blob\/[0-9a-f]{40}\/[^/].*$/)
    return file && repositories[supplier]?.includes(file[1]) && !u.search
      ? null : '源码须来自已登记的官方仓库并锁定完整提交'
  }
  if (hostedSpecs[supplier] && u.hostname === 'openrouter.ai') {
    return hostedSpecs[supplier].path.test(u.pathname) && !u.search && !u.hash ? null : '仅允许登记的精确托管型号端点'
  }
  if (!OFFICIAL_HOSTS[supplier]?.includes(u.hostname)) return `未登记为 ${supplier} 的官方域名`
  if (u.hostname === 'huggingface.co' && !modelCards[supplier]?.includes(u.pathname)) return '模型仓库必须匹配已登记的原厂与文件'
  if (u.hostname === 'docs.cloud.google.com' && !u.pathname.startsWith('/gemini/')) return '仅接受 Gemini 平台文档'
  if (/\/(?:article|articles|ask|community)\//i.test(u.pathname)) return '社区/用户文章不能作为官网主证据'
  if ([...u.searchParams.keys()].some((k) => /^(?:api[_-]?key|token|password|secret|access_token)$/i.test(k))) return '来源 URL 不得包含凭据参数'
  return null
}
const stable = (value) => {
  if (Array.isArray(value)) return value.map(stable)
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]))
  return value
}
export const modelFingerprint = (row) => createHash('sha256').update(JSON.stringify(stable(row))).digest('hex')
export const configFingerprint = (data) => modelFingerprint(Object.fromEntries(['id', 'provider', 'brandGroup', 'label', 'baseUrl', 'mediaBaseUrl', 'apiFormat', 'priceCurrency', 'services', 'accessMode', 'credentialMode', 'credentialSource', 'requiredClientVersion', 'tombstones', 'description', 'codingPlan'].filter((key) => key in data).map((key) => [key, data[key]])))
const get = (row, path) => path.split('.').reduce((value, key) => value?.[key], row)
const dateValid = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value ?? '') && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
const configSupplier = (config) => {
  const name = config.split('/').at(-1).replace(/\.json$/, '')
  const aliases = { 'bailian-decision': 'alibaba', 'bocha-jev': 'bocha', 'openai-codex': 'openai', 'local-whisper': 'openai', 'anthropic-claude': 'anthropic', dashscope: 'alibaba', qwen: 'alibaba', wan: 'alibaba', happyhorse: 'alibaba', 'dashscope-coding': 'alibaba', 'dashscope-token-plan': 'alibaba', 'zhipu-embedding': 'zhipu', 'tencent-token': 'tencent', 'tencent-tokenhub': 'tencent', 'tencent-tokenhub-plan': 'tencent', 'xunfei-x2': 'xunfei', 'moorethread-coding': 'moorethread', 'moorethread-kuae-coding': 'moorethread' }
  return aliases[name] ?? name.replace(/-coding$/, '')
}

export function parseSourcePage(text) {
  const match = text.match(/<!-- source-metadata:start -->\s*```json\s*([\s\S]*?)\s*```\s*<!-- source-metadata:end -->/)
  if (!match) throw new Error('缺少 source-metadata JSON 块')
  const metadata = JSON.parse(match[1])
  const records = []
  const configFingerprints = new Map()
  let config = null
  for (const line of text.split('\n')) {
    const marker = line.match(/^<!-- source-config: (compute\/[\w/-]+\.json) -->$/)
    if (marker) { config = marker[1]; continue }
    const topFingerprint = line.match(/^<!-- source-config-fingerprint: ([a-f0-9]{64}) -->$/)
    if (config && topFingerprint) configFingerprints.set(config, topFingerprint[1])
    if (!config || !/^\| `/.test(line)) continue
    const cells = line.split('|').slice(1, -1).map((s) => s.trim())
    if (cells.length !== 7) throw new Error('来源表必须有 7 列')
    const id = cells[0].match(/^`([^`]+)`$/)?.[1]
    const fingerprint = cells[6].match(/^`([a-f0-9]{64})`$/)?.[1]
    const fieldSources = [...cells[3].matchAll(/`([^`]+)`→\[([\w-]+)\]\(([^)]*?)#([\w-]+)\)/g)].map((m) => ({ field: m[1], source: m[2], target: m[3], anchor: m[4] }))
    const sources = [...cells[4].matchAll(/\[([\w-]+)\]\(([^)]*?)#([\w-]+)\)/g)].map((m) => ({ source: m[1], target: m[2], anchor: m[3] }))
    records.push({ config, id, fingerprint, fieldSources, sources, status: cells[5], limits: cells[1], pricing: cells[2] })
  }
  const details = [...text.matchAll(/<!-- source-details: (\{[^\n]+\}) -->\s*```json\s*([\s\S]*?)\s*```\s*<!-- source-details:end -->/g)].map((m) => ({ ...JSON.parse(m[1]), fields: JSON.parse(m[2]) }))
  return { metadata, records, configFingerprints, details }
}

export function validateSources(root = ROOT) {
  const staged = pendingSourceFiles(root)
  const errors = [], inventory = new Map(), documented = new Set(), configurations = new Map(), checkedConfigs = new Set()
  for (const [folder, key, idKey] of [['providers', 'models', 'modelName'], ['coding-plans', 'models', 'modelName'], ['model-specs', 'specs', 'id']]) {
    const index = JSON.parse(readFileSync(join(root, 'compute', folder, '_index.json'), 'utf8'))
    const names = new Set(index.order)
    for (const file of Object.keys(staged)) {
      if (file.startsWith('compute/' + folder + '/')) names.add(file.split('/').pop().slice(0, -5))
    }
    for (const name of names) {
      const config = `compute/${folder}/${name}.json`
      const data = staged[config] ?? JSON.parse(readFileSync(join(root, config), 'utf8'))
      configurations.set(config, data)
      for (const row of data[key]) {
        const address = `${config}#${row[idKey]}`
        if (inventory.has(address)) errors.push(`${address}: 配置中存在重复 ID`)
        inventory.set(address, { row, data })
      }
    }
  }
  const dir = join(root, 'docs/model-sources/providers')
  let pages = 0, partial = 0, pending = 0, historical = 0
  if (!existsSync(dir)) errors.push('缺少 docs/model-sources/providers')
  const walk = (folder) => readdirSync(folder, { withFileTypes: true }).flatMap((item) => {
    const path = join(folder, item.name)
    return item.isDirectory() ? walk(path) : item.name.endsWith('.md') ? [path] : []
  })
  for (const path of existsSync(dir) ? walk(dir) : []) {
    const file = relative(dir, path)
    let page
    const text = readFileSync(path, 'utf8')
    if (!text.includes('<!-- source-metadata:start -->') && !text.includes('<!-- source-config:')) continue
    pages++
    try { page = parseSourcePage(text) } catch (e) { errors.push(`${file}: ${e.message}`); continue }
    let evidenceText = text
    const { records, configFingerprints, details } = page
    let { metadata } = page
    if (metadata.sourceCatalog) {
      if (metadata.sourceCatalog !== '../SOURCES.md') { errors.push(`${file}: 非法官网证据目录引用`); continue }
      const catalogPath = resolve(dirname(path), metadata.sourceCatalog)
      if (!existsSync(catalogPath)) { errors.push(`${file}: 官网证据目录不存在`); continue }
      try {
        evidenceText = readFileSync(catalogPath, 'utf8')
        const catalog = parseSourcePage(evidenceText).metadata
        if (catalog.supplier !== metadata.supplier) { errors.push(`${file}: 官网证据目录供应商不一致`); continue }
        metadata = { ...metadata, sources: catalog.sources }
      } catch (e) { errors.push(`${file}: 官网证据目录 ${e.message}`); continue }
    }
    for (const [config, fingerprint] of configFingerprints) {
      if (!configurations.has(config)) errors.push(`${file}: 无对应配置 ${config}`)
      else if (configFingerprint(configurations.get(config)) !== fingerprint) errors.push(`${config}: 端点/协议/平台元数据来源记录过期`)
      if (checkedConfigs.has(config)) errors.push(`${config}: 平台元数据来源记录重复`)
      checkedConfigs.add(config)
    }
    if (metadata.formatVersion !== 1 || !OFFICIAL_HOSTS[metadata.supplier]) errors.push(`${file}: 未知格式版本或供应商`)
    if (!dateValid(metadata.checkedAt)) errors.push(`${file}: 无效核验日期`)
    if (!Array.isArray(metadata.sources) || metadata.sources.length === 0) errors.push(`${file}: 缺少官网来源元数据`)
    const sources = new Map()
    for (const src of metadata.sources ?? []) {
      if (sources.has(src.id)) errors.push(`${file}: 重复来源 ID ${src.id}`)
      sources.set(src.id, src)
      const invalid = sourceUrlError(metadata.supplier, src.url)
      if (invalid) errors.push(`${file}#${src.id}: ${invalid}`)
      if (src.resolvedUrl) {
        const redirectError = sourceUrlError(metadata.supplier, src.resolvedUrl)
        if (redirectError) errors.push(`${file}#${src.id}: 最终跳转地址 ${redirectError}`)
      }
      if (typeof src.scope !== 'string' || src.scope.trim().length < 3) errors.push(`${file}#${src.id}: 缺少地域/接入面范围`)
      if (src.contentSha256 != null && !/^[a-f0-9]{64}$/.test(src.contentSha256)) errors.push(`${file}#${src.id}: 无效官网内容摘要`)
      if (!['official-doc', 'official-api', 'official-repository', 'official-announcement'].includes(src.kind)) errors.push(`${file}#${src.id}: 不允许第三方来源类型`)
      if (!['fetched', 'shell', 'unreadable'].includes(src.retrieval) || !dateValid(src.checkedAt)) errors.push(`${file}#${src.id}: 缺少读取状态或日期`)
      if (!evidenceText.includes(`### ${src.id}\n`)) errors.push(`${file}#${src.id}: 缺少人读来源锚点`)
    }
    const detailAddresses = new Set()
    for (const detail of details) {
      const address = `${detail.config}#${detail.id}`
      const row = inventory.get(address)?.row
      if (!row) { errors.push(`${file}: 参数详情没有对应模型 ${address}`); continue }
      if (detailAddresses.has(address)) errors.push(`${address}: 参数详情重复`)
      detailAddresses.add(address)
      for (const [key, value] of Object.entries(detail.fields)) {
        if (get(row, key) === undefined || modelFingerprint(get(row, key)) !== modelFingerprint(value)) errors.push(`${address}: 参数详情与配置不一致 ${key}`)
      }
    }
    for (const rec of records) {
      const address = `${rec.config}#${rec.id}`
      if (metadata.sourceCatalog && !detailAddresses.has(address)) errors.push(`${address}: 单模型文档缺少参数详情`)
      if (documented.has(address)) errors.push(`${address}: 来源记录重复`)
      documented.add(address)
      if (configSupplier(rec.config) !== metadata.supplier) errors.push(`${address}: 来源页面供应商与配置归属不一致`)
      const current = inventory.get(address)
      if (!current) { errors.push(`${file}: 无对应配置 ${address}`); continue }
      if (rec.fingerprint !== modelFingerprint(current.row)) errors.push(`${address}: 来源记录过期，请复核并更新指纹`)
      if (!['partial', 'pending', 'historical'].includes(rec.status)) errors.push(`${address}: 无效状态；禁止将整条模型标为全部核实`)
      if (rec.status === 'partial') partial++
      if (rec.status === 'pending') pending++
      if (rec.status === 'historical') historical++
      if (rec.status === 'partial' && rec.fieldSources.length === 0) errors.push(`${address}: partial 必须声明已核字段`)
      if (rec.status === 'pending' && rec.fieldSources.length > 0) errors.push(`${address}: pending 不应包含已核字段`)
      if (rec.sources.length === 0) errors.push(`${address}: 缺少官网入口`)
      for (const ref of [...rec.sources, ...rec.fieldSources]) {
        if (!sources.has(ref.source) || ref.anchor !== ref.source || ref.target !== (metadata.sourceCatalog ?? '')) errors.push(`${address}: 无效来源引用 ${ref.source}`)
      }
      for (const proof of rec.fieldSources) {
        const source = sources.get(proof.source)
        if (source && !hostedSourceMatches(metadata.supplier, source, rec.config, rec.id)) errors.push(`${address}: 托管证据不能跨型号或接入面使用`)
        if (get(current.row, proof.field) === undefined) errors.push(`${address}: 已核字段不存在 ${proof.field}`)
        if (sources.get(proof.source)?.retrieval !== 'fetched') errors.push(`${address}: ${proof.field} 不能以页面壳/读取失败作为证据`)
      }
      const facts = current.row.spec ?? current.row
      const limits = `${facts.contextWindow ?? '未声明'} / ${facts.maxOutputTokens ?? '未声明'}`
      const pricing = current.row.spec ? '非计价主数据' : `${current.data.priceCurrency ?? '套餐'}：${current.row.inputPrice ?? '未声明'} / ${current.row.outputPrice ?? '未声明'}`
      if (rec.limits !== limits || rec.pricing !== pricing) errors.push(`${address}: 人读参数表与配置不一致`)
    }
  }
  for (const key of inventory.keys()) if (!documented.has(key)) errors.push(`${key}: 缺少 Markdown 来源记录`)
  for (const config of configurations.keys()) if (!checkedConfigs.has(config)) errors.push(`${config}: 缺少端点/协议/平台元数据来源指纹`)
  return { errors, pages, models: inventory.size, partial, pending, historical }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--fingerprints')) {
    for (const folder of ['providers', 'coding-plans', 'model-specs']) {
      const dir = join(ROOT, 'compute', folder)
      for (const f of readdirSync(dir).filter((f) => f.endsWith('.json') && f !== '_index.json')) {
        const d = JSON.parse(readFileSync(join(dir, f), 'utf8'))
        console.log(`${relative(ROOT, join(dir, f))}#@config ${configFingerprint(d)}`)
        for (const row of d.models ?? d.specs ?? []) console.log(`${relative(ROOT, join(dir, f))}#${row.modelName ?? row.id} ${modelFingerprint(row)}`)
      }
    }
  } else {
    const result = validateSources()
    for (const error of result.errors) console.error(`  fail ${error}`)
    console.log(`Sources: ${result.pages} Markdown pages, ${result.models} models; ${result.partial} partial, ${result.pending} pending, ${result.historical} historical; ${result.errors.length} failed`)
    console.log('partial 仅核实列出的字段；此检查验证来源登记与配置一致性，不等于官网实测或全部参数核实。')
    process.exitCode = result.errors.length ? 1 : 0
  }
}
