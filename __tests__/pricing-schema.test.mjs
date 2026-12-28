import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'

const read = name => JSON.parse(readFileSync(new URL('../catalog/pricing/' + name, import.meta.url)))
const catalog = read('v1.json')
const validate = addFormats(new Ajv({ allErrors: true })).compile(read('schema.json'))

test('公开报价契约接受逐项核对的原厂目录，包括非 token、峰闲、促销及待核条目', () => {
  assert.ok(validate(catalog), JSON.stringify(validate.errors))
})

function rejects(select, alter) {
  const model = structuredClone(catalog.models.find(select))
  alter(model)
  assert.equal(validate({ ...catalog, models: [model] }), false, JSON.stringify(model))
}

test('拒绝模糊标识、非 HTTPS 来源、无效日期和非标字段', () => {
  const any = () => true
  rejects(any, m => { m.modelId = 'model*' })
  rejects(any, m => { m.provider = '' })
  rejects(any, m => { m.source = 'http://example.com' })
  rejects(any, m => { m.checkedAt = '2026-02-29' })
  rejects(any, m => { m.rates.unlisted = 1 })
  rejects(any, m => { m.extra = {} })
})

test('未知单价只允许保留待核事实，不能用零报价替代', () => {
  const priced = m => m.rates
  rejects(priced, m => { delete m.unit })
  rejects(priced, m => { delete m.rates })
  rejects(priced, m => { m.rates.inputPrice = -0.01 })
  rejects(priced, m => { m.rates = {} })
  rejects(m => m.status === 'pending', m => { m.rates = { inputPrice: 0 } })
  rejects(m => m.variants, m => { m.variants[0].condition = ' ' })
})

test('拒绝残缺峰闲档、失效日期、无时区的活动和缺失的恢复常价', () => {
  const peak = m => m.pricingSchedule?.peakWindows
  const sale = m => m.pricingSchedule?.promotionEndsAt
  rejects(peak, m => { delete m.pricingSchedule.tiers.peak })
  rejects(peak, m => { m.pricingSchedule.peakWindows[0][1] = '24:60' })
  rejects(peak, m => { m.pricingSchedule.holidays.push('2027-02-30') })
  rejects(sale, m => { m.pricingSchedule.promotionEndsAt = '2027-01-01T00:00:00' })
  rejects(sale, m => { delete m.pricingSchedule.regularTiers })
})
