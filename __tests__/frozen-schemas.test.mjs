/**
 * 冻结 Schema 门禁测试（desirecore#7154）：Schema 字节一变就必须显式更新基线。
 */
import { test } from 'node:test'
import { strict as assert } from 'node:assert'
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkFrozenSchemas } from '../scripts/check-frozen-schemas.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function withCopy(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'frozen-schemas-'))
  try { cpSync(join(ROOT, 'schemas'), join(dir, 'schemas'), { recursive: true }); return fn(dir) }
  finally { rmSync(dir, { recursive: true, force: true }) }
}

test('仓库当前的 Schema 与冻结基线一致', () => {
  assert.deepEqual(checkFrozenSchemas(ROOT), [])
})

test('给 provider 冻结 Schema 加字段而不更新基线会失败（#7154 的回归形态）', () => withCopy(dir => {
  const file = join(dir, 'schemas', 'provider.schema.json')
  const schema = JSON.parse(readFileSync(file, 'utf8'))
  schema.properties.wireCompat = { type: 'object' }
  writeFileSync(file, JSON.stringify(schema, null, 2) + '\n')
  const problems = checkFrozenSchemas(dir)
  assert.equal(problems.length, 1)
  assert.match(problems[0], /provider\.schema\.json 与冻结基线不一致/)
}))

test('新增未登记的 Schema 或删除已登记的 Schema 都会失败', () => withCopy(dir => {
  writeFileSync(join(dir, 'schemas', 'extra.schema.json'), '{}\n')
  rmSync(join(dir, 'schemas', 'pricing.schema.json'))
  const problems = checkFrozenSchemas(dir)
  assert.ok(problems.some(p => p.includes('extra.schema.json 未登记')))
  assert.ok(problems.some(p => p.includes('pricing.schema.json 已登记但文件不存在')))
}))

test('基线缺少核对说明或客户端版本会失败', () => withCopy(dir => {
  const file = join(dir, 'schemas', 'frozen-baseline.json')
  const baseline = JSON.parse(readFileSync(file, 'utf8'))
  delete baseline.verifiedBy
  baseline.baselineClientVersion = 'latest'
  writeFileSync(file, JSON.stringify(baseline))
  const problems = checkFrozenSchemas(dir)
  assert.ok(problems.some(p => p.includes('baselineClientVersion')))
  assert.ok(problems.some(p => p.includes('verifiedBy')))
}))

test('根 V1 Provider 记录不得出现冻结 Schema 未声明的顶层字段', () => {
  const schema = JSON.parse(readFileSync(join(ROOT, 'schemas', 'provider.schema.json'), 'utf8'))
  assert.equal(schema.additionalProperties, false)
  const allowed = new Set(Object.keys(schema.properties))
  let checked = 0
  for (const dirName of ['providers', 'coding-plans']) {
    const dir = join(ROOT, 'compute', dirName)
    for (const name of JSON.parse(readFileSync(join(dir, '_index.json'), 'utf8')).order ?? []) {
      const record = JSON.parse(readFileSync(join(dir, `${name}.json`), 'utf8'))
      const extra = Object.keys(record).filter(k => !allowed.has(k))
      assert.deepEqual(extra, [], `${dirName}/${name}.json`)
      checked++
    }
  }
  assert.ok(checked >= 30, `只检查了 ${checked} 条记录`)
})
