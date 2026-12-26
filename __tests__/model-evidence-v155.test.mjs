import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'
import { archivedModel } from './model-history.mjs'

const json = file => JSON.parse(readFileSync(new URL(`../${file}.json`, import.meta.url), 'utf8'))
const catalog = json('compute/v2/catalog')

test('v155 两份逐项核查清单完整覆盖 v154 的基线文件和型号，不漏记同名套餐', () => {
  // v154 (86d975a) 的原始缺口，按 config#id 排序后计算。保留移除项用于回查。
  for (const [file, count, digest] of [
    ['access', 7, '675e0899f5a796ed9aae94e9a04ec9abf63451cd37b651ca12f4d10d0d9774b0'],
    ['specs', 6, 'dbf7f27d585d25f192ddd5ea9b222cbb051f5317de5af8802417235bf9a3f3fc'],
  ]) {
    const url = new URL(`../docs/source-rechecks/2026-12-26/v155/${file}.md`, import.meta.url)
    const keys = readFileSync(url, 'utf8').split('\n').filter(line => line.startsWith('| [`')).map(line => {
      const [, config, model, note, evidence] = line.split('|')
      const name = text => text.match(/\[`([^`]+)`\]/)[1]
      assert.ok(note.trim())
      const links = [...evidence.matchAll(/\]\(([^)]+SOURCES\.md)#([a-z0-9-]+)\)/gi)]
      assert.ok(links.length, model)
      for (const [, path, anchor] of links) {
        const source = readFileSync(new URL(path, url), 'utf8')
        assert.ok(source.includes(`### ${anchor}\n`), anchor)
      }
      return `${name(config)}#${name(model)}`
    })
    assert.equal(keys.length, count)
    assert.equal(new Set(keys).size, count)
    assert.equal(createHash('sha256').update(keys.sort().join('\n')).digest('hex'), digest)
  }
})

test('15 条清退项的历史价格、字段、证据与原指纹保持 v154 快照', () => {
  const rows = []
  for (const [vendor, file, ids] of [
    ['mistral', 'providers/mistral', ['codestral-latest']],
    ['moonshot', 'providers/moonshot', ['kimi-k2.6', 'kimi-k2.7-code', 'kimi-k2.7-code-highspeed']],
    ['openai', 'providers/openai', ['gpt-4.1', 'gpt-4.1-mini', 'gpt-4o', 'gpt-4o-mini', 'tts-1', 'tts-1-hd']],
    ['xiaomi', 'providers/xiaomi', ['mimo-x-flash-preview', 'mimo-x-pro-preview']],
    ['alibaba', 'coding-plans/dashscope-token-plan', ['glm-4.7']],
    ['infini', 'coding-plans/infini-coding', ['deepseek-v3']],
    ['kwai', 'coding-plans/kwai-coding', ['kwai-coder']],
  ]) {
    const provider = json('compute/' + file)
    assert.deepEqual(json('compute/v2/compatibility/' + file), provider)
    const access = catalog.accesses.find(a => a.id === provider.id)
    assert.deepEqual(access.connection.tombstones, provider.tombstones)
    assert.equal(new Set(provider.tombstones).size, provider.tombstones.length)
    for (const id of ids) {
      assert.ok(provider.tombstones.includes(id), id)
      assert.ok(!provider.models.some(m => m.modelName === id || m.apiModelId === id), id)
      assert.ok(!access.models.some(m => m.apiModelId === id || m.request.upstreamModelId === id), id)
      const {record, fields} = archivedModel(vendor, id, file)
      rows.push([vendor, id, file, record, fields])
    }
  }
  rows.sort((a, b) => a[1] < b[1] ? -1 : 1)
  assert.equal(rows.length, 15)
  assert.equal(createHash('sha256').update(JSON.stringify(rows)).digest('hex'),
    'de695cf6d9328d477611cb0db65d0f98520d74bb8a47e4c384ff882888aad00c')
})

test('近期退役精确到原厂和快照，Kimi 月底的预告未伪造精确日期', () => {
  for (const [vendor, id, date, aliases] of [
    ['mistral', 'codestral-latest', '2026-12-31', ['codestral-2508', 'codestral-25-08']],
    ['moonshot', 'kimi-k2.6', null, []],
    ['moonshot', 'kimi-k2.7-code', null, []],
    ['openai', 'tts-1', '2027-01-06', []],
    ['openai', 'tts-1-hd', '2027-01-06', []],
    ['openai', 'gpt-4o', '2027-01-14', ['gpt-4o-2024-08-06', 'gpt-4o-2024-11-20']],
    ['openai', 'gpt-4o-mini', '2027-01-14', ['gpt-4o-mini-2024-07-18']],
    ['openai', 'gpt-4.1', '2027-01-14', ['gpt-4.1-2025-04-14']],
    ['openai', 'gpt-4.1-mini', '2027-01-14', ['gpt-4.1-mini-2025-04-14']],
  ]) {
    const s = json('catalog/v2/catalog').specs.find(s => s.modelRef === vendor + ':' + id)
    const old = json('compute/model-specs/' + vendor).specs.find(m => m.id === id)
    const api = json('compute/providers/' + vendor)
    const shutdown = s.metadata.recordedFacts[vendor + 'ApiShutdown']
    assert.equal(s.lifecycle.status, 'historical')
    assert.equal(old.family, undefined)
    assert.deepEqual(old.match, { exact: [id, ...aliases] })
    assert.notEqual(s.routing.eligibleForAgent, true)
    assert.ok(!catalog.accesses.some(a => a.models.some(m => m.modelRef === s.modelRef)))
    assert.deepEqual(shutdown.apiIds, old.match.exact)
    if (date) assert.equal(shutdown.date, date)
    else {
      assert.equal(shutdown.expectedMonth, '2026-12')
      assert.equal(shutdown.date, undefined)
    }
    for (const key of old.match.exact) assert.ok(api.tombstones.includes(key), key)
  }
  const api = json('compute/providers/openai')
  assert.ok(api.tombstones.includes('gpt-4o-2024-05-13'))
  assert.ok(!api.services.includes('tts'))
  assert.ok(!api.models.some(m => m.serviceType.includes('tts')))
  assert.equal(json('compute/service-map').tts.modelName, 'speech-2.8-turbo')
  assert.ok(json('compute/coding-plans/moonshot-coding').models.some(m => m.modelName === 'kimi-for-coding'))
})

test('个人套餐停用限定原始主机和路径，不能删除密钥或影响其他渠道', () => {
  const infini = json('compute/coding-plans/infini-coding')
  const rules = catalog.retirements.filter(r => r.providerId === infini.id)
  assert.equal(rules.length, 1)
  const [rule] = rules
  assert.equal(rule.scope, 'managed-provider')
  assert.deepEqual(rule.origin, {exactHost: 'cloud.infini-ai.com', pathPrefix: '/maas/coding/v1'})
  assert.equal(rule.effectiveAt, '2026-06-26T15:59:59Z')
  assert.equal(rule.preserveCredentials, true)
  assert.equal(rule.vendorDomainShutdownConfirmed, false)
  assert.equal(rule.evidence.kind, 'official-announcement')
  assert.ok(!catalog.retirements.some(r => ['provider-kwai-coding-001', 'provider-moorethread-coding-001'].includes(r.providerId)))
})
