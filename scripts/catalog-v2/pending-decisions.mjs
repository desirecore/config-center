import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { compileCatalog } from './compile.mjs'

// 只在来源审查、预演和正式晋级时展开。正常编译永远只读取已上线的条目。
export function previewDecisions(catalog) {
  const preview = structuredClone(catalog)
  const pending = preview.metadata.pendingDecisions
  if (!pending) return preview
  delete preview.metadata.pendingDecisions
  Object.assign(preview.metadata.specFiles, pending.specFiles)
  preview.specs.push(...pending.specs)
  preview.accesses.push(...pending.accesses)
  for (const extension of pending.extensions) {
    const access = preview.accesses.find(row => row.id === extension.id)
    if (!access) throw new Error('Missing decision provider ' + extension.id)
    if (!access.connection.services.includes('decision')) access.connection.services.push('decision')
    access.models.push(...extension.models)
  }
  return preview
}

// 仅把涉及的五个接入面和新增的规格纳入来源审查。其余记录仍以在用投影核验。
export function pendingSourceFiles(root) {
  const file = join(root, 'catalog/v2/catalog.json')
  if (!existsSync(file)) return {}
  const catalog = JSON.parse(readFileSync(file, 'utf8'))
  const pending = catalog.metadata?.pendingDecisions
  if (!pending) return {}
  const { projection } = compileCatalog(previewDecisions(catalog))
  const files = [...pending.specs, ...pending.accesses].map(row => row.metadata.sourceFile)
  for (const extension of pending.extensions) {
    const file = catalog.accesses.find(row => row.id === extension.id).metadata.sourceFile
    const live = JSON.parse(readFileSync(join(root, file), 'utf8'))
    const ids = new Set(extension.models.map(model => model.apiModelId))
    const added = projection[file].models.filter(model => ids.has(model.modelName))
    // 混合连接的在用字段仍从根文件取值，来源审查也要发现原有型号的漂移。
    projection[file] = {
      ...live,
      services: [...live.services, 'decision'],
      models: [...live.models, ...added],
    }
    files.push(file)
  }
  return Object.fromEntries(files.map(file => [file, projection[file]]))
}
