# 原厂公开价格与变价复核

[价格 JSON](../catalog/pricing/v1.json) · [字段契约](../catalog/pricing/schema.json) · [放假安排](pricing-holidays.md)

## 从哪里取价

后台按审核通过的 main 提交 SHA 请求 `https://raw.githubusercontent.com/desirecore/config-center/<sha>/catalog/pricing/v1.json`。固定 SHA 读取并校验整份 JSON 后，再按 provider 与 modelId 精确匹配。schemaVersion 描述结构版本，presetDataVersion 对应核价时的预设批次。不同账户、地域、产品和计量单位要各自确认。这个文件独立于运行时白名单。客户端从 runtime 的 compute/providers 读取接入面 model.extra.pricingSchedule。

本批 53 条为原厂公开资料的核对范围，涵盖按量文本、决策、图像、视频与语音。型号使用原厂正式 API 标识，直连接入面缺失时也可登记已核实的公开价。国内地域使用北京或厂商明示的中国大陆报价，海外按注明接入面记录。价格不自动授权模型上线。历史计价、旧版本和套餐应逐项回溯原厂公告。

- currency 为 CNY 或 USD。unit 取 million-tokens、hour、image 或 second。rates 为常规单价。inputPrice、outputPrice、cacheHitPrice 依次为输入、输出和缓存命中。缺少字段表示未知。单独的零值要求有明确原厂依据。
- variants 保存不同模态、档位和条件报价，condition 供审阅。复杂用量先核查 notes、币种、计费维度和条件，再决定是否可用。多模态缓存写入、阶梯价格和按秒计费不能按普通文本套算。
- source 为官方价格入口，checkedAt 是本次资料核查日。promotionSource 指向额外公告。status=pending 需人工复核，未提供可结算报价。免费测试、优惠无截止、独立决策接口需复核合同等情况留待核。方舟决策的[官方计量说明](https://docs.volcengine.com/docs/ark/decision-model?lang=zh)明确输入各模态同价且输出免费，[原模型价目](https://docs.volcengine.com/docs/zh/ark/model-pricing.md)提供非音频输入参考。

## 什么时候切档

- [DeepSeek 价格表](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)给出北京时间周一至周五的两个高峰窗口。09:00 至 12:00、14:00 至 18:00，左闭右开。排除放假日，周末全天空闲，包括调休工作周末。日历有效区间 [validFrom, validUntil) 以外取 idle。基础价和旧 extra.pricingTiers 仍按原接入面保留。输入、输出和缓存命中按同一时刻取同一档位。
- 活动区间从 promotionStartsAt（可省略）至 promotionEndsAt，含开始，不含结束，使用带时区的 ISO 时间戳。活动内用 tiers，活动外立即按 regularTiers 恢复。[TypeSafe 原厂](https://docs.typesafe.ai/models) 的 1.16.0 于 2027-01-01 00:00 UTC 恢复每百万输入 0.042 美元。[蚂蚁数科公告](https://maas.antdigital.com/dt-maas-docs/updates/ling-ming-list-price-restoration)适用的三款决策型号于北京时间 2027-01-01 10:00 恢复标准价。决策预设保留候选状态和版本门控。
- 维护价格时先更新 catalog/v2/catalog.json 中的接入面常价和既有档位。活动只在公开目录录入优惠档及明确截止时间。调整[日历](pricing-holidays.md)后，递增 manifest 批次，运行 npm run pricing:compile，复核投影、来源记录及目录中的 rates、regularTiers。删除过期活动须同步清理对应接入面的时间表、投影字段和说明。已合入的时间边界可离线生效。

## 怎样审核变更

每天北京时间 09:17 或手动触发 [Review model deadlines](../.github/workflows/model-deadlines.yml)，使用只读权限。分别运行 node scripts/pricing/holidays.mjs 和 npm run pricing:audit。本地使用 Node 22 与 curl。检查 Actions 摘要中的价格报告和日历变化。安排变更时摘要附完整候选。可在本地复跑，检查 reports/prices.audit.json、reports/prices.audit.md 和日历文件。官网访问异常、单位变化或正文不完整时保留现行版本，流水线返回失败。价格差异和日历变化只能通过审阅后的 PR 进入 main。

| 联网结果 | 复核方式 |
| --- | --- |
| matched / difference | 小米境内实时、批量和按小时录音价格、火山方舟标准文本档与视频分辨率表、两款 DeepSeek 的双档六行、三张蚂蚁数科模型卡和 TypeSafe 活动页做结构化比价。查看 JSON 中的 current 和 proposed。火山方舟官方 Markdown 不可读时复核同站 HTML 表。截止前七天以及过期后提示复核。 |
| unchanged-evidence / review | 其他页面按型号附近的可见数字、计费词和币种摘要比较。摘要相同只说明所采片段一致，无法证明页面所有报价正确。变更需核对原文和条件，证据摘要在 catalog/pricing/evidence.json 逐条审阅更新。待核型号持续显示在报告中。 |
| failed / needs-baseline | 排查上游访问、改版、单位和型号。补足官方证据后手动审查新摘要。禁止把空页面或读价失败当作免费。 |

审核人按原厂价格、条件、日期和适用模型核对差异，修订公开目录、V2 接入和对应来源文档，执行 npm run validate 与 npm test。CI 全绿且审阅通过再合并，验证 main 和独立 runtime。联网脚本只写 reports/，无发布权限。异常时读者继续使用上次验证通过的快照。
