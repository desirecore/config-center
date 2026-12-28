import { readFileSync, writeFileSync } from 'node:fs'
import { validateCalendar } from './holidays.mjs'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const write = (path, value) => writeFileSync(path, JSON.stringify(value, null, 2) + '\n')

// 保留 V2 的基础报价和旧客户端档位。新客户端只需读取同一接入面的时间表。
function projectSchedule(model, schedule) {
  const sourceKey = 'extra.pricingSchedule'
  const existing = model.billing.find(b => b.sourceKey === sourceKey)
  if (existing) {
    existing.amount = schedule
    return
  }
  model.billing.push({
    sourceKey, amount: schedule, currency: model.billing[0].currency,
    unit: 'tiered-source-unit', verification: 'officially-verified-access-contract',
  })
  model.metadata.projection.extraKeys.push('pricingSchedule')
}

const calendar = read('catalog/pricing/holidays-cn.json')
validateCalendar(calendar)
const years = Object.keys(calendar.years).sort()
const catalog = read('catalog/v2/catalog.json')
const active = catalog.accesses
const pending = catalog.metadata.pendingDecisions.accesses
const direct = active.find(a => a.id === 'provider-deepseek-001')
for (const model of direct.models) {
  const prices = model.billing.find(b => b.sourceKey === 'extra.pricingTiers').amount
  projectSchedule(model, {
    timeZone: calendar.timeZone,
    peakWindows: [['09:00', '12:00'], ['14:00', '18:00']],
    holidays: years.flatMap(year => calendar.years[year].holidays),
    validFrom: years[0] + '-01-01',
    validUntil: (Number(years.at(-1)) + 1) + '-01-01',
    tiers: Object.fromEntries(prices.map(({condition, ...rates}) => [condition, rates])),
  })
}

const prices = read('catalog/pricing/v1.json')
const promotions = prices.models.filter(m => m.pricingSchedule?.promotionEndsAt)
for (const {provider, modelId, pricingSchedule} of promotions) {
  const {promotionEndsAt, promotionStartsAt, tiers} = pricingSchedule
  const access = [...active, ...pending].find(a => a.metadata.sourceFile === 'compute/providers/' + provider + '.json')
  const model = access.models.find(m => m.apiModelId === modelId)
  const regular = Object.fromEntries(model.billing.filter(b => b.direction).map(b => [b.sourceKey, b.amount]))
  projectSchedule(model, {
    timeZone: calendar.timeZone, ...(promotionStartsAt ? {promotionStartsAt} : {}), promotionEndsAt,
    tiers, regularTiers: {idle: regular},
  })
}
for (const model of direct.models) {
  const row = prices.models.find(m => m.provider === 'deepseek' && m.modelId === model.apiModelId)
  row.pricingSchedule = model.billing.find(b => b.sourceKey === 'extra.pricingSchedule').amount
}
prices.presetDataVersion = read('manifest.json').presetDataVersion
write('catalog/v2/catalog.json', catalog)
write('catalog/pricing/v1.json', prices)
