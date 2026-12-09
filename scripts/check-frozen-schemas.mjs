#!/usr/bin/env node
/**
 * 冻结 Schema 门禁：schemas/*.schema.json 的字节必须与 schemas/frozen-baseline.json 登记的 SHA-256 一致。
 *
 * 为什么需要：根 V1 数据（compute/providers、compute/coding-plans 等）由已发布客户端按当时的
 * Schema 严格校验（additionalProperties: false），任何一条不通过就整份拒收运行数据。
 * 本仓 schemas/ 镜像的是「最早仍受支持的已发布客户端」接受的结构，validate.mjs 用它校验数据；
 * 只要 Schema 跟着数据一起放宽，校验就形同虚设（desirecore#7154：数据批次 144 给 V1 记录
 * 加了 wireCompat，同时放宽了 provider.schema.json，10.0.218 及更早的客户端整份拒收）。
 *
 * 修改冻结 Schema 时必须同时更新基线：先用 baselineClientVersion 及更早仍受支持版本的客户端
 * Schema 实际校验新数据，确认通过后再改 sha256，并在 verifiedBy 写明核对方式。
 *
 * 用法：node scripts/check-frozen-schemas.mjs [--root <dir>]
 * 退出码：0 = 一致；1 = 有 Schema 未登记、已删除或字节变化。
 */

import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SHA256 = /^[a-f0-9]{64}$/
const SEMVER = /^\d+\.\d+\.\d+$/

/** 返回所有问题；空数组表示通过。 */
export function checkFrozenSchemas(root = DEFAULT_ROOT) {
  const problems = []
  const schemasDir = join(root, 'schemas')
  const baselinePath = join(schemasDir, 'frozen-baseline.json')
  if (!existsSync(baselinePath)) return ['缺少 schemas/frozen-baseline.json']
  const baseline = JSON.parse(readFileSync(baselinePath, 'utf8'))
  if (baseline.formatVersion !== 1) problems.push('frozen-baseline.json 的 formatVersion 必须是 1')
  if (!SEMVER.test(baseline.baselineClientVersion ?? '')) problems.push('frozen-baseline.json 缺少合法的 baselineClientVersion')
  if (typeof baseline.verifiedBy !== 'string' || baseline.verifiedBy.trim().length < 10) problems.push('frozen-baseline.json 缺少 verifiedBy（写明用哪个客户端版本、如何核对）')
  const pinned = baseline.schemas ?? {}
  const actual = readdirSync(schemasDir).filter(f => f.endsWith('.schema.json')).sort()
  for (const file of actual) {
    const expected = pinned[file]
    if (expected === undefined) { problems.push(`${file} 未登记在 frozen-baseline.json`); continue }
    if (!SHA256.test(expected)) { problems.push(`${file} 的登记值不是 SHA-256`); continue }
    const digest = createHash('sha256').update(readFileSync(join(schemasDir, file))).digest('hex')
    if (digest !== expected) problems.push(`${file} 与冻结基线不一致（登记 ${expected.slice(0, 12)}…，实际 ${digest.slice(0, 12)}…）`)
  }
  for (const file of Object.keys(pinned)) if (!actual.includes(file)) problems.push(`${file} 已登记但文件不存在`)
  return problems
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--root')
  const problems = checkFrozenSchemas(i > 0 ? resolve(process.argv[i + 1]) : DEFAULT_ROOT)
  if (problems.length) {
    for (const p of problems) console.error(`✗ ${p}`)
    console.error('\n冻结 Schema 是已发布客户端的兼容契约。根 V1 数据不得新增客户端旧版本不认识的字段；')
    console.error('确需放宽时，先确认 baselineClientVersion 及更早仍受支持的客户端已接受新结构，再更新 frozen-baseline.json（见 AGENTS.md）。')
    process.exit(1)
  }
  console.log('✓ 冻结 Schema 与基线一致')
}
