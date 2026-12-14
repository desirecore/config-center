/**
 * 从已编译的运行数据派生标准版 Beta 的媒体目录（desirecore#6557、ADR-388）。
 *
 * ≤10.0.217 的客户端会因未知的 mediaGeneration 字段拒收整份目录，所以 Profile 只进入独立分支，
 * 兼容 runtime 的输出保持不变。本文件只用 Node 内建模块；发布工作流从自身的可信提交取得它。
 */
const fs = require('node:fs')
const path = require('node:path')
const { createHash } = require('node:crypto')

const OVERLAY_FILE = 'catalog/v2/media-profiles.beta.json'
const CATALOG_FILE = 'compute/v2/catalog.json'
const MANIFEST_FILE = 'manifest.json'
const REVISION_LIMIT = 1000
const RESERVED_BRANCHES = new Set(['main', 'runtime'])

const stableJson = value => {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableJson(value[key])}`).join(',')}}`
  }
  return JSON.stringify(value)
}
const catalogDigest = value => createHash('sha256').update(stableJson(value)).digest('hex')

/** overlay 的字段格式由 npm run validate 按 Schema 校验；这里只核对派生结果依赖的身份与版本。 */
function deriveMediaBeta({ catalog, manifest, overlay }) {
  const { branch, revision, requiredClientVersion, profiles } = overlay
  if (!/^[a-z][a-z0-9-]{0,62}$/.test(branch ?? '') || RESERVED_BRANCHES.has(branch)) throw new Error('media beta branch must be a dedicated branch name')
  if (!Number.isInteger(revision) || revision < 1 || revision >= REVISION_LIMIT) throw new Error('media beta revision is out of range')
  if (!/^\d+\.\d+\.\d+$/.test(requiredClientVersion ?? '')) throw new Error('media beta needs a released minimum client version')
  if (!Number.isSafeInteger(manifest.presetDataVersion) || manifest.presetDataVersion < 1) throw new Error('presetDataVersion is invalid')
  if (!Array.isArray(profiles) || !profiles.length) throw new Error('media beta has no profiles')

  const output = structuredClone(catalog)
  const seen = new Set()
  for (const { accessId, apiModelId, profile } of profiles) {
    const label = `${accessId}/${apiModelId}`
    if (seen.has(label)) throw new Error(`duplicate media profile ${label}`)
    seen.add(label)
    const access = output.accesses.find(candidate => candidate.id === accessId)
    const models = access?.models.filter(candidate => candidate.apiModelId === apiModelId) ?? []
    if (models.length !== 1) throw new Error(`media profile ${label} must match exactly one catalog model`)
    const [model] = models
    const spec = output.specs.find(candidate => candidate.modelRef === model.modelRef)
    const services = [model.overrides?.serviceType?.value ?? spec?.facts?.serviceType ?? model.metadata?.attributes?.serviceType ?? []].flat()
    const service = profile.kind === 'image' ? 'image_gen' : 'video_gen'
    if (!services.includes(service) || !access.connection.services.includes(service)) {
      throw new Error(`media profile ${label} requires the ${service} service`)
    }
    if (model.protocol?.state === 'unsupported') {
      throw new Error(`media profile ${label} targets an unsupported protocol`)
    }
    model.request = { ...model.request, constraints: { ...model.request?.constraints, mediaGeneration: structuredClone(profile) } }
  }
  output.publication = { state: 'published', requiredClientVersion }
  delete output.digest
  output.digest = catalogDigest(output)
  return {
    branch,
    catalog: output,
    // 主数据升版或 Profile 修订都会得到更高的版本号，且与 runtime 的版本互不影响。
    manifest: { ...manifest, presetDataVersion: manifest.presetDataVersion * REVISION_LIMIT + revision },
  }
}

function deriveMediaBetaDirectory(directory) {
  const read = file => JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'))
  const derived = deriveMediaBeta({ catalog: read(CATALOG_FILE), manifest: read(MANIFEST_FILE), overlay: read(OVERLAY_FILE) })
  for (const [file, value] of [[CATALOG_FILE, derived.catalog], [MANIFEST_FILE, derived.manifest]]) {
    fs.writeFileSync(path.join(directory, file), `${JSON.stringify(value, null, 2)}\n`)
  }
  return { branch: derived.branch, dataVersion: derived.manifest.presetDataVersion, files: [CATALOG_FILE, MANIFEST_FILE] }
}

module.exports = { OVERLAY_FILE, catalogDigest, deriveMediaBeta, deriveMediaBetaDirectory }

// 改写参数指定的来源检出，只用于本地核对与发布工作流的临时检出。
if (require.main === module) {
  const directory = process.argv[2]
  if (!directory || process.argv.length !== 3) {
    console.error('用法：node derive-media-beta.cjs <来源检出目录>')
    process.exitCode = 1
  } else console.log(JSON.stringify(deriveMediaBetaDirectory(path.resolve(directory))))
}
