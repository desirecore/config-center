import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { parseNotice, refresh, validateCalendar } from '../scripts/pricing/holidays.mjs'

const calendar = JSON.parse(readFileSync(new URL('../catalog/pricing/holidays-cn.json', import.meta.url)))
const notice = [
  '<h1>国务院办公厅关于2027年<br>部分节假日安排的通知</h1>',
  '具体安排通知如下。',
  '一、元旦：1月1日（周五）至3日放假，共3天。',
  '二、春节：2月5日（农历除夕、周五）至13日放假调休，共9天。1月31日、2月14日上班。',
  '三、清明节：4月3日至5日放假，共3天。',
  '四、劳动节：5月1日至5日放假调休，共5天。5月8日上班。',
  '五、端午节：6月9日放假，共1天。',
  '六、中秋节：9月15日放假，共1天。',
  '七、国庆节：10月1日至7日放假调休，共7天。9月26日、10月9日上班。',
  '节假日期间',
].join('\n')
const source = calendar.years[2027].source
const search = JSON.stringify({ searchVO: { catMap: { gongwen: { listVO: [
  { title: '国务院办公厅关于2027年部分<em>节假日</em>安排的通知', url: source },
] } } } })
const get = url => url === source ? notice : search

test('北京时间放假与周末补班分列，含单日假期和跨月补班', () => {
  validateCalendar(calendar)
  const year = calendar.years[2027]
  assert.ok(calendar.years[2026].holidays.includes('2026-02-23'))
  assert.ok(calendar.years[2026].workingWeekends.includes('2026-02-28'))
  assert.ok(year.holidays.includes('2027-06-09'))
  assert.ok(year.workingWeekends.includes('2027-01-31'))
  assert.ok(!year.holidays.includes('2027-01-31'))
  assert.deepEqual(parseNotice(notice, 2027), {
    holidays: year.holidays,
    workingWeekends: year.workingWeekends,
  })
})

test('通知残缺、日期越界、天数不符和补班信息丢失均拒绝生成', () => {
  for (const invalid of [
    notice.replace('中秋节', '其他'),
    notice.replace('6月9日', '6月31日'),
    notice.replace('共9天', '共8天'),
    notice.replace('5月8日上班。', ''),
    notice.replace('2027', '2028'),
  ]) assert.throws(() => parseNotice(invalid, 2027))
})

test('联网复核只生成候选并保留既有年份，无变化时保留原核验日期', () => {
  const { candidate, audit } = refresh(calendar, '2027-06-01', get)
  assert.deepEqual(candidate, calendar)
  assert.deepEqual(audit.changedYears, [])
  assert.equal(audit.nextYearPending, true)

  const previous = structuredClone(calendar)
  previous.years[2027].holidays.pop()
  const change = refresh(previous, '2027-06-01', get)
  assert.deepEqual(change.audit.changedYears, [2027])
  assert.deepEqual(change.candidate.years[2026], calendar.years[2026])
  assert.deepEqual(change.candidate.years[2027].holidays, calendar.years[2027].holidays)
  assert.equal(change.candidate.years[2027].checkedAt, '2027-06-01')
  assert.equal(previous.years[2027].holidays.at(-1), '2027-10-06')
})

test('拒绝空搜索、域名不符、日期重复及放假与上班冲突', () => {
  const gap = structuredClone(calendar)
  delete gap.years[2027]
  gap.years[2028] = calendar.years[2027]
  assert.throws(() => validateCalendar(gap), /年份不连续/)
  assert.throws(() => refresh(calendar, '2027-06-01', () => search.replace('www.gov.cn', 'www.gov.cn.example')))
  assert.throws(() => refresh(calendar, '2027-06-01', () => search.replace('2027年', '2020年')))
  for (const value of ['2027-01-02', '2027-01-31', '2027-02-01', '2028-01-01']) {
    const changed = structuredClone(calendar)
    changed.years[2027].workingWeekends.push(value)
    changed.years[2027].workingWeekends.sort()
    assert.throws(() => validateCalendar(changed))
  }
})
