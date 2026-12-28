import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { audit, compare, officialSource } from '../scripts/pricing/audit.mjs'
import { checkPrices } from '../scripts/pricing/validate.mjs'

const json = file => JSON.parse(readFileSync(file,'utf8'))
const data = json('catalog/pricing/v1.json')
const calendar = json('catalog/pricing/holidays-cn.json')
const catalog = json('catalog/v2/catalog.json')
const [flash,pro] = data.models.filter(m => m.provider === 'deepseek')
const html = [
  '模型 deepseek-flash (1) deepseek-v4-pro',
  '百万tokens输入（缓存命中）空闲时段 0.02元 0.15元 高峰时段 0.04元 0.30元',
  '百万tokens输入（缓存未命中）空闲时段 1元 4.5元 高峰时段 2元 9元',
  '百万tokens输出 空闲时段 4元 13.5元 高峰时段 8元 27元',
  '北京时间周一至周五（不含中国法定节假日）9:00 - 12:00、14:00 - 18:00',
].join(' ')

test('两列峰闲价格与旧档一致，改价和结构漂移分别报告', () => {
  assert.equal(compare(flash,html).status, 'matched')
  assert.equal(compare(pro,html).status, 'matched')
  const change = compare(pro,html.replace('27元','28元'))
  assert.equal(change.status,'difference')
  assert.equal(change.proposed.peak.outputPrice,28)
  assert.equal(change.current.peak.outputPrice,27)
  assert.throws(() => compare(pro,html.replace('14:00','15:00')))
  assert.throws(() => compare(flash,html.replace('4元 13.5元','')))
})

test('提价、活动到期和单页故障保留独立差异，现行数据只读', async () => {
  const sample = data.models.find(m => m.provider === 'antdigital' && m.pricingSchedule)
  const input = [sample,pro,flash]
  const snapshot = structuredClone(input)
  const responses = await audit(input,{}, async url => {
    if (url === pro.source) throw Error('timeout')
    const price = {priceCode:'INPUT',unitCode:'M_TOKENS',originalPrice:'0.4',priceValue:'0.4'}
    return JSON.stringify({data:{id:sample.modelId,priceInfo:{prices:[{priceCurrency:'CNY',price:[price]}]}}})
  },new Date(sample.pricingSchedule.promotionEndsAt))
  assert.equal(responses.filter(r => r.status === 'failed').length,2)
  assert.equal(responses.find(r => r.expired).status,'difference')
  assert.deepEqual(input,snapshot)
})

test('正文变化只进复核，壳页、错误域名及缺少金额拒绝', () => {
  const m = data.models.find(m => m.provider === 'zhipu' && m.rates)
  const body = m.modelId + ' 每百万 token 0.05 元'
  const {evidence} = compare(m,body)
  assert.equal(compare(m,body,evidence).status,'unchanged-evidence')
  assert.equal(compare(m,body.replace('0.05','0.06'),evidence).status,'review')
  assert.throws(() => compare(m,'<script>' + body + '</script>',evidence))
  assert.throws(() => officialSource('https://other.invalid/models'))
})

test('真实价目及投影约束档位、日历、常价和重复身份', () => {
  const check = prices => checkPrices(prices,catalog,calendar,data.presetDataVersion)
  check(data)
  for (const mutate of [
    x => x.models.push(x.models[0]),
    x => x.models[0].pricingSchedule.holidays.pop(),
    x => { x.models[0].pricingSchedule.peakWindows[0][1] = '15:00' },
    x => { x.models[0].pricingSchedule.tiers.peak.inputPrice = 0 },
    x => { x.models.find(m => m.pricingSchedule?.promotionEndsAt).rates.inputPrice = 0 },
  ]) {
    const copy = structuredClone(data)
    mutate(copy)
    assert.throws(() => check(copy))
  }
})

test('小米只读境内实时和批量，海外价格不同、无价和多列均不混用', () => {
  const m = data.models.find(x => x.provider === 'xiaomi' && x.variants)
  const row = '国内：元 / 百万 tokens 实时推理 ' + m.modelId + ' ¥0.02 ¥1.00 ¥2.00 批量推理 ' +
    m.modelId + ' ¥0.01 ¥0.50 ¥1.00 海外 ' + m.modelId + ' $1.00'
  assert.equal(compare(m,row).status,'matched')
  assert.equal(compare(m,row.replace('¥0.01','¥0.012')).status,'difference')
  assert.throws(() => compare(m,row.split('批量')[0]))
  assert.throws(() => compare(m,row + ' ' + m.modelId + ' ¥0.09'))
})

test('方舟同一原厂页面备用入口需匹配同版单价和分辨率', async () => {
  const m = data.models.find(x => x.source.endsWith('model-pricing.md') && x.modelId.includes('mini'))
  const table = '元/M token |Doubao-Seedance-2.0-mini |480p、720p |<br>23.00<br> | 14.00 |'
  const calls = []
  const [row] = await audit([m],{},async url => {
    calls.push(url)
    if (url === m.source) throw Error('timeout')
    return table
  })
  assert.equal(calls.length,2)
  assert.equal(new URL(row.fetched).hostname,new URL(m.source).hostname)
  assert.equal(row.status,'matched')
  assert.throws(() => compare(m,table.replace('720p','1080p')))
  assert.equal(compare(m,table.replace('14.00','11.00')).status,'difference')
})

test('方舟 Markdown 返回空壳时核对同站可见表，跳过导航中的同名视频链接', async () => {
  const m = data.models.find(x=>x.source.endsWith('model-pricing.md') && x.modelId.includes('seedance') && x.variants.length===5)
  const html = '<nav>Doubao-Seedance-2.0 视频教程</nav><table><tr><th>元/M token</th><td>Doubao-Seedance-2.0</td>' +
    '<td>480p、720p</td><td>46</td><td>28</td><td>1080p</td><td>51</td><td>31</td><td>4K</td><td>26</td><td>16</td></tr></table> 补充说明'
  const [entry] = await audit([m],{},async url => url === m.source ? '<div>Loading...</div>' : html)
  assert.equal(entry.status,'matched')
  assert.equal(entry.proposed.length,6)
  assert.equal(compare(m,html.replace('>16<','>18<')).status,'difference')
  assert.throws(() => compare(m,html.replace('元/M token','美元/秒')))
})
