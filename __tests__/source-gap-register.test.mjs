import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, appendFileSync, readFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'
import { classifyGap, missingFactFields, syncRegister } from '../scripts/update-source-gap-register.mjs'
const readable = new Map([['official', { retrieval: 'fetched' }]])
const row = proofs => ({ status: proofs.length ? 'partial' : 'pending', sources: [{ source: 'official' }], fieldSources: proofs.map(field => ({ field })) })
test('unreadable official websites and missing model facts are distinct', () => {
  assert.equal(classifyGap(row([]), new Map([['official', { retrieval: 'shell' }]])), 'blocked')
  assert.equal(classifyGap(row([]), readable), 'pending')
  assert.equal(classifyGap(row(['modelName']), readable), 'idOnly')
  assert.equal(classifyGap(row(['modelName', 'maxOutputTokens']), readable), 'partial')
  assert.equal(classifyGap({ ...row([]), sources: [] }, readable), 'missing')
  assert.equal(classifyGap({ ...row([]), status: 'historical' }, readable), 'historical')
})
test('parent proof covers child contract fields; product routing is not a supplier fact', () => {
  const data = { modelName: 'example', contextWindow: 1000, extra: { reasoning: { supportedEfforts: ['low'], defaultEffort: 'low' }, cachePricing: { read: 1 }, pricingNotes: 'internal note' }, routing: { routingPriority: 1 } }
  assert.deepEqual(missingFactFields(data, [{ field: 'modelName' }, { field: 'extra.reasoning' }]), ['contextWindow', 'extra.cachePricing.read'])
})
test('an edited register cannot silently diverge from field evidence', () => {
  const root = mkdtempSync(join(tmpdir(), 'source-gaps-'))
  const repo = fileURLToPath(new URL('../', import.meta.url))
  try {
    for (const path of ['compute', 'catalog/v2/catalog.json', 'docs/model-sources', 'docs/source-gaps', 'docs/source-rechecks']) cpSync(join(repo, path), join(root, path), { recursive: true })
    rmSync(join(root, 'docs/model-sources/providers/github-copilot/models'), { recursive: true, force: true })
    assert.deepEqual(syncRegister(root, true).errors, [])
    appendFileSync(join(root, 'docs/source-gaps/providers/openai.md'), '\nIncorrect manual verification claim\n')
    assert.match(syncRegister(root, true).errors.join('\n'), /openai\.md: 来源缺口清单过期/)
  } finally { rmSync(root, { recursive: true, force: true }) }
})

test('默认用途按接入而非型号名对应，重复用途合并，云端动态入口单列', () => {
  const repo = fileURLToPath(new URL('../', import.meta.url))
  const page = readFileSync(join(repo, 'docs/source-gaps/README.md'), 'utf8')
  const defaults = page.split('## 默认用途优先复核')[1].split('## 各供应商清单')[0]
  assert.match(defaults, /chat、vision .*providers\/openai\/models\/gpt-5\.4-mini\.md/)
  assert.match(defaults, /tts .*providers\/minimax\/models\/speech-2\.8-turbo\.md/)
  assert.doesNotMatch(defaults, /\| summary \|/)
})
