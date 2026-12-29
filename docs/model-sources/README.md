# 模型数据来源导航

[更新前核查清单](../../AGENTS.md) · [维护规则](MAINTENANCE.md) · [模板](TEMPLATE.md)

全量重检、字段候选与临时复核表的历史记录见 [2026-10-04 来源重检](../source-rechecks/2026-10-04/README.md)。原核验状态保留，采纳后逐字段回写。

本目录按供应商、官网证据、单模型、单接入面分层记录。索引不承载全部参数表；模型差异和核验状态在对应文件中维护。

```text
providers/<supplier>/
  README.md                 # 供应商导航
  SOURCES.md                # 官网证据与适用边界
  models/<model-id>.md       # 单模型参数及接入差异
  access/<category>--<id>.md # 单接入面平台配置
```

本次结构迁移：28 个供应商目录、360 个单模型文件、62 个单接入面文件。619 条记录及 317 partial / 301 pending / 1 historical 的状态原样保留；未重新核验或提高状态。

## 2026-10-28 新增批次

新增 7 个精确原厂型号及对应 API、订阅、OpenRouter 条目，数据批次 134。原厂、套餐和托管限额分别记录；新型号保持手动选择。MiniMax Preview 的历史证据保留，旧套餐预置改用正式版。上面的结构迁移统计是历史快照，不因本批新增刷新旧条目的日期或核验状态。

## 2026-11-01 语音识别批次

数据批次 135。百炼预置改用 `fun-asr-realtime`，`paraformer-v2` 移出接入面、规格保留；本地 Whisper 补独立规格与无需凭据声明；OpenAI 新增 `gpt-transcribe`，`whisper-1` 记录 2027-02-26 停服并暂留。协议声明是本仓适配选择，未做账号调用验收。

## 2026-11-16 新型号批次

数据批次 140 新增 13 个精确规格、11 条接入；当前共 309 条规格、365 条接入。新增型号保持手动选择，原厂、套餐与 OpenRouter 合同分别记录；Fable 5.2 与未适配媒体协议仅补规格。HY4 不误放旧混元端点，百度两条托管 ID 不继承国内原厂规格。核查范围、未加入的型号与协议边界见 [本轮记录](../source-rechecks/2026-11-16/README.md)。旧核验日期及历史迁移计数保留。

## 2026-11-18 OpenAI 6.2 批次

数据批次 141 新增 GPT-6.2 Sol、Astra 两条规格及 API、订阅、OpenRouter 八条接入。原厂与订阅窗口分别记录，Pro 仅为平台模式，新增条目保持手动选择；完整边界见[本轮核查](../source-rechecks/2026-11-18/README.md)。此前日期和历史计数保留。

## 2026-12-12 模型批次

预设批次 146 增加 10 个共享规格、13 条接入，移除 6 条停服的 OpenAI API 预置及 2 条已转发的 Google API 旧预置，并更新 Gemini 4 Carbon 和 Argon 的原厂费率。五款媒体型号仅登记规格。完整范围见[核查记录](../source-rechecks/2026-12-12/README.md)。

## 2026-12-26 模型批次

批次 149 新增 17 条共享规格、16 条接入，移出 17 条已停服、转发或平台撤下的预置。各渠道的限制、计费、兼容性与待验项见[本轮核查](../source-rechecks/2026-12-26/README.md)。

## 2026-12-26 批次 150

按原厂和套餐清理 33 条预设，增加 17 条接入、6 条精确规格，迁移默认语音合成并修复计价单位。详见[批次 150 核查记录](../source-rechecks/2026-12-26/v150.md)和[默认用途待核清单](../source-gaps/README.md#默认用途优先复核)。

## 2026-12-26 批次 151

复核 115 条接入和 177 条共享规格，按原始接入与型号列出 292 条核查结论。详见[本批汇总](../source-rechecks/2026-12-26/v151/README.md)、[接入清单](../source-rechecks/2026-12-26/v151/access.md)和[共享规格清单](../source-rechecks/2026-12-26/v151/specs.md)。

## 2026-12-26 批次 152

复核 55 条接入和 54 条规格，25 条补到部分字段，6 条撤下接入，6 条转为历史规格，另有 72 条仍缺参数证据。见[复核结论与升级影响](../source-rechecks/2026-12-26/v152/README.md)、[接入清单](../source-rechecks/2026-12-26/v152/access.md)和[共享规格清单](../source-rechecks/2026-12-26/v152/specs.md)。

## 2026-12-26 批次 153

百度保留三个国内按量型号和一个旧套餐控制台选型入口。九条固定套餐预设撤下，历史来源保留。见[升级影响和缺口变化](../source-rechecks/2026-12-26/v153.md)。

## 2026-12-26 批次 154

火山引擎保留 4 条按量和 4 条套餐预设。对上批 64 条缺口取得 10 条部分字段证据，16 条撤下接入，25 条规格转历史，13 条仍缺参数证据。见[汇总与升级影响](../source-rechecks/2026-12-26/v154/README.md)、[接入](../source-rechecks/2026-12-26/v154/access.md)和[共享规格](../source-rechecks/2026-12-26/v154/specs.md)。

## 2026-12-26 批次 155

7 条实际接入和 6 条共享规格逐项复核。补录 4 条文本对话用途，5 条撤下接入，2 条转历史，剩余 2 条待核。另撤下 10 条临近停服的原厂预设。见[汇总与升级影响](../source-rechecks/2026-12-26/v155/README.md)、[接入清单](../source-rechecks/2026-12-26/v155/access.md)和[共享规格清单](../source-rechecks/2026-12-26/v155/specs.md)。

## 2026-12-26 批次 156

移除摩尔线程旧套餐的唯一预设，以及本仓为 DesireCore Flash 提供的共享规格。原参数仅保留在来源页归档，见[移除范围与升级影响](../source-rechecks/2026-12-26/v156.md)。

## 2026-12-26 批次 157

复核 288 条实际接入和 266 条共享规格，调整智谱国际套餐和百炼默认 OCR。逐条结论见[本批复核](../source-rechecks/2026-12-26/v157/README.md)。

## 2026-12-26 批次 158

复核 124 条实际接入和 103 条共享规格，见[逐条结论与剩余字段](../source-rechecks/2026-12-26/v158/README.md)。

## 2026-12-26 批次 160

归档百炼北京按量、OpenAI API、Mistral API 与 OpenRouter 的 15 条接入，见[清退名单与官网证据](../source-rechecks/2026-12-26/v160.md)。

## 2026-12-26 批次 159

复核 74 条实际接入和 30 条共享规格，见[逐条结论与剩余字段](../source-rechecks/2026-12-26/v159/README.md)。

## 2026-12-27 批次 163

[方舟](providers/volcengine/access/providers--volcengine.md) 新增 Seedance 2.6、2.5 的标准和 Flash 日期型号。[百炼](providers/alibaba/access/providers--dashscope.md) 补充万相 2.7 文生视频。HappyWan、[Token Plan 视频](providers/alibaba/access/coding-plans--dashscope-token-plan.md) 和 [MiniMax H3](providers/minimax/access/model-specs--minimax.md) 分别记录域名与协议要求。保留现有全局服务映射和价格。

## 2026-12-27 批次 164

[MiniMax H3 Image 标准版](providers/minimax/models/minimax-h3-image.md) 新增文生图共享规格，沿用现有接入和默认服务映射。

## 2026-12-28 批次 165

[MiniMax H3 Image 标准版](providers/minimax/models/minimax-h3-image.md) 补充参考图编辑能力，保留现有接入、定价和默认映射。

## 2026-12-28 批次 166

复核百炼、OpenAI、小米、智谱与方舟的 16 条原厂按量计价说明，补录 HappyWan、MiniMax H3 视频与图片的原厂报价来源。模型基础单价、订阅和接入范围不变。美元换算调整见[计价策略](../data-sources/policies/pricing.md)。

## 2026-12-28 批次 167

新增[百炼](providers/alibaba/access/providers--bailian-decision.md)、[硅基流动](providers/siliconflow/access/providers--siliconflow.md)、[蚂蚁数科](providers/antdigital/README.md)、[火山方舟](providers/volcengine/access/providers--volcengine.md)、[博查](providers/bocha/README.md)共九个文本决策入口。批次 168 下发，最低客户端版本为 10.0.236。详见[客户端协议与版本](../plans/catalog-contract-migration/ADAPTER-DECISIONS.md#decision-v167)。

## 供应商导航

| 供应商 | 模型文件 | 接入面文件 |
| --- | ---: | ---: |
| [阿里云百炼 / Qwen / Wan / HappyHorse](providers/alibaba/README.md) | 76 | 8 |
| [蚂蚁数科 DTMaaS](providers/antdigital/README.md) | 4 | 2 |
| [Anthropic](providers/anthropic/README.md) | 15 | 3 |
| [百川](providers/baichuan/README.md) | 4 | 2 |
| [百度千帆](providers/baidu/README.md) | 17 | 3 |
| [博查 AI](providers/bocha/README.md) | 1 | 2 |
| [Cohere](providers/cohere/README.md) | 12 | 2 |
| [TypeSafe Jev](providers/typesafe/README.md) | 3 | 2 |
| [DeepSeek](providers/deepseek/README.md) | 9 | 2 |
| [DesireCore](providers/desirecore/README.md) | 1 | 1 |
| [GitHub Copilot](providers/github-copilot/README.md) | 0 | 1 |
| [Google Gemini](providers/google/README.md) | 38 | 2 |
| [无问芯穹](providers/infini/README.md) | 1 | 1 |
| [可灵](providers/kling/README.md) | 6 | 2 |
| [快手 StreamLake Coding](providers/kwai/README.md) | 1 | 1 |
| [MiniMax](providers/minimax/README.md) | 37 | 3 |
| [Mistral](providers/mistral/README.md) | 10 | 2 |
| [月之暗面 Kimi](providers/moonshot/README.md) | 20 | 3 |
| [摩尔线程](providers/moorethread/README.md) | 2 | 2 |
| [Ollama](providers/ollama/README.md) | 1 | 1 |
| [OpenAI](providers/openai/README.md) | 59 | 4 |
| [OpenRouter](providers/openrouter/README.md) | 45 | 1 |
| [Perplexity](providers/perplexity/README.md) | 3 | 2 |
| [硅基流动](providers/siliconflow/README.md) | 6 | 1 |
| [Stability AI](providers/stability/README.md) | 2 | 2 |
| [匿名模型历史兼容](providers/stealth/README.md) | 1 | 1 |
| [腾讯混元](providers/tencent/README.md) | 21 | 5 |
| [火山引擎](providers/volcengine/README.md) | 55 | 3 |
| [xAI](providers/xai/README.md) | 7 | 2 |
| [小米 MiMo](providers/xiaomi/README.md) | 15 | 2 |
| [讯飞星火](providers/xunfei/README.md) | 2 | 3 |
| [智谱](providers/zhipu/README.md) | 16 | 4 |

## 阅读示例

- [GPT-6.1 Sol](providers/openai/models/gpt-6.1-sol.md)：原厂与订阅接入分别列出。
- [OpenAI API 接入](providers/openai/access/providers--openai.md)：端点、协议、币种与关联模型。
- [OpenAI 官网证据](providers/openai/SOURCES.md)：可复用证据与边界。

来源校验入口：`npm run validate:sources`。任何模型遗漏、来源引用错误、参数详情或指纹陈旧都会失败。完整工作流程见维护规则和 AGENTS.md。
