import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import Ajv from 'ajv'
import { resolveEffectiveModel } from '../scripts/catalog-v2/effective-model.mjs'
import { previewDecisions } from '../scripts/catalog-v2/pending-decisions.mjs'
import { compileCatalog } from '../scripts/catalog-v2/compile.mjs'

const read = file => JSON.parse(readFileSync(new URL('../' + file, import.meta.url), 'utf8'))
const catalog = read('catalog/v2/catalog.json')
const active = compileCatalog(catalog)
const { output, projection, resolverParity } = compileCatalog(previewDecisions(catalog))
const validate = new Ajv({strict: false}).compile(read('schemas/provider.schema.json'))
const registered = read('compute/providers/_index.json').order
const endpoints = {
  'bailian-decision': 'https://trial.cn-beijing.maas.aliyuncs.com/compatible-mode/v1',
  'bocha-jev': 'https://jev.bocha.cn/v1',
  antdigital: 'https://maas-api.antdigital.com/v1',
  siliconflow: 'https://api.siliconflow.cn/v1',
  volcengine: 'https://ark.cn-beijing.volces.com/api/v3',
}
const ids = {
  'bailian-decision': ['decision-model'],
  'bocha-jev': ['bocha-jev-v1'],
  antdigital: ['lingdt-decision-1.1-4b', 'lingdt-decision-1.1-27b', 'lingdt-decision-vl-1.0-4b', 'lingdt-decision-fast-1.0'],
  siliconflow: ['Kev-4b', 'SemIf'],
  volcengine: ['doubao-seed-2-1-lite-260915-decision'],
}

for (const [name, expected] of Object.entries(ids)) {
  test(name + ' exposes decision-only models and keeps the candidate V2 adapter disabled', () => {
    const provider = projection['compute/providers/' + name + '.json']
    assert.ok(validate(provider), JSON.stringify(validate.errors))
    const live = active.projection['compute/providers/' + name + '.json']
    if (catalog.metadata.pendingDecisions) {
      assert.equal(registered.includes(name), Boolean(live))
      assert.equal(live?.services.includes('decision') ?? false, false)
      assert.deepEqual(provider.models.filter(m => !expected.includes(m.modelName)), live?.models ?? [])
      assert.equal(active.output.metadata.pendingDecisions, undefined)
      assert.equal(active.output.accesses.some(a => a.id === provider.id && a.models.some(m => expected.includes(m.apiModelId))), false)
    } else {
      assert.ok(registered.includes(name))
    }
    assert.equal(provider.baseUrl, endpoints[name])
    assert.ok(provider.services.includes('decision'))
    assert.equal(provider.enabled, false)
    assert.equal(provider.apiKeyVerified, false)
    const decisions = provider.models.filter(model => model.serviceType?.includes('decision'))
    assert.deepEqual(decisions.map(model => model.modelName), expected)
    const mixed = name === 'siliconflow' || name === 'volcengine'
    if (mixed) {
      if (catalog.metadata.pendingDecisions) assert.equal(provider.requiredClientVersion, live.requiredClientVersion)
      assert.equal(provider.apiFormat, 'openai-completions')
      assert.ok(provider.models.some(model => model.serviceType?.includes('chat')))
      assert.equal(provider.apiKeyRef, name)
    } else {
      assert.equal(provider.apiFormat, 'system-one')
      assert.equal(provider.credentialMode, 'required')
      assert.equal(provider.requiredClientVersion, '10.0.236')
      assert.deepEqual(provider.services, ['decision'])
      assert.equal(provider.apiKeyRef, name)
    }
    const access = output.accesses.find(a => a.id === provider.id)
    for (const model of decisions) {
      assert.equal(model.extra?.apiFormatOverride ?? provider.apiFormat, 'system-one')
      assert.deepEqual(model.serviceType, ['decision'])
      assert.deepEqual(model.capabilities, ['decision'])
      const row = resolverParity.models.find(r => r.accessId === provider.id && r.apiModelId === model.modelName)
      assert.equal(row.eligibleForCall, false)
      assert.equal(row.eligibleForAutoRouting, false)
      assert.ok(row.blockedReasons.includes('unknown-adapter'))
      const entry = access.models.find(m => m.apiModelId === model.modelName)
      assert.equal(model.requiredClientVersion, '10.0.236')
      assert.equal(entry.requiredClientVersion, model.requiredClientVersion)
      const spec = output.specs.find(s => s.modelRef === entry.modelRef)
      for (const clientVersion of ['10.0.235', '10.0.236']) {
        const result = resolveEffectiveModel(spec, entry, {
          connection: access.connection, clientVersion, requiredClientVersion: '0.0.0', publicationState: 'published',
        })
        assert.equal(result.blockedReasons.includes('client-update-required'), clientVersion === '10.0.235')
      }
      if (mixed) assert.equal(entry.binding.kind, 'access-local')
      else {
        assert.deepEqual(spec.facts.serviceType, ['decision'])
        assert.deepEqual(spec.routing, {})
      }
    }
    if (name === 'volcengine') {
      assert.equal(decisions[0].apiModelId, 'doubao-seed-2-1-lite-260915')
      assert.equal(decisions[0].inputPrice, undefined)
    }
  })
}
