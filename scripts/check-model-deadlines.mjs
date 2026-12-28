import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const read = file => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))
const dayMs = 86400000

function day(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) throw new Error(`Invalid review date: ${date}`)
  return Date.parse(date) / dayMs
}

// Dates trigger a human review. They do not alter availability or active prices.
export function reviewDeadlines(catalog, reviews, routes, today) {
  const now = day(today)
  const rows = []
  const add = (kind, accessId, id, { date, source, action }) => {
    const url = new URL(source)
    if (url.protocol !== 'https:' || url.username || url.password) throw new Error('Expected a public HTTPS source')
    const defaults = Object.keys(routes).filter(key =>
      routes[key].providerId === accessId && routes[key].modelName === id)
    rows.push({ kind, accessId, id, date, days: day(date) - now, source, action, defaults })
  }
  for (const access of catalog.accesses) {
    for (const model of access.models) {
      const notice = model.metadata.retirementNotice
      if (notice !== undefined) add('停服', access.id, model.apiModelId, notice)
    }
  }
  for (const review of reviews) {
    const access = catalog.accesses.find(a => a.id === review.accessId)
    if (!['计价', '停售', '复核'].includes(review.kind) || !review.action?.trim() ||
        !Array.isArray(review.models) || !review.models.length) throw new Error('Incomplete supplier review')
    for (const id of review.models) {
      if (!access?.models.some(m => m.apiModelId === id)) throw new Error(`Stale supplier review: ${review.accessId}/${id}`)
      add(review.kind, review.accessId, id, review)
    }
  }
  return rows.sort((a, b) => a.days - b.days || a.id.localeCompare(b.id))
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  // 每日价格与退役复核任务附带联网证据。显式传日期的历史检查保持离线。
  if (!process.argv[2] && process.env.GITHUB_ACTIONS === 'true' &&
      ['schedule', 'workflow_dispatch'].includes(process.env.GITHUB_EVENT_NAME)) {
    for (const script of ['holidays', 'audit']) {
      try {
        execFileSync(process.execPath, ['scripts/pricing/' + script + '.mjs'], {
          stdio:'inherit', timeout:110000,
        })
      } catch {
        console.error(script + ' 核查异常，请检查来源与候选')
        process.exitCode = 1
      }
    }
    if (process.env.GITHUB_STEP_SUMMARY) {
      for (const report of ['reports/prices.audit.md','reports/holidays-cn.audit.json']) {
        if (existsSync(report)) appendFileSync(process.env.GITHUB_STEP_SUMMARY, readFileSync(report,'utf8') + '\n')
      }
      const candidate = 'reports/holidays-cn.candidate.json'
      if (existsSync(candidate) && read('reports/holidays-cn.audit.json').changedYears.length) {
        appendFileSync(process.env.GITHUB_STEP_SUMMARY, '\n## 候选日历\n\n    ' +
          readFileSync(candidate,'utf8').split('\n').join('\n    ') + '\n')
      }
    }
  }
  const today = process.argv[2] ?? new Date().toISOString().slice(0, 10)
  const rows = reviewDeadlines(read('catalog/v2/catalog.json'), read('docs/data-maintenance/supplier-reviews.json'),
    read('compute/service-map.json'), today)
  const upcoming = rows.filter(row => row.days <= 14)
  console.log(`${today} UTC，登记 ${rows.length} 项，已到期或未来 14 天需复核 ${upcoming.length} 项。`)
  for (const row of upcoming) {
    const label = row.days <= 0 ? '到期' : '预告'
    const defaults = row.defaults.length ? `，涉及默认用途 ${row.defaults.join('、')}` : ''
    console.log(`[${label}] ${row.date} ${row.kind} ${row.accessId}/${row.id}${defaults}`)
    console.log(row.action ?? '复核实际停服时间、替代接入、别名与历史配置。', row.source)
  }
  if (upcoming.some(row => row.days <= 0)) process.exitCode = 1
}
