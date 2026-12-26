import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'

const read = path => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'))
const catalog = read('compute/v2/catalog.json')
const oldApi = read('compute/providers/tencent.json')
const oldPlan = read('compute/coding-plans/tencent-token.json')
const api = read('compute/providers/tencent-tokenhub.json')
const plan = read('compute/coding-plans/tencent-tokenhub-plan.json')

test('旧混元清退仅适用于原受管 ID、主机与路径，保留旧凭据引用', () => {
  assert.equal(oldApi.id, 'provider-tencent-001')
  assert.equal(oldApi.baseUrl, 'https://api.hunyuan.cloud.tencent.com/v1')
  assert.equal(oldApi.apiKeyRef, 'tencent')
  assert.deepEqual(oldApi.services, [])
  assert.deepEqual(oldApi.models, [])
  for (const id of [
    'hunyuan-2.0-thinking-20251109', 'hunyuan-2.0-instruct-20251111',
    'hunyuan-turbos-latest', 'hunyuan-t1-latest', 'hunyuan-t1-vision', 'hunyuan-turbos-vision',
  ]) {
    assert.ok(oldApi.tombstones.includes(id), id)
    assert.ok(catalog.specs.some(s => s.modelRef === `tencent:${id}`), id)
  }
  const rules = catalog.retirements.filter(rule => rule.providerId === oldApi.id)
  assert.equal(rules.length, 1)
  assert.equal(rules[0].scope, 'managed-provider')
  assert.deepEqual(rules[0].origin, { exactHost: 'api.hunyuan.cloud.tencent.com', pathPrefix: '/v1' })
  assert.equal(rules[0].preserveCredentials, true)
  assert.equal(rules[0].vendorDomainShutdownConfirmed, false)
  assert.equal(rules[0].effectiveAt, '2026-09-29T16:00:00Z')
})

test('腾讯旧套餐保留原地址及 Auto，明确下架的型号与别名均写入墓碑', () => {
  assert.equal(oldPlan.id, 'provider-tencent-token-001')
  assert.equal(oldPlan.baseUrl, 'https://api.lkeap.cloud.tencent.com/plan/v3')
  assert.deepEqual(oldPlan.models.map(m => m.modelName), ['tc-code-latest'])
  for (const id of [
    'hunyuan-2.0-thinking', 'hunyuan-2.0-instruct', 'hunyuan-t1', 'hunyuan-turbos',
    'kimi-k2.5', 'glm-5', 'glm-5.1', 'glm-5-0', 'glm-5-1',
    'minimax-m2.5', 'minimax-m2.7', 'minimax-m-2-5', 'minimax-m-2-7',
  ]) assert.ok(oldPlan.tombstones.includes(id), id)
  assert.ok(!oldPlan.tombstones.includes('tc-code-latest'))
  assert.ok(!catalog.retirements.some(rule => rule.providerId === oldPlan.id))
})

test('TokenHub 两条接入独立启用，套餐与按量不共享密钥、计价或默认映射', () => {
  const presets = [oldApi, oldPlan, api, plan]
  assert.equal(new Set(presets.map(p => p.id)).size, presets.length)
  assert.equal(new Set(presets.map(p => p.apiKeyRef)).size, presets.length)
  assert.equal(api.baseUrl, 'https://tokenhub.tencentmaas.com/v1')
  assert.equal(plan.baseUrl, 'https://tokenhub.tencentmaas.com/plan/v3')
  assert.equal(api.priceCurrency, 'CNY')
  assert.equal(plan.priceCurrency, undefined)
  assert.equal(plan.accessMode, 'token-plan')
  assert.equal(plan.models[0].modelName, 'tc-code-latest')
  const defaults = Object.values(read('compute/service-map.json'))
  for (const p of [api, plan]) {
    assert.ok(p.apiKeyRef && p.apiKeyRef !== oldApi.provider)
    assert.equal(p.enabled, false)
    assert.equal(p.apiKeyVerified, false)
    assert.equal(p.status, 'unconfigured')
    assert.equal(p.apiFormat, 'openai-completions')
    assert.ok(!defaults.some(entry => entry.providerId === p.id))
    const access = catalog.accesses.find(a => a.id === p.id)
    for (const m of access.models) {
      const row = p.models.find(r => r.modelName === m.apiModelId)
      const spec = catalog.specs.find(s => s.modelRef === m.modelRef)
      const result = resolveEffectiveModel(spec, m, {
        publicationState: 'published', requiredClientVersion: '0.0.0', clientVersion: '10.0.218',
        connection: access.connection, now: '2026-12-26T00:00:00Z',
      })
      assert.equal(result.eligibleForCall, true)
      assert.equal(result.eligibleForAutoRouting, false)
      if (p === plan) {
        assert.ok(m.billing.every(item => item.sourceKey === 'extra.pricingNotes' && item.unit === 'annotation'))
        assert.equal(row.inputPrice, undefined)
        assert.equal(row.outputPrice, undefined)
        assert.equal(row.extra?.cachedInputPrice, undefined)
      }
      if (m.apiModelId === 'tc-code-latest') {
        assert.equal(m.binding.kind, 'dynamic')
        assert.equal(m.modelRef, null)
      } else {
        assert.equal(m.modelRef, 'tencent:' + m.apiModelId)
        assert.equal(m.binding.kind, 'exact')
        assert.deepEqual(row.extra.reasoning, { supportedEfforts: ['high'], defaultEffort: 'high' })
        assert.deepEqual([row.contextWindow, result.facts.maxInputTokens, row.maxOutputTokens], [1000000, 960000, 64000])
      }
    }
  }
  for (const [id, input, output, cached] of [['hy4', 6, 18, 0.3], ['hy4-flash', 0.5, 2, 0.02]]) {
    const row = api.models.find(m => m.modelName === id)
    assert.deepEqual([row.inputPrice, row.outputPrice, row.extra.cachedInputPrice], [input, output, cached])
    const subscribed = plan.models.find(m => m.modelName === id)
    assert.match(subscribed.extra.pricingNotes, id === 'hy4' ? /120 积分.+360 积分.+6 积分/ : /10 积分.+40 积分.+0\.4 积分/)
  }
})
