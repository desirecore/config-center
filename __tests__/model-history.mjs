import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseSourcePage } from '../scripts/validate-sources.mjs'

// Only tests read archived access rows. They must remain absent from the active source register.
export function archivedArkModel(id, type = 'providers') {
  const file = type === 'providers' ? 'volcengine' : 'volcengine-coding'
  return archivedModel('volcengine', id, `${type}/${file}`)
}

export function archivedModel(supplier, id, path = `providers/${supplier}`) {
  const config = `compute/${path}.json`
  const page = new URL(`../docs/model-sources/providers/${supplier}/models/${id}.md`, import.meta.url)
  const text = readFileSync(page, 'utf8')
  const match = row => row.id === id && row.config === config
  const active = parseSourcePage(text)
  assert.ok(!active.records.some(match) && !active.details.some(match), `${config}#${id}`)
  const archive = parseSourcePage(text.replaceAll('<!-- historical-source-', '<!-- source-').replaceAll('| 旧 `', '| `'))
  const details = archive.details.filter(match)
  const records = archive.records.filter(match)
  assert.equal(details.length, 1, `${config}#${id} 旧参数`)
  assert.equal(records.length, 1, `${config}#${id} 旧证据`)
  return { fields: details[0].fields, record: records[0] }
}
