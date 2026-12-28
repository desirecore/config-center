import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { isDeepStrictEqual } from 'node:util'
import { createHash } from 'node:crypto'

const allowedHosts = new Set([
  'api-docs.deepseek.com', 'docs.typesafe.ai', 'help.aliyun.com', 'docs.bocha.cn',
  'maas.antdigital.com', 'developers.openai.com', 'platform.claude.com',
  'platform.kimi.com', 'docs.bigmodel.cn', 'platform.minimax.cn', 'mimo.mi.com',
  'docs.volcengine.com', 'docs.siliconflow.cn',
])

export function officialSource(url) {
  const u = new URL(url)
  if (u.protocol !== 'https:' || !allowedHosts.has(u.host) || u.username || u.password || u.hash ||
      [...u.searchParams].some(([key, value]) => key !== 'lang' || value !== 'zh')) {
    throw Error('非已登记原厂公开地址')
  }
  return u
}

async function download(url) {
  const response = await fetch(officialSource(url), {redirect: 'error', signal: AbortSignal.timeout(20000)})
  if (!response.ok) throw Error('HTTP ' + response.status)
  const body = await response.text()
  if (body.length > 12_000_000) throw Error('超出原厂页面大小限制')
  return body
}

function pageText(page) {
  return page.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]*>/g, ' ').replace(/&nbsp;|&#160;|\u200b/g, ' ').replace(/\s+/g, ' ').trim()
}

function deepseek(text, modelId) {
  const columns = text.match(/模型\s+(deepseek-[\w.-]+)\s+(?:\(1\)\s+)?(deepseek-[\w.-]+)/)
  const col = columns?.slice(1).indexOf(modelId)
  const rows = [...text.matchAll(/(空闲|高峰)时段\s+([\d.]+)元\s+([\d.]+)元/g)]
  if (col == null || col < 0 || rows.length !== 6 ||
      !/百万tokens输入\s*（缓存命中）.*?百万tokens输入\s*（缓存未命中）.*?百万tokens输出/.test(text) ||
      !text.includes('北京时间周一至周五（不含中国法定节假日）9:00 - 12:00、14:00 - 18:00')) {
    throw Error('计价行、列或峰闲规则变化')
  }
  const tiers = {idle:{}, peak:{}}
  for (const [i, row] of rows.entries()) {
    if (row[1] !== (i % 2 ? '高峰' : '空闲')) throw Error('档位顺序变化')
    const field = ['cacheHitPrice','inputPrice','outputPrice'][Math.floor(i / 2)]
    tiers[i % 2 ? 'peak' : 'idle'][field] = Number(row[col + 2])
  }
  return tiers
}

function xiaomi(model, text) {
  if (!text.includes('国内：元 / 百万 tokens')) throw Error('国内计价口径变化')
  const rows = text.split(model.modelId + ' ¥').slice(1)
  if (model.unit === 'hour') {
    const price = rows[0]?.match(/^(\d+(?:\.\d+)?)\s*\/小时/)
    if (!price) throw Error('缺少录音小时价格')
    return [{inputPrice:Number(price[1])}]
  }
  if (rows.length !== 2 || !text.includes('批量推理')) throw Error('未读取完整的实时和批量两档')
  return rows.map(row => {
    const quote = row.match(/^([\d.]+) ¥([\d.]+) ¥([\d.]+)(?:\s|$)/)
    if (!quote || !quote.slice(1).every(n => Number.isFinite(Number(n)))) throw Error('单价表格式变化')
    return {cacheHitPrice:Number(quote[1]),inputPrice:Number(quote[2]),outputPrice:Number(quote[3])}
  })
}

const arkMarkdown = 'https://docs.volcengine.com/docs/zh/ark/model-pricing.md'
const arkHtml = 'https://docs.volcengine.com/docs/ark/model-pricing?lang=zh'

function ark(model, text) {
  const title = model.modelId.replace(/-\d{6}$/, '').replace(/-(\d)-(\d)/, '-$1.$2')
  const table = text.replaceAll('\\-', '-').replace(/[|\s]+/g, ' ').toLowerCase()
  // HTML 正文导航可能先出现同名链接，按计量条件定位报价行。
  const prefix = model.rates.inputPrice != null ? '输入长度 [' : '480p、720p '
  const row = table.split(' ' + title + ' ').slice(1).find(text => text.startsWith(prefix))
  if (!row || !table.includes('元/m token')) throw Error('方舟型号或单位变化')
  if (model.rates.inputPrice != null) {
    const amounts = row.match(/^输入长度 \[0, 256\] ([\d.]+) - ([\d.]+) - ([\d.]+) /)
    if (!amounts) throw Error('方舟输入长度档位变化')
    return [{inputPrice:Number(amounts[1]), cacheHitPrice:Number(amounts[2]), outputPrice:Number(amounts[3])}]
  }
  const amounts = row.match(/^480p、720p ([\d.]+) ([\d.]+)(?: 1080p ([\d.]+) ([\d.]+) 4k ([\d.]+) ([\d.]+))? /)
  if (!amounts) throw Error('视频分辨率或输入条件变更')
  return amounts.slice(1).filter(Boolean).map(price => ({outputPrice:Number(price)}))
}

export function compare(model, body, baseline) {
  let current, proposed
  if (model.provider === 'antdigital') {
    const card = JSON.parse(body).data
    const entries = card.priceInfo.prices
    const price = entries[0].price.find(p => p.priceCode === 'INPUT')
    if (entries.length !== 1 || entries[0].priceCurrency !== model.currency || price.unitCode !== 'M_TOKENS' ||
        !JSON.stringify(card).includes(model.modelId) ||
        ![price.originalPrice,price.priceValue].every(n => /^\d+(\.\d+)?$/.test(n))) throw Error('模型卡身份、单位或价格缺失')
    if (!model.pricingSchedule) {
      return {status:'review', proposed:{regular:Number(price.originalPrice), current:Number(price.priceValue)},
        reason:'优惠无明确结束时间，保持待核'}
    }
    current = {regular:model.rates.inputPrice, current:model.pricingSchedule.tiers.idle.inputPrice}
    proposed = {regular: Number(price.originalPrice), current: Number(price.priceValue)}
  } else {
    const content = pageText(body)
    if (model.status === 'pending') {
      if (!content.toLowerCase().includes(model.modelId.toLowerCase())) throw Error('未找到待核型号')
      return {status:'review',reason:'待核计价记录，需人工确认免费期和正式定价'}
    }
    if (model.provider === 'typesafe' && model.pricingSchedule) {
      const quoted = content.match(/introductory rate for jev-1\.16\.0 is \$([\d.]+) per million input tokens\. The standard rate of \$([\d.]+) per million input tokens applies automatically starting January 1, 2027 at 00:00/i)
      if (!quoted || !content.includes('00:00 UTC')) throw Error('未确认首发优惠或恢复日期')
      const regular = model.rates.inputPrice
      const active = model.pricingSchedule.tiers.idle.inputPrice
      const proposed = {regular:Number(quoted[2]), current:Number(quoted[1])}
      return {status: regular === proposed.regular && active === proposed.current ? 'matched' : 'difference',
        current:{regular,current:active}, proposed}
    }
    if (model.source === arkMarkdown || model.provider === 'xiaomi') {
      const proposed = model.source === arkMarkdown ? ark(model, content) : xiaomi(model, content)
      const extras = model.source === arkMarkdown && model.rates.inputPrice ? [] : model.variants ?? []
      const current = [model.rates, ...extras.map(v => v.rates)]
      return {status:isDeepStrictEqual(current, proposed) ? 'matched' : 'difference', current, proposed}
    }
    if (model.provider === 'deepseek') {
      current = model.pricingSchedule.tiers
      proposed = deepseek(content, model.modelId)
    } else {
      // 通用网页只比较可见正文里的计价证据，标点和样式变化不能确认调价。
      let title = model.modelId
      const pricing = content
      if (model.provider === 'anthropic') title = title.replace('claude-opus-', 'Claude Opus ').replace('-', '.')

      const lower = pricing.toLowerCase()
      const index = model.source.includes('/docs/models/') ? lower.lastIndexOf(title.toLowerCase()) : lower.indexOf(title.toLowerCase())
      if (index < 0) throw Error('未找到精确型号，可能为动态页面')
      const excerpt = pricing.slice(Math.max(0,index - (model.source.includes('/docs/models/') ? 2500 : 120)), index + 4600)
      if (!/价格|计费|收费|折扣|免费|[¥￥$元]|price|pricing|tokens?/i.test(excerpt)) throw Error('无计价正文')
      const values = excerpt.match(/\d+(?:\.\d+)?/g)
      if (!values?.length || !/[¥￥$元]|USD|CNY|RMB|per million/i.test(excerpt)) throw Error('无可核对计价数字或币种')
      const evidence = createHash('sha256').update(JSON.stringify({
        source:model.source, title, amounts:values, billing:excerpt.match(/免费|优惠|恢复|缓存|美元|人民币|折扣|限时|[¥￥$元]|price|discount|batch|cache|tokens?|USD|CNY|RMB/gi),
      })).digest('hex')
      return {status: !baseline ? 'needs-baseline' : evidence === baseline ? 'unchanged-evidence' : 'review',
        evidence, numbers: values.slice(0, 40)}
    }
  }
  return {status: isDeepStrictEqual(current, proposed) ? 'matched' : 'difference', current, proposed}
}

export async function audit(models, baselines, get = download, now = new Date()) {
  const entries = []
  const urls = [...new Set(models.map(m => m.source))]
  async function worker() {
    while (urls.length) {
      const url = urls.shift()
      const group = models.filter(m => m.source === url)
      let body
      let fetched = url
      try {
        try {
          body = await get(url)
          if (url === arkMarkdown && !pageText(body).toLowerCase().includes('元/m token')) {
            throw Error('官方 Markdown 未返回计费表')
          }
        } catch (error) {
          if (url !== arkMarkdown) throw error
          fetched = arkHtml
          try {
            body = await get(fetched)
          } catch (alternative) {
            throw Error('方舟两种原文都不可读：' + [error, alternative].map(e => e.cause?.code ?? e.message).join(' / '))
          }
        }
      } catch (error) {
        for (const m of group) entries.push({modelId:m.modelId, provider:m.provider, source:url, status:'failed', reason:error.message})
        continue
      }
      for (const m of group) {
        const key = m.provider + '/' + m.modelId
        const row = {provider:m.provider, modelId:m.modelId, source:url, fetched}
        try {
          const until = m.pricingSchedule?.promotionEndsAt
          const comparison = compare(m, body, baselines[key])
          if (until && Date.parse(until) <= now.getTime() && m.provider === 'antdigital' && comparison.proposed?.regular != null) {
            comparison.current.current = comparison.current.regular
            comparison.status = isDeepStrictEqual(comparison.current, comparison.proposed) ? 'matched' : 'difference'
          }
          if (until && Date.parse(until) <= now.getTime()) row.expired = until
          if (until && Date.parse(until) > now.getTime() && Date.parse(until) - now.getTime() <= 7 * 86400000) row.expiring = until
          entries.push({...row, ...comparison})
        } catch (error) {
          entries.push({...row, status:'failed', reason:error.message})
        }
      }
    }
  }
  await Promise.all(Array.from({length:4}, worker))
  return entries.sort((a,b) => a.modelId.localeCompare(b.modelId))
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const read = path => JSON.parse(readFileSync(path, 'utf8'))
  const catalog = read('catalog/pricing/v1.json')
  const entries = await audit(catalog.models, read('catalog/pricing/evidence.json'))
  const review = entries.filter(x => x.expired || x.expiring || !['matched','unchanged-evidence'].includes(x.status))
  mkdirSync('reports', {recursive:true})
  const report = {reviewOnly:true, checkedAt:new Date().toISOString(), presetDataVersion:catalog.presetDataVersion, entries}
  writeFileSync('reports/prices.audit.json', JSON.stringify(report,null,2)+'\n')
  console.log(entries.length + ' 条原厂记录，' + review.length + ' 条待复核')
  for (const x of review) console.log(x.modelId, x.status, x.reason ?? x.expired ?? x.expiring ?? '')
  const lines = ['## 原厂报价复核', '', entries.length + ' 条，' + review.length + ' 条需复核。', '',
    '| 型号 | 状态 | 差异或异常 |', '| --- | --- | --- |']
  for (const r of review) {
    const summary = [r.expired ?? r.expiring, r.reason,
      r.proposed ? JSON.stringify({current:r.current, proposed:r.proposed}) : r.evidence].filter(Boolean).join(' ')
    lines.push('| ' + r.modelId + ' | ' + r.status + ' | ' + summary + ' |')
  }
  writeFileSync('reports/prices.audit.md',lines.join('\n') + '\n')
  if (review.some(e => e.status === 'failed' || e.status === 'difference' || e.status === 'needs-baseline' ||
    (e.status === 'review' && e.evidence))) process.exitCode = 1
}
