import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { archivedModel } from './model-history.mjs'

const json = path => JSON.parse(readFileSync(new URL(`../${path}.json`, import.meta.url), 'utf8'))

test('DesireCore Flash 从预设共享规格及两套投影删除，索引和空规格文件同步保留', () => {
  const path = 'model-specs/desirecore'
  const file = json('compute/' + path)
  assert.ok(json('compute/model-specs/_index').order.includes('desirecore'))
  assert.deepEqual(file.specs, [])
  assert.deepEqual(json('compute/v2/compatibility/' + path), file)
  const ref = 'desirecore:desirecore-flash'
  const removed = new Set(['desirecore-flash', 'mt-coder'])
  for (const catalog of [json('catalog/v2/catalog'), json('compute/v2/catalog')]) {
    for (const s of catalog.specs) {
      assert.notEqual(s.modelRef, ref)
      assert.ok(!removed.has(s.identity.canonicalModelId))
      assert.ok(!s.metadata.legacyIdentity?.match?.exact?.some(id => removed.has(id)))
    }
    for (const a of catalog.accesses) {
      for (const m of a.models) {
        assert.notEqual(m.modelRef, ref)
        assert.ok(!removed.has(m.apiModelId) && !removed.has(m.request.upstreamModelId))
      }
    }
  }
  assert.ok(!Object.values(json('compute/service-map')).some(m => removed.has(m.modelName)))
})

test('撤下的预设与共享规格仅在来源页保留 v155 的原始字段、核验状态和指纹', () => {
  // 取自 v155 (9a2f5c2) 的 source-details 和来源记录。
  for (const [vendor, id, path, digest] of [
    ['moorethread', 'mt-coder', 'coding-plans/moorethread-coding', '1ac9c45a0fd97e4c9c9de0e399d3fd2cc37c7ef7c67120c27ce389bfd99664d2'],
    ['desirecore', 'desirecore-flash', 'model-specs/desirecore', '46412894993ef26514f332c51f89440ff9ff71344c4169e98496626685bbab36'],
  ]) {
    const archive = archivedModel(vendor, id, path)
    assert.equal(archive.record.status, 'pending')
    assert.deepEqual(archive.record.fieldSources, [])
    assert.equal(createHash('sha256').update(JSON.stringify(archive)).digest('hex'), digest, id)
  }
})
