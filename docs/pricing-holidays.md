# 北京时间放假日历

[现行日历](../catalog/pricing/holidays-cn.json) 按国务院办公厅公布的全国放假调休安排展开。2026 年 12 月 28 日已读取[2026 年通知](https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm)和[2027 年通知](https://www.gov.cn/zhengce/zhengceku/202611/content_7085102.htm)正文。

| 年度 | 放假天数（含假期内的周末） | 周末调休上班天数 |
| --- | ---: | ---: |
| 2026 | 33 | 6 |
| 2027 | 29 | 5 |

`schemaVersion` 为 1，`timeZone` 为 `Asia/Shanghai`。`years` 按公历年保存通知链接 `source`、该版本核对日期 `checkedAt`、放假日 `holidays` 和调休上班周末 `workingWeekends`。日期均为北京时间的 `YYYY-MM-DD`。缺失年份表示尚待核实。

[DeepSeek 国内按量 API](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) 按周末、节假日全天空闲的口径使用放假日，周末调休上班日期仅供核对。模型计价规则和有效区间见[原厂价格目录](../catalog/pricing/v1.json)。

## 更新与复核

在仓库根目录运行 `node scripts/pricing/holidays.mjs`（依赖 Node.js 22 和 curl）。脚本从中国政府网政策文件库检索本年和次年的国务院办公厅通知，按标题、放假起止日期、天数和上班日期校验，保留过去年度。搜索未列出的已登记年份按原链接复核。

- `reports/holidays-cn.audit.json` 记录本次核对日期、变化年份 `changedYears` 和次年待公布状态 `nextYearPending`。无变化时保留现行数据的核对日期。
- `reports/holidays-cn.candidate.json` 保存完整候选。来源不可读、通知格式变化、日期冲突或缺少本年安排时，命令返回非零状态。保留现行日历并检查原文，按需要更新解析器和回归样例。
- 将候选与原文逐项核对，特别检查单日假期、跨月补班和节日合并。审核后将候选写入现行日历，同步价格目录的节假日、有效区间与数据版本，走 PR 发布。

离线执行 `node scripts/pricing/holidays.mjs --check` 检查文件，执行 `node --test __tests__/pricing-holidays.test.mjs` 验证解析、候选隔离与异常处理。
