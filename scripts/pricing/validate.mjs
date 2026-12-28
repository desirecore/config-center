import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import Ajv from 'ajv'
import addFormats from 'ajv-formats'
import { officialSource } from './audit.mjs'
import { validateCalendar } from './holidays.mjs'

const read = path => JSON.parse(readFileSync(path,'utf8'))
const ajv = new Ajv({allErrors:true, strict:false})
addFormats(ajv)
const validate = ajv.compile(read('catalog/pricing/schema.json'))

export function checkPrices(prices, catalog, calendar, version) {
  assert.ok(validate(prices), ajv.errorsText(validate.errors))
  assert.ok(prices.presetDataVersion <= version, '批次超前')
  validateCalendar(calendar)
  const years = Object.keys(calendar.years).sort()
  const schedules = new Map()
  const models = new Set()
  for (const row of prices.models) {
    const key = row.provider + '/' + row.modelId
    assert(!models.has(key), key + ' 重复')
    models.add(key)
    officialSource(row.source)
    if (row.promotionSource) officialSource(row.promotionSource)
    const s = row.pricingSchedule
    if (!s) continue
    schedules.set(key, row)
    if (s.promotionStartsAt) assert(Date.parse(s.promotionStartsAt) < Date.parse(s.promotionEndsAt), key)
    assert.deepEqual(s.regularTiers?.idle ?? s.tiers.idle, row.rates, key + ' 常价不一致')
    if (s.peakWindows) {
      let last = '00:00'
      for (const [from,to] of s.peakWindows) {
        assert(last <= from && from < to, key + ' 高峰重叠或倒序')
        last = to
      }
      assert.equal(s.validFrom, years[0] + '-01-01')
      assert.equal(s.validUntil, (Number(years.at(-1)) + 1) + '-01-01')
      assert.deepEqual(s.holidays, years.flatMap(y => calendar.years[y].holidays))
    }
  }
  for (const access of [...catalog.accesses, ...catalog.metadata.pendingDecisions.accesses]) {
    const provider = access.metadata.sourceFile.split('/').at(-1).replace('.json','')
    for (const m of access.models) {
      const s = m.billing.find(b => b.sourceKey === 'extra.pricingSchedule')
      if (!s) continue
      const key = provider + '/' + m.apiModelId
      const model = schedules.get(key)
      assert(model, key + ' 缺少公开目录记录')
      assert.equal(s.currency, model.currency)
      assert.equal(model.unit, 'million-tokens')
      assert.deepEqual(s.amount, model.pricingSchedule, key + ' 接入面与公开价不同')
      const prices = Object.fromEntries(m.billing.filter(b => b.direction || b.sourceKey === 'extra.cacheHitPrice')
        .map(b => [b.sourceKey.replace('extra.',''),b.amount]))
      assert.deepEqual(prices, model.rates, key + ' 基础价漂移')
      const tiers = m.billing.find(b => b.sourceKey === 'extra.pricingTiers')
      if (tiers) assert.deepEqual(Object.fromEntries(tiers.amount.map(({condition,...rates}) => [condition,rates])), s.amount.tiers)
      schedules.delete(key)
    }
  }
  assert.deepEqual([...schedules.keys()], [], '价格时间表缺少对应接入面')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const data = read('catalog/pricing/v1.json')
  checkPrices(data, read('catalog/v2/catalog.json'), read('catalog/pricing/holidays-cn.json'), read('manifest.json').presetDataVersion)
  console.log('公开价与分时投影校验通过，共 ' + data.models.length + ' 条')
}
