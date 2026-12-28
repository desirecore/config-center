import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const policySearch = 'https://sousuo.www.gov.cn/search-gov/data?t=zhengcelibrary&q=' +
  encodeURIComponent('节假日安排的通知')
const officialNotice = /^https:\/\/www\.gov\.cn\/zhengce\/(?:zhengceku|content)\/\d{6}\/content_\d+\.htm$/
const dayMs = 86_400_000

function isoDay(timestamp) {
  return new Date(timestamp).toISOString().slice(0, 10)
}

function day(year, month, date) {
  const timestamp = Date.UTC(+year, +month - 1, +date)
  if (isoDay(timestamp) !== [year, month, date].map(n => String(n).padStart(2, '0')).join('-')) {
    throw new Error('日期越界')
  }
  return timestamp
}

export function validateCalendar(calendar) {
  if (calendar.schemaVersion !== 1 || calendar.timeZone !== 'Asia/Shanghai' || !Object.keys(calendar.years).length) {
    throw new Error('日历格式或时区错误')
  }
  const years = Object.keys(calendar.years).sort()
  for (const [index, year] of years.entries()) {
    if (+year !== +years[0] + index) throw new Error(year + ' 日历年份不连续')
    const entry = calendar.years[year]
    if (!/^\d{4}$/.test(year) || !officialNotice.test(entry.source) || !/^\d{4}-\d\d-\d\d$/.test(entry.checkedAt)) {
      throw new Error(year + ' 来源或核验日期错误')
    }
    day(...entry.checkedAt.split('-'))
    const { holidays, workingWeekends } = entry
    if (!Array.isArray(holidays) || !holidays.length || !Array.isArray(workingWeekends)) {
      throw new Error(year + ' 缺少放假或调休数组')
    }
    for (const dates of [holidays, workingWeekends]) {
      for (const [i, value] of dates.entries()) {
        if (!/^\d{4}-\d\d-\d\d$/.test(value) || !value.startsWith(year) || value <= dates[i - 1]) {
          throw new Error(year + ' 日期跨年、重复或乱序')
        }
        const weekday = new Date(day(...value.split('-'))).getUTCDay()
        if (dates === workingWeekends && (holidays.includes(value) || ![0, 6].includes(weekday))) {
          throw new Error(value + ' 调休日期冲突或非周末')
        }
      }
    }
  }
}

// Only accept the observed State Council notice format. New wording needs review.
export function parseNotice(html, year) {
  // 只提取通知正文的文本片段，日期解析无须保留页面标签。
  const parts = Array.from(('>' + html + '<').matchAll(/>([^<>]+)</g), match => match[1])
  const text = parts.join('').replace(/&nbsp;|\s/g, '').replace(/（[^（）]*）/g, '')
  if (!text.includes('国务院办公厅关于' + year + '年部分节假日安排的通知')) {
    throw new Error(year + ' 通知标题不匹配')
  }
  const holidays = []
  const workingWeekends = []
  const names = ['元旦', '春节', '清明节', '劳动节', '端午节', '中秋节', '国庆节']
  let rest = text.split('具体安排通知如下。')[1]
  for (const [i, name] of names.entries()) {
    const heading = '一二三四五六七'[i] + '、' + name + '：'
    if (!rest?.startsWith(heading)) throw new Error(year + ' 通知缺少 ' + name)
    const match = rest.slice(heading.length).match(
      /^(\d+)月(\d+)日(?:至(?:(\d+)月)?(\d+)日)?放假(调休)?，共(\d+)天。/
    )
    if (!match) throw new Error(year + ' 放假格式变化 ' + name)
    const [sentence, month, start, endMonth, end, adjusted, count] = match
    const first = day(year, month, start)
    const last = day(year, endMonth ?? month, end ?? start)
    if (last - first !== (Number(count) - 1) * dayMs || +count < 1 || +count > 15) {
      throw new Error(year + ' 放假天数不符 ' + name)
    }
    for (let current = first; current <= last; current += dayMs) holidays.push(isoDay(current))
    rest = rest.slice(heading.length + sentence.length)
    if (adjusted) {
      const work = rest.match(/^(\d+月\d+日(?:、\d+月\d+日)*)上班。/)
      if (!work) throw new Error(year + ' 缺少调休上班日期 ' + name)
      for (const [, m, d] of work[1].matchAll(/(\d+)月(\d+)日/g)) {
        workingWeekends.push(isoDay(day(year, m, d)))
      }
      rest = rest.slice(work[0].length)
    }
  }
  if (!rest.startsWith('鼓励') && !rest.startsWith('节假日期间')) throw new Error('通知末尾异常')
  return { holidays: holidays.sort(), workingWeekends: workingWeekends.sort() }
}

function download(url) {
  return execFileSync('curl', ['-q', '-fsS', '--max-time', '25', url], { encoding: 'utf8' })
}

export function refresh(calendar, checkedAt, get = download) {
  validateCalendar(calendar)
  const current = Number(checkedAt.slice(0, 4))
  const notices = JSON.parse(get(policySearch)).searchVO.catMap.gongwen.listVO
  const years = { ...calendar.years }
  const changedYears = []
  const sources = new Map()
  for (const notice of notices) {
    const title = notice.title.replace(/<\/?em>|\s/g, '')
    const match = title.match(/^国务院办公厅关于(\d{4})年部分节假日安排的通知$/)
    if (!match || +match[1] < current || +match[1] > current + 1) continue
    const year = match[1]
    if (!officialNotice.test(notice.url) || sources.has(year)) throw new Error(year + ' 来源异常或重复')
    sources.set(year, notice.url)
  }
  if (!sources.size) throw new Error('政策库未检索到本年或次年通知')
  for (const year of [current, current + 1]) {
    const previous = years[year]
    const source = sources.get(String(year)) ?? previous?.source
    if (!source) {
      if (year === current) throw new Error('缺少当年国务院通知')
      continue
    }
    const dates = parseNotice(get(source), year)
    if (source !== previous?.source || dates.holidays.join() !== previous.holidays.join() ||
        dates.workingWeekends.join() !== previous.workingWeekends.join()) {
      years[year] = { source, checkedAt, ...dates }
      changedYears.push(year)
    }
  }
  const candidate = { ...calendar, years }
  validateCalendar(candidate)
  return { candidate, audit: { checkedAt, changedYears, nextYearPending: !years[current + 1] } }
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const calendar = JSON.parse(readFileSync('catalog/pricing/holidays-cn.json', 'utf8'))
  if (process.argv[2] === '--check') {
    validateCalendar(calendar)
  } else {
    const candidatePath = 'reports/holidays-cn.candidate.json'
    const auditPath = 'reports/holidays-cn.audit.json'
    mkdirSync('reports', { recursive: true })
    rmSync(candidatePath, { force: true })
    rmSync(auditPath, { force: true })
    const checkedAt = isoDay(Date.now() + 8 * 3600_000)
    try {
      const { candidate, audit } = refresh(calendar, checkedAt)
      writeFileSync(candidatePath, JSON.stringify(candidate, null, 2) + '\n')
      writeFileSync(auditPath, JSON.stringify(audit, null, 2) + '\n')
      console.log(audit)
    } catch (error) {
      writeFileSync(auditPath, JSON.stringify({ checkedAt, error: error.message }, null, 2) + '\n')
      throw error
    }
  }
}
