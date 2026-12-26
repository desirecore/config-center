# Google Gemini：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### google-models

- 入口：[google-models](https://ai.google.dev/gemini-api/docs/models)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`google 官方入口；具体地域与接入面待该页面逐字段确认`。
### google-embedding

- 入口：[google-embedding](https://ai.google.dev/gemini-api/docs/embeddings)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Gemini Developer API 原生 Embedding 2；输入限额与输出向量维度`。
### google-tts

- 入口：[google-tts](https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash-tts)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Gemini Developer API 原生 TTS；输入和输出分别限额`。
### google-transcribe

- 入口：[google-transcribe](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-transcribe)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Gemini Developer API 原生转写，客户端协议适配另核`。

### gemini-3-8-flash-limits

- 入口：[gemini-3-8-flash-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-7-flash-limits

- 入口：[gemini-3-7-flash-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.7-flash)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-5-flash-lite-limits

- 入口：[gemini-3-5-flash-lite-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-5-flash-limits

- 入口：[gemini-3-5-flash-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-1-flash-lite-limits

- 入口：[gemini-3-1-flash-lite-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-1-pro-preview-limits

- 入口：[gemini-3-1-pro-preview-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-3-flash-preview-limits

- 入口：[gemini-3-flash-preview-limits](https://ai.google.dev/gemini-api/docs/models/gemini-3-flash-preview)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-2-5-pro-limits

- 入口：[gemini-2-5-pro-limits](https://ai.google.dev/gemini-api/docs/models/gemini-2.5-pro)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

### gemini-2-5-flash-limits

- 入口：[gemini-2-5-flash-limits](https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Gemini Developer API 精确模型页；input 与 output 限额独立。

## 已知边界与核验说明

Embedding 2 的最大输入 8192 和推荐维度 768/1536/3072 已再次核对。新 TTS 的输入 8192 与输出 16384 是分别的限制，不用 output<=input 判断错误。新音频协议只有共享规格，不能宣称客户端已适配。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-28 新型号核对

Argon 原厂共享 1048576 窗口，GenerateContent 单次流式 65536、非流式 REST 32768。共享规格记录单次流式上限 65536，当前原生接入采用两种请求均可接受的 32768；百万输出需要额外 continuation 或 Interactions 后台执行，本次没有声明这项适配。推理 low/medium/high、默认 medium；移除采样入参，只使用隐式缓存。Standard 优惠 2/10/0.1 USD/M 至 2026-11-30；2026-12-01 起 4/20/0.2。没有把 Managed Agents/Antigravity 的可用性当本仓订阅接入证据。

### google-argon

- 入口：[google-argon](https://ai.google.dev/gemini-api/docs/models/gemini-4-argon)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://ai.google.dev/gemini-api/docs/models/gemini-4-argon。
- 适用范围：Gemini Developer API 精确模型页；统一 1048576 窗口、模态、函数调用及单次流式输出上限。

### google-argon-thinking

- 入口：[google-argon-thinking](https://ai.google.dev/gemini-api/docs/thinking)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://ai.google.dev/gemini-api/docs/thinking。
- 适用范围：Gemini 4 low/medium/high、默认 medium；不将后台长输出视为原生单次响应。

### google-argon-pricing

- 入口：[google-argon-pricing](https://ai.google.dev/gemini-api/docs/pricing)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://ai.google.dev/gemini-api/docs/pricing。
- 适用范围：Google Standard USD 价格；当前优惠截至 2026-11-30，2026-12-01 起恢复原价，无免费层、只支持隐式缓存。

### google-argon-latest

- 入口：[google-argon-latest](https://ai.google.dev/gemini-api/docs/latest-model)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://ai.google.dev/gemini-api/docs/latest-model。
- 适用范围：Gemini 4 采样参数被忽略、显式缓存不支持；生成与 Interactions 后台执行区别。

### google-argon-generate-content

- 入口：[google-argon-generate-content](https://ai.google.dev/gemini-api/docs/generate-content/long-decode)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://ai.google.dev/gemini-api/docs/generate-content/long-decode。
- 适用范围：GenerateContent 官方单次响应：流式 65536、非流式 REST 32768；long decode 必须额外 SDK/continuation 流程。

## 2026-11-16 新型号核对

Carbon 与 Hydrogen 的上下文是统一 1048576（输入、思考与输出共享），不能作为独立最大输入。Carbon 单次流式65536、非流式REST32768；Hydrogen两种请求均65536。百万输出须额外 continuation，当前接入不声明支持。Carbon默认medium，Hydrogen默认high且另支持xhigh；原厂与OpenRouter默认值分别记录。两者移除采样入参，只支持隐式缓存。Carbon Standard 优惠2/10/0.10 USD/M至2026-11-30，12月1日起4/20/0.20，无免费层；Hydrogen Standard付费1.50/7.50/0.075，另有免费层。Gemini Omni依赖Interactions视频合同，Nano Banana 2.1为图像模型；二者仅登记规格，不凭生成文本接口放行媒体调用。Google官方旧入口实际重定向至aistudio.google.com，以下新来源直接读取该官方文档域。

### google-carbon

- 入口：[google-carbon](https://aistudio.google.com/docs/models/gemini-4-carbon.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/models/gemini-4-carbon.md。
- 适用范围：Gemini Developer API Carbon；精确ID、统一1048576窗口、65536同步输出、模态和工具。

### google-hydrogen

- 入口：[google-hydrogen](https://aistudio.google.com/docs/models/gemini-4-hydrogen.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/models/gemini-4-hydrogen.md。
- 适用范围：Gemini Developer API Hydrogen；精确ID、统一1048576窗口、65536同步输出、模态和工具。

### google-carbon-generate-content

- 入口：[google-carbon-generate-content](https://aistudio.google.com/docs/whats-new-gemini-4-carbon.md?generate-content=true)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/whats-new-gemini-4-carbon.md?generate-content=true。
- 适用范围：Carbon原生GenerateContent；默认medium、low/medium/high、移除采样入参及thought signatures。

### google-hydrogen-generate-content

- 入口：[google-hydrogen-generate-content](https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen.md?generate-content=true)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen.md?generate-content=true。
- 适用范围：Hydrogen原生GenerateContent；默认high、四档effort、65536同步请求及移除采样入参。

### google-gemini4-pricing

- 入口：[google-gemini4-pricing](https://aistudio.google.com/docs/pricing.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/pricing.md。
- 适用范围：Google Standard USD每百万token；Carbon限时价格、Hydrogen平价、隐式缓存及各服务层分别计价。

### google-gemini4-generate-content

- 入口：[google-gemini4-generate-content](https://aistudio.google.com/docs/long-decode.md?generate-content=true)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/long-decode.md?generate-content=true。
- 适用范围：原生GenerateContent；Carbon流式65536/非流式32768，Hydrogen均65536；long decode须续传。

### google-omni-flash

- 入口：[google-omni-flash](https://aistudio.google.com/docs/models/gemini-omni-flash.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/models/gemini-omni-flash.md。
- 适用范围：Gemini Omni 1.1/1.2 Flash；独立输入131072/输出65536、模态、版本切换日；Interactions适配另核。

### google-nano-banana21

- 入口：[google-nano-banana21](https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md。
- 适用范围：Gemini Nano Banana 2.1；独立输入131072/输出32768、模态、函数调用不支持及图像能力。

## 2026-12-12 增量核查

### google-neon-20261212

- 入口：[google-neon-20261212](https://aistudio.google.com/docs/models/gemini-4-neon.md?generate-content=true)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-4-neon.md?generate-content=true。
- 适用范围：Gemini API GenerateContent 正式型号、统一窗口、同步输出与模态。

### google-neon-guide-20261212

- 入口：[google-neon-guide-20261212](https://aistudio.google.com/docs/whats-new-gemini-4-neon.md?generate-content=true)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/whats-new-gemini-4-neon.md?generate-content=true。
- 适用范围：Gemini 4 Neon 的 GenerateContent 默认 high、档位、采样弃用与普通单次调用。

### google-long-decode-20261212

- 入口：[google-long-decode-20261212](https://aistudio.google.com/docs/long-decode.md?generate-content=true)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/long-decode.md?generate-content=true。
- 适用范围：原生 generateContent 单次窗口与 continuation token 多跳长输出边界。

### google-pricing-20261212

- 入口：[google-pricing-20261212](https://aistudio.google.com/docs/pricing.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/pricing.md。
- 适用范围：Google Gemini API 当前 Standard 付费美元价格、缓存与不同服务层级。

### google-changelog-20261212

- 入口：[google-changelog-20261212](https://aistudio.google.com/docs/changelog.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/changelog.md。
- 适用范围：Gemini API 上线日期、Omni 1.1 到 1.2 的转发与 2027-01-12 缓存变更公告。

### google-banana3-20261212

- 入口：[google-banana3-20261212](https://aistudio.google.com/docs/models/gemini-nano-banana-3.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-nano-banana-3.md。
- 适用范围：Nano Banana 3 独立输入输出限制、模态、图像生成与分层/透明图能力。

### google-transcribe-20261212

- 入口：[google-transcribe-20261212](https://aistudio.google.com/docs/models/gemini-transcribe-1.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-transcribe-1.md。
- 适用范围：音频文件转写模型、独立限制与原生文本输出。

### google-transcribe-live-20261212

- 入口：[google-transcribe-live-20261212](https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md。
- 适用范围：实时 PCM 音频转写的 WebSocket 入口和独立限制。

### google-live-20261212

- 入口：[google-live-20261212](https://aistudio.google.com/docs/models/gemini-4-live.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-4-live.md。
- 适用范围：Gemini Live API 实时双向会话，独立模型 ID、输入输出及推理模式。

### google-live-translate-20261212

- 入口：[google-live-translate-20261212](https://aistudio.google.com/docs/models/gemini-4-live-translate.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://aistudio.google.com/docs/models/gemini-4-live-translate.md。
- 适用范围：Gemini Live API 实时语音翻译模型、输入输出与计价独立于转写。

## 2026-12-26 增量核查

### google-flash-params-20261226

[官方文档](https://aistudio.google.com/docs/whats-new-gemini-3.6.md?generate-content=true)，2026-12-26 已读取正文，无跳转。GenerateContent 明确弃用 3.5 Flash、3.5 Flash-Lite、3.6、3.7 和 3.8 Flash 的采样参数，区分 3.6 和 3.5 Flash-Lite 的思考默认档。

### google-flash35-guide-20261226

[官方文档](https://aistudio.google.com/docs/whats-new-gemini-3.5.md?generate-content=true)，2026-12-26 已读取正文，无跳转。3.5 Flash 旧 ID 的四档思考级别和原生 medium 默认档。

### google-flash35-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-3.5-flash.md)，2026-12-26 已读取正文，无跳转。3.5 Flash 旧 ID 转发至 3.6 Flash，原始输入和输出分别受限。

### google-flash35-lite-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md)，2026-12-26 已读取正文，无跳转。3.5 Flash-Lite 仍为稳定版，独立输入输出限制、模态和当前 Standard 费率。

### google-flash37-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-3.7-flash.md)，2026-12-26 已读取正文，无跳转。3.7 Flash 旧 ID 转发至 3.8 Flash，minimal 不可用。

### google-flash38-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-3.8-flash.md)，2026-12-26 已读取正文，无跳转。3.8 Flash 独立输入输出限制、模态及 2026 年 12 月 31 日前的 Standard 费率。

### google-changelog-20261226

[官方文档](https://aistudio.google.com/docs/changelog.md)，2026-12-26 已读取正文，无跳转。12 月 15 日至 18 日的模型发布及 Argon 转发条件。10 月 8 日的两个 Flash 兼容转发和 2027 年 1 月 12 日起的缓存调整分别记录。

### google-deprecations-20261226

[官方文档](https://aistudio.google.com/docs/deprecations.md)，2026-12-26 已读取正文，无跳转。Google API 旧 ID 与后继型号的关系。Argon 已停止接受新项目，老项目转发到 Carbon。

### google-helium-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-helium.md)，2026-12-26 已读取正文，无跳转。稳定版 ID、统一窗口、单次输出、输入模态、函数调用、结构化输出和 Google Search。

### google-helium-guide-20261226

[官方文档](https://aistudio.google.com/docs/whats-new-gemini-helium.md?generate-content=true)，2026-12-26 已读取正文，无跳转。GenerateContent 单次流式及非流式上限、续传条件、思考档位、采样参数与思考签名。

### google-thinking-20261226

[官方文档](https://aistudio.google.com/docs/thinking.md?generate-content=true)，2026-12-26 已读取正文，无跳转。GenerateContent 的思考档位及默认值、关闭限制和旧版 thinkingBudget 兼容行为。

### google-long-decode-20261226

[官方文档](https://aistudio.google.com/docs/long-decode.md?generate-content=true)，2026-12-26 已读取正文，无跳转。对照 Helium 与 Carbon 的单次请求上限、长输出续传和统一窗口。

### google-pricing-20261226

[官方文档](https://aistudio.google.com/docs/pricing.md)，2026-12-26 已读取正文，无跳转。Google Gemini API 的 Standard 付费层输入、输出及缓存定价，区分其他服务层级和未来生效的费用。

### google-live-1-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-live-1.md)，2026-12-26 已读取正文，无跳转。实时音视频会话的独立输入输出限制、推理选项及支持的两种 API。

### google-live-duplex-1-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-live-duplex-1.md)，2026-12-26 已读取正文，无跳转。全双工连续音视频、自动压缩上下文、Live Interactions 连接限制及按时长计费。

### google-decision-2-20261226

[官方文档](https://aistudio.google.com/docs/models/gemini-decision-2.md)，2026-12-26 已读取正文，无跳转。Decisions API 的多模态输入、问题数量、零输出 token、结果类型和单价。

### google-lyria-4-20261226

[官方文档](https://aistudio.google.com/docs/models/lyria-4.md)，2026-12-26 已读取正文，无跳转。Lyria 4 的输入类型、独立输入输出上限、音频格式、编辑和按次计费。

## 批次 150 增量核查

2026-12-26 读取型号页、[GenerateContent 迁移指南](#google-flash-params-20261226)、[思考说明](#google-thinking-20261226)、[定价表](#google-pricing-20261226) 与[转发公告](#google-deprecations-20261226)。Gemini 3.6 Flash 和 3.8 Flash 采用各自的直连 Standard 现价，明确 2027-01-01 的变更。3.5 和 3.7 兼容 ID 的实际结算金额须另行核对。

### google-flash36-v150

[官方文档](https://aistudio.google.com/docs/models/gemini-3.6-flash.md)。Gemini 3.6 Flash 稳定版的精确标识、模态、输入输出限制、工具和标准费率。

[Google 停服表](#google-deprecations-20261226) 另列稳定版 Gemini 3.1 Flash-Lite 将于 2027-05-07 关闭。日期提示仅用于 Google 直连。对照 [Standard 计价](#google-pricing-20261226) 分别核查该型号的音频和其他输入，修正误用 Batch 输入价的缓存读费率。

### google-cache-writes-v150

[官方缓存公告](https://aistudio.google.com/docs/caching#gemini-4-caching-pricing-changes) 于 2026-12-26 读取。Gemini API 从 2027-01-12 起，Gemini 4 写入缓存的 token 按所属服务档基础输入价的 1.25 倍结算，读取维持 0.05 倍。默认启用，写入后默认至少保留 5 分钟的读折扣资格。可逐请求关闭新写入，已有前缀仍可查缓存。Batch 及 Gemini 3 和更早型号不适用。

本次对 Carbon、Hydrogen、Neon 登记未来变更，未提前改价。缓存表包含 Helium，但新规段未逐项枚举模型 ID，Helium 单独确认。具体路由、实际账单及客户端是否支持退出选项待验。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### g-gemini-3-1-flash-image-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.1-flash-image.md) · `fetched`。gemini-3.1-flash-image 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-gemini-3-1-flash-lite-image-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-image.md) · `fetched`。gemini-3.1-flash-lite-image 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-gemini-3-1-flash-lite-preview-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-preview.md) · `fetched`。gemini-3.1-flash-lite-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-deprecations-v151

[官方入口](https://aistudio.google.com/docs/deprecations.md) · `fetched`。Google Developer API 退役公告及 Flash-Lite 正式版、预览版的独立日期。

### g-change-v151

[官方入口](https://aistudio.google.com/docs/changelog.md) · `fetched`。Gemini 3.5 Transcribe Live 的发布、语音编辑和后续版本。新旧 ID 的服务限额分别核对。

### g-gemini-3-5-transcribe-live-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.5-transcribe-live.md) → [实际地址](https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md) · `fetched`。旧 URL 转到 Gemini Transcribe Live 1，只确认跳转，不将后继型号限额反写旧版。

### g-gemini-3-5-transcribe-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.5-transcribe.md) · `fetched`。gemini-3.5-transcribe 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-gemini-3-8-flash-lite-tts-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.8-flash-lite-tts.md) · `fetched`。gemini-3.8-flash-lite-tts 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-gemini-3-8-live-extended-thinking-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.8-live-extended-thinking.md) · `fetched`。gemini-3.8-live-extended-thinking 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-gemini-3-8-live-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.8-live.md) · `fetched`。gemini-3.8-live 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-embedding-v151

[官方入口](https://aistudio.google.com/docs/embeddings.md) · `fetched`。Gemini Developer API 的 embedContent 入口和模型示例，不能证明区域预测接口可在此运行。

### g-vertex-v151

[官方入口](https://docs.cloud.google.com/gemini/platform/models/embeddings/get-text-embeddings) · `fetched`。Google Cloud 区域模型预测接口及 text-embedding-005 的 2048 token 输入与最高 768 维。

### g-vertexlife-v151

[官方入口](https://docs.cloud.google.com/gemini/platform/models/model-versions) · `fetched`。Google Cloud 模型退役日历，与 Gemini Developer API 单独判断。

### g-31lite-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md) · `fetched`。gemini-3.1-flash-lite 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### g-31think-v151

[官方入口](https://aistudio.google.com/docs/thinking.md?generate-content=true) · `fetched`。Google GenerateContent 的显式思考参数、Flash-Lite 正式版与图像版档位。

### g-31pro-v151

[官方入口](https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md) · `fetched`。gemini-3.1-pro-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

## 2026-12-26 批次 157 来源复核

### g-price-v157

Google Gemini API Standard 价格表。长上下文、音频、缓存读和存储分项。未来价格另核。 [官方资料](https://aistudio.google.com/docs/pricing.md)

### g-lifecycle-v157

官方停服和重定向清单。区分自动转发旧请求名与彻底关闭端点。 [官方资料](https://aistudio.google.com/docs/deprecations.md)

### g-limit-gemini-3-flash-preview-v157

Google API gemini-3-flash-preview 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3-flash-preview.md)

### g-limit-gemini-3-1-flash-lite-v157

Google API gemini-3.1-flash-lite 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md)

### g-limit-gemini-3-1-pro-preview-v157

Google API gemini-3.1-pro-preview 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md)

### g-limit-gemini-3-5-flash-lite-v157

Google API gemini-3.5-flash-lite 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md)

### g-limit-gemini-3-5-flash-v157

Google API gemini-3.5-flash 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.5-flash.md)

### g-limit-gemini-3-7-flash-v157

Google API gemini-3.7-flash 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.7-flash.md)

### g-limit-gemini-3-8-flash-v157

Google API gemini-3.8-flash 型号页，区分输入 token 限制与输出 token 限制。 [官方资料](https://aistudio.google.com/docs/models/gemini-3.8-flash.md)

## 2026-12-26 批次 158 复核

### google-g-thinking-v158

Gemini 原生思考功能页列当前精确型号的档位和默认。 [官方资料](https://aistudio.google.com/docs/thinking.md)

### google-g-life-v158

旧型号当前生命周期以及仍接受请求的转发关系。 [官方资料](https://aistudio.google.com/docs/deprecations.md)

### google-g-schema-v158

原生 GenerateContent 的采样默认由具体 Models API 记录决定。 [官方资料](https://ai.google.dev/api/generate-content.md)

### google-g-embed-v158

Gemini Embedding 2 精确请求 ID、输入模态与向量维度。 [官方资料](https://aistudio.google.com/docs/embeddings.md)

## 2026-12-26 批次 160

### g-earliest-v160

[官方原文](https://aistudio.google.com/docs/deprecations.md) · `fetched`。Developer API 表中的 2027-05-07 为最早可能停服日期，确切停服日另行通知。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "google-models",
      "url": "https://ai.google.dev/gemini-api/docs/models",
      "kind": "official-doc",
      "scope": "本轮读取 google 官方 google-models 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "6e733f05dd42bc5645b98f0c7e882d39992043a01ef70409c4046b44525b0f62",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models"
    },
    {
      "id": "google-embedding",
      "url": "https://ai.google.dev/gemini-api/docs/embeddings",
      "kind": "official-doc",
      "scope": "本轮读取 google 官方 google-embedding 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "8c689e5b0d6efc4877bf8bee2c47d86a6aa95a4759f753f70909b72d7731575d",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/embeddings"
    },
    {
      "id": "google-tts",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash-tts",
      "kind": "official-doc",
      "scope": "本轮读取 google 官方 google-tts 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "85dd9fcd358abbfe7a60eddb2e555bd575e9e67f8619101cc221bdc8dbbb0e96",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash-tts"
    },
    {
      "id": "google-transcribe",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-transcribe",
      "kind": "official-doc",
      "scope": "本轮读取 google 官方 google-transcribe 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "5bc7197abb570de7d97328156ae6945e5ac2f4bc4f71b25241af356003779b63",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-transcribe"
    },
    {
      "id": "gemini-3-8-flash-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "501054658f82eef3a1b77fa07dba4f7e9a2707d2e05967edfd5c4f86d9cb8b94",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.8-flash"
    },
    {
      "id": "gemini-3-7-flash-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.7-flash",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "cbf8b675f6646f7ad9531ded395231116852649da894b9dedfdc443649de2c4c",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.7-flash"
    },
    {
      "id": "gemini-3-5-flash-lite-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f882612c75dc5c05dd3a81731a74619b43ada1f6e0299d78410ef997735e4cdb",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite"
    },
    {
      "id": "gemini-3-5-flash-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "9064efb36a594cac683f0bc8e485ef9ed2af6d4819dc4519b371b880e91e05fc",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash"
    },
    {
      "id": "gemini-3-1-flash-lite-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "b3eb09cfc8702dec2304a0040d80da4340afbf9832b5420f7b9fa0b6c6ef629b",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-flash-lite"
    },
    {
      "id": "gemini-3-1-pro-preview-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "a23d9b5e92d9bc2f600442b71e564758836c5f6581f447eed9d36e0a83b7e085",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3.1-pro-preview"
    },
    {
      "id": "gemini-3-flash-preview-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-3-flash-preview",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f2dfffd80a12490e9d5955adfd76243802237c118748f6f3aefa05109cab8732",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-3-flash-preview"
    },
    {
      "id": "gemini-2-5-pro-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-2.5-pro",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "0d16c0b445ced4f8999f6d1013ae2462b4f4415faf4928e3b94fc20e07bab418",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-2.5-pro"
    },
    {
      "id": "gemini-2-5-flash-limits",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；input 与 output 限额独立",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "e362b28bbf49e3baf48f6e8b97dd01c00456c0a23ca0f84badc5f5218eca8679",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash"
    },
    {
      "id": "google-argon",
      "url": "https://ai.google.dev/gemini-api/docs/models/gemini-4-argon",
      "kind": "official-doc",
      "scope": "Gemini Developer API 精确模型页；统一 1048576 窗口、模态、函数调用及单次流式输出上限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "fa68a69cfa8c6753d0ac67779eba79ef31ba4c40be91219b057bfe6215fdf5ff",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/models/gemini-4-argon"
    },
    {
      "id": "google-argon-thinking",
      "url": "https://ai.google.dev/gemini-api/docs/thinking",
      "kind": "official-doc",
      "scope": "Gemini 4 low/medium/high、默认 medium；不将后台长输出视为原生单次响应",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "ed211ddce11d78053fb7649091e3b69bb7fc107c1022df4399bef46a2435ab6d",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/thinking"
    },
    {
      "id": "google-argon-pricing",
      "url": "https://ai.google.dev/gemini-api/docs/pricing",
      "kind": "official-doc",
      "scope": "Google Standard USD 价格；当前优惠截至 2026-11-30，2026-12-01 起恢复原价，无免费层、只支持隐式缓存",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "a61da7c818bba203efde249a8888b624ca0f6aa54d2f9563cfecc4124e0df0e5",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/pricing"
    },
    {
      "id": "google-argon-latest",
      "url": "https://ai.google.dev/gemini-api/docs/latest-model",
      "kind": "official-doc",
      "scope": "Gemini 4 采样参数被忽略、显式缓存不支持；生成与 Interactions 后台执行区别",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "dd120181253c58ac2d355d099b9fa7360570fd56cdea66cb6d282d66773a91a5",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/latest-model"
    },
    {
      "id": "google-argon-generate-content",
      "url": "https://ai.google.dev/gemini-api/docs/generate-content/long-decode",
      "kind": "official-doc",
      "scope": "GenerateContent 官方单次响应：流式 65536、非流式 REST 32768；long decode 必须额外 SDK/continuation 流程",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "d2813754f98f93ee1ae6932afd8650c9cf67f1cea9d9b352a0affc1f996779a6",
      "resolvedUrl": "https://ai.google.dev/gemini-api/docs/generate-content/long-decode"
    },
    {
      "id": "google-carbon",
      "url": "https://aistudio.google.com/docs/models/gemini-4-carbon.md",
      "kind": "official-doc",
      "scope": "Gemini Developer API Carbon；精确ID、统一1048576窗口、65536同步输出、模态和工具",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "eaec9eeec2cc6762b304ef3e1e023c6fa3c719fbbab65667aae40ae0594d953b",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-4-carbon.md"
    },
    {
      "id": "google-hydrogen",
      "url": "https://aistudio.google.com/docs/models/gemini-4-hydrogen.md",
      "kind": "official-doc",
      "scope": "Gemini Developer API Hydrogen；精确ID、统一1048576窗口、65536同步输出、模态和工具",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "a6092c96e31551c57259ccf4d51cdf894276e9f95a444d6dc2a858cfa0b6240f",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-4-hydrogen.md"
    },
    {
      "id": "google-carbon-generate-content",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-4-carbon.md?generate-content=true",
      "kind": "official-doc",
      "scope": "Carbon原生GenerateContent；默认medium、low/medium/high、移除采样入参及thought signatures",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "c7a51ed39d1ffbf70a1194405286ab71fbc402548d4493a3bc15e0fde3540470",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-4-carbon.md?generate-content=true"
    },
    {
      "id": "google-hydrogen-generate-content",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen.md?generate-content=true",
      "kind": "official-doc",
      "scope": "Hydrogen原生GenerateContent；默认high、四档effort、65536同步请求及移除采样入参",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "137292bb6824662a754519b215433b65c626ec3114b53b1fe250340dcb0fa687",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen.md?generate-content=true"
    },
    {
      "id": "google-gemini4-pricing",
      "url": "https://aistudio.google.com/docs/pricing.md",
      "kind": "official-doc",
      "scope": "Google Standard USD每百万token；Carbon限时价格、Hydrogen平价、隐式缓存及各服务层分别计价",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "1ddcee6adba7130c4fe1a6c40315f1bcae6e402a7262619b45d819cfcb021d8f",
      "resolvedUrl": "https://aistudio.google.com/docs/pricing.md"
    },
    {
      "id": "google-gemini4-generate-content",
      "url": "https://aistudio.google.com/docs/long-decode.md?generate-content=true",
      "kind": "official-doc",
      "scope": "原生GenerateContent；Carbon流式65536/非流式32768，Hydrogen均65536；long decode须续传",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "a2dac3d06531099814d42231c83823db773ebc8877526c74bd6383ffc5fbe4a1",
      "resolvedUrl": "https://aistudio.google.com/docs/long-decode.md?generate-content=true"
    },
    {
      "id": "google-omni-flash",
      "url": "https://aistudio.google.com/docs/models/gemini-omni-flash.md",
      "kind": "official-doc",
      "scope": "Gemini Omni 1.1/1.2 Flash；独立输入131072/输出65536、模态、版本切换日；Interactions适配另核",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "1a7f0c22626b058bd0e401684fd25a00d367b4abe9eef2289662b12997155699",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-omni-flash.md"
    },
    {
      "id": "google-nano-banana21",
      "url": "https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md",
      "kind": "official-doc",
      "scope": "Gemini Nano Banana 2.1；独立输入131072/输出32768、模态、函数调用不支持及图像能力",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "19f5c3fb92311a1116e4011d59c22c1822634c44755aa2b83700d3666f392a2f",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-nano-banana-2.1.md"
    },
    {
      "id": "google-neon-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-4-neon.md?generate-content=true",
      "kind": "official-doc",
      "scope": "Gemini API GenerateContent 正式型号、统一窗口、同步输出与模态。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "e302597b2698b97f09a263d83fbcdfe2aff72b310be8dd18aa410d747f08d43c",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-4-neon.md?generate-content=true"
    },
    {
      "id": "google-neon-guide-20261212",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-4-neon.md?generate-content=true",
      "kind": "official-doc",
      "scope": "Gemini 4 Neon 的 GenerateContent 默认 high、档位、采样弃用与普通单次调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "01f5bc17a452bee00e108c918b3b3dd1f2deaeed16bb59074a8cc891701f1a24",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-4-neon.md?generate-content=true"
    },
    {
      "id": "google-long-decode-20261212",
      "url": "https://aistudio.google.com/docs/long-decode.md?generate-content=true",
      "kind": "official-doc",
      "scope": "原生 generateContent 单次窗口与 continuation token 多跳长输出边界。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "04e96893790dac282868b686d3e7d91db891b60d61a9ef51cb609fdeab5b9b28",
      "resolvedUrl": "https://aistudio.google.com/docs/long-decode.md?generate-content=true"
    },
    {
      "id": "google-pricing-20261212",
      "url": "https://aistudio.google.com/docs/pricing.md",
      "kind": "official-doc",
      "scope": "Google Gemini API 当前 Standard 付费美元价格、缓存与不同服务层级。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "67972ed3c51956a349d29d6b90467f875a23e776657930753cd12a8b93bf6602",
      "resolvedUrl": "https://aistudio.google.com/docs/pricing.md"
    },
    {
      "id": "google-changelog-20261212",
      "url": "https://aistudio.google.com/docs/changelog.md",
      "kind": "official-doc",
      "scope": "Gemini API 上线日期、Omni 1.1 到 1.2 的转发与 2027-01-12 缓存变更公告。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "1a60d2adf25df92d5588147ab064525b0c4002c995b6069facc895647ce51220",
      "resolvedUrl": "https://aistudio.google.com/docs/changelog.md"
    },
    {
      "id": "google-banana3-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-nano-banana-3.md",
      "kind": "official-doc",
      "scope": "Nano Banana 3 独立输入输出限制、模态、图像生成与分层/透明图能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "f047c5eed13aaeebdd3feae18397fe22075abe0080886900a1a3d844bfe4865f",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-nano-banana-3.md"
    },
    {
      "id": "google-transcribe-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-transcribe-1.md",
      "kind": "official-doc",
      "scope": "音频文件转写模型、独立限制与原生文本输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "a7d5476e3355934a890bf94d8a0fcffa66ca20ed65a3fe0f6f298a0031544d56",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-transcribe-1.md"
    },
    {
      "id": "google-transcribe-live-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md",
      "kind": "official-doc",
      "scope": "实时 PCM 音频转写的 WebSocket 入口和独立限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "5bbd862538d5c85aaf6a8483a92e5c58e202219f365ea519e172c9acb44467c4",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md"
    },
    {
      "id": "google-live-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-4-live.md",
      "kind": "official-doc",
      "scope": "Gemini Live API 实时双向会话，独立模型 ID、输入输出及推理模式。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "7bcc4e5169843df06add948d0ecf5f05d18e7053edfbf82c975260857f2fac4c",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-4-live.md"
    },
    {
      "id": "google-live-translate-20261212",
      "url": "https://aistudio.google.com/docs/models/gemini-4-live-translate.md",
      "kind": "official-doc",
      "scope": "Gemini Live API 实时语音翻译模型、输入输出与计价独立于转写。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "1c0097b80504eb96cbcf5f50026ce56448c0efa59fa9fb0f64a7c2498717cfd0",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-4-live-translate.md"
    },
    {
      "id": "google-flash-params-20261226",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-3.6.md?generate-content=true",
      "kind": "official-doc",
      "scope": "GenerateContent 明确弃用 3.5 Flash、3.5 Flash-Lite、3.6、3.7 和 3.8 Flash 的采样参数，区分 3.6 和 3.5 Flash-Lite 的思考默认档。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "10fd288f5bd9c1a25139128b3ce1fde6e67bddf28c456d76c4c9a7561294b445",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-3.6.md?generate-content=true"
    },
    {
      "id": "google-flash35-guide-20261226",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-3.5.md?generate-content=true",
      "kind": "official-doc",
      "scope": "3.5 Flash 旧 ID 的四档思考级别和原生 medium 默认档。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c05969d168ae57639d1e5e184261f7f49f775c871e558eaad2787801deaebdd7",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-3.5.md?generate-content=true"
    },
    {
      "id": "google-flash35-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-flash.md",
      "kind": "official-doc",
      "scope": "3.5 Flash 旧 ID 转发至 3.6 Flash，原始输入和输出分别受限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "91172dc64cc6387713ee360c3dc797aaed6ffa6af6d828317219c7c061156189",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.5-flash.md"
    },
    {
      "id": "google-flash35-lite-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md",
      "kind": "official-doc",
      "scope": "3.5 Flash-Lite 仍为稳定版，独立输入输出限制、模态和当前 Standard 费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "76f9f2276f152ba71d6de6ee514158c9eb45067e91e912c7b273ba17c38550b8",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md"
    },
    {
      "id": "google-flash37-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-3.7-flash.md",
      "kind": "official-doc",
      "scope": "3.7 Flash 旧 ID 转发至 3.8 Flash，minimal 不可用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5c05214932246a8d3a08613d17b34463c90ce4861b4b250ea3226a3748f107b1",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.7-flash.md"
    },
    {
      "id": "google-flash38-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-3.8-flash.md",
      "kind": "official-doc",
      "scope": "3.8 Flash 独立输入输出限制、模态及 2026 年 12 月 31 日前的 Standard 费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5253493950ce00fde05e32b9e231dcba5aae9c31386c9ebee345828370a5714a",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.8-flash.md"
    },
    {
      "id": "google-changelog-20261226",
      "url": "https://aistudio.google.com/docs/changelog.md",
      "kind": "official-doc",
      "scope": "12 月 15 日至 18 日的模型发布及 Argon 转发条件。10 月 8 日的两个 Flash 兼容转发和 2027 年 1 月 12 日起的缓存调整分别记录。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5c9741ca240d1b8fac160afef57e94edf4342760cbb11f14fd23e26d283d7d6c",
      "resolvedUrl": "https://aistudio.google.com/docs/changelog.md"
    },
    {
      "id": "google-deprecations-20261226",
      "url": "https://aistudio.google.com/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "Google API 旧 ID 与后继型号的关系。Argon 已停止接受新项目，老项目转发到 Carbon。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0732d1dec76fa5ab8d81f130d71249c8fe61ac6932c09becc1700a19944f1d17",
      "resolvedUrl": "https://aistudio.google.com/docs/deprecations.md"
    },
    {
      "id": "google-helium-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-helium.md",
      "kind": "official-doc",
      "scope": "稳定版 ID、统一窗口、单次输出、输入模态、函数调用、结构化输出和 Google Search。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c06109707b5ccd3b556a6a8fb660c8afd6259cb9e96c37b5df78c4cdc91393b1",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-helium.md"
    },
    {
      "id": "google-helium-guide-20261226",
      "url": "https://aistudio.google.com/docs/whats-new-gemini-helium.md?generate-content=true",
      "kind": "official-doc",
      "scope": "GenerateContent 单次流式及非流式上限、续传条件、思考档位、采样参数与思考签名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ceaf7b4db13f7622efeea685fe4b84b1044e1c2b50105ef136539d3789360254",
      "resolvedUrl": "https://aistudio.google.com/docs/whats-new-gemini-helium.md?generate-content=true"
    },
    {
      "id": "google-thinking-20261226",
      "url": "https://aistudio.google.com/docs/thinking.md?generate-content=true",
      "kind": "official-doc",
      "scope": "GenerateContent 的思考档位及默认值、关闭限制和旧版 thinkingBudget 兼容行为。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ede535d7351d9e834fabae015b22ed7f2e3cf562fc0b5242d6db256f5a3f835f",
      "resolvedUrl": "https://aistudio.google.com/docs/thinking.md?generate-content=true"
    },
    {
      "id": "google-long-decode-20261226",
      "url": "https://aistudio.google.com/docs/long-decode.md?generate-content=true",
      "kind": "official-doc",
      "scope": "对照 Helium 与 Carbon 的单次请求上限、长输出续传和统一窗口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "492605d432d9708e8986c9349bf2f61f711098fdc28921abdd2fffd2b20b0ee1",
      "resolvedUrl": "https://aistudio.google.com/docs/long-decode.md?generate-content=true"
    },
    {
      "id": "google-pricing-20261226",
      "url": "https://aistudio.google.com/docs/pricing.md",
      "kind": "official-doc",
      "scope": "Google Gemini API 的 Standard 付费层输入、输出及缓存定价，区分其他服务层级和未来生效的费用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7891643b0be922474a262954e1d09eea1a5877abe03d2c0a234c77f482255de3",
      "resolvedUrl": "https://aistudio.google.com/docs/pricing.md"
    },
    {
      "id": "google-live-1-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-live-1.md",
      "kind": "official-doc",
      "scope": "实时音视频会话的独立输入输出限制、推理选项及支持的两种 API。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b83e8ff28d262226b8be5d9fb9ffc21473c377b8e6390c9eeccde25ababd2cd9",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-live-1.md"
    },
    {
      "id": "google-live-duplex-1-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-live-duplex-1.md",
      "kind": "official-doc",
      "scope": "全双工连续音视频、自动压缩上下文、Live Interactions 连接限制及按时长计费。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd0c264cba4515d803a7bd6fd9b2d5176e85f6def5c6aac670bf75a54796c3c4",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-live-duplex-1.md"
    },
    {
      "id": "google-decision-2-20261226",
      "url": "https://aistudio.google.com/docs/models/gemini-decision-2.md",
      "kind": "official-doc",
      "scope": "Decisions API 的多模态输入、问题数量、零输出 token、结果类型和单价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7152e52c1ba042d7e4a48755dd051a31a2782460974dbfd337e69323ecefa1eb",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-decision-2.md"
    },
    {
      "id": "google-lyria-4-20261226",
      "url": "https://aistudio.google.com/docs/models/lyria-4.md",
      "kind": "official-doc",
      "scope": "Lyria 4 的输入类型、独立输入输出上限、音频格式、编辑和按次计费。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f1e4b7ef29ce18d7f05ad30d3f1587ba0ee0e52fa62cd1400209f5298feedaaa",
      "resolvedUrl": "https://aistudio.google.com/docs/models/lyria-4.md"
    },
    {
      "id": "google-flash36-v150",
      "url": "https://aistudio.google.com/docs/models/gemini-3.6-flash.md",
      "kind": "official-doc",
      "scope": "Gemini 3.6 Flash 稳定版的精确标识、模态、输入输出限制、工具和标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c23c0c5a3af6880b3ddec58b7de5692669c440b10e971827831151f264472f7b",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.6-flash.md"
    },
    {
      "id": "google-cache-writes-v150",
      "url": "https://aistudio.google.com/docs/caching.md",
      "kind": "official-doc",
      "scope": "Gemini API 的 Gemini 4 隐式缓存于 2027-01-12 变更。核对写入、读取、默认 TTL、逐请求退出规则及 Batch 例外。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8cbed79fa0a91b30ddc60b8d30f0be1661a29a6290326c5af6a56ccb51b0859a",
      "resolvedUrl": "https://aistudio.google.com/docs/caching.md"
    },
    {
      "id": "g-gemini-3-1-flash-image-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-flash-image.md",
      "kind": "official-doc",
      "scope": "gemini-3.1-flash-image 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-flash-image.md",
      "contentSha256": "67c4f0dcbe63a897f43abbbc50edb05653b00e55fa9baeac36ebbaa69a186a6b"
    },
    {
      "id": "g-gemini-3-1-flash-lite-image-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-image.md",
      "kind": "official-doc",
      "scope": "gemini-3.1-flash-lite-image 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-image.md",
      "contentSha256": "6882c8f412aaa153e5b45c511779f1c3b2c6a0bff0007f57c826c14687647c82"
    },
    {
      "id": "g-gemini-3-1-flash-lite-preview-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-preview.md",
      "kind": "official-doc",
      "scope": "gemini-3.1-flash-lite-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite-preview.md",
      "contentSha256": "e5d57111e4f7a8b01993f2f14709a4ad529238e0caaed5a2603e71f1cd88a078"
    },
    {
      "id": "g-deprecations-v151",
      "url": "https://aistudio.google.com/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "Google Developer API 退役公告及 Flash-Lite 正式版、预览版的独立日期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/deprecations.md",
      "contentSha256": "0732d1dec76fa5ab8d81f130d71249c8fe61ac6932c09becc1700a19944f1d17"
    },
    {
      "id": "g-change-v151",
      "url": "https://aistudio.google.com/docs/changelog.md",
      "kind": "official-doc",
      "scope": "Gemini 3.5 Transcribe Live 的发布、语音编辑和后续版本。新旧 ID 的服务限额分别核对。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/changelog.md",
      "contentSha256": "5c9741ca240d1b8fac160afef57e94edf4342760cbb11f14fd23e26d283d7d6c"
    },
    {
      "id": "g-gemini-3-5-transcribe-live-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-transcribe-live.md",
      "kind": "official-doc",
      "scope": "旧 URL 转到 Gemini Transcribe Live 1，只确认跳转，不将后继型号限额反写旧版。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-transcribe-live-1.md",
      "contentSha256": "142f63bbbe865b66ed5844de2a17c0154e01676b40d4f5111a9878c4a70f8ad9"
    },
    {
      "id": "g-gemini-3-5-transcribe-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-transcribe.md",
      "kind": "official-doc",
      "scope": "gemini-3.5-transcribe 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.5-transcribe.md",
      "contentSha256": "c9a2029be2741d6d0f24619e2721e29ae3516e4e584eeb907de238cf8e73777f"
    },
    {
      "id": "g-gemini-3-8-flash-lite-tts-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.8-flash-lite-tts.md",
      "kind": "official-doc",
      "scope": "gemini-3.8-flash-lite-tts 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.8-flash-lite-tts.md",
      "contentSha256": "852f48288d8e41468be5544e7cbf3dc7594e449925b94534a407e3a13cfc29ac"
    },
    {
      "id": "g-gemini-3-8-live-extended-thinking-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.8-live-extended-thinking.md",
      "kind": "official-doc",
      "scope": "gemini-3.8-live-extended-thinking 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.8-live-extended-thinking.md",
      "contentSha256": "5e9f28287672eb5f95f7fccfa30392d5cf32561567d4a2d3cee110a07dc6e02a"
    },
    {
      "id": "g-gemini-3-8-live-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.8-live.md",
      "kind": "official-doc",
      "scope": "gemini-3.8-live 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.8-live.md",
      "contentSha256": "aab207184e071a98d51e4358cc1f1a88619d3e2a4b4c848d2ffe2c67278f95f1"
    },
    {
      "id": "g-embedding-v151",
      "url": "https://aistudio.google.com/docs/embeddings.md",
      "kind": "official-doc",
      "scope": "Gemini Developer API 的 embedContent 入口和模型示例，不能证明区域预测接口可在此运行。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/embeddings.md",
      "contentSha256": "1d393831382860b846959c7205b348aee524162c7cf4634ed178093b11e89774"
    },
    {
      "id": "g-vertex-v151",
      "url": "https://docs.cloud.google.com/gemini/platform/models/embeddings/get-text-embeddings",
      "kind": "official-doc",
      "scope": "Google Cloud 区域模型预测接口及 text-embedding-005 的 2048 token 输入与最高 768 维。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cloud.google.com/gemini/platform/models/embeddings/get-text-embeddings",
      "contentSha256": "15548300b62b23146acce8546da32f8abdfe8b49550ff8ed591307e3b2834d8f"
    },
    {
      "id": "g-vertexlife-v151",
      "url": "https://docs.cloud.google.com/gemini/platform/models/model-versions",
      "kind": "official-doc",
      "scope": "Google Cloud 模型退役日历，与 Gemini Developer API 单独判断。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cloud.google.com/gemini/platform/models/model-versions",
      "contentSha256": "024b7658cbae4255f0cc0f9a23bbd81f294ef79c4cc4ffea7e4698656adaf873"
    },
    {
      "id": "g-31lite-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md",
      "kind": "official-doc",
      "scope": "gemini-3.1-flash-lite 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md",
      "contentSha256": "bd27d4b5c3ef6b0d8e38e3d160acaf2fc71b38e3dded79fb62845223637b3d20"
    },
    {
      "id": "g-31think-v151",
      "url": "https://aistudio.google.com/docs/thinking.md?generate-content=true",
      "kind": "official-doc",
      "scope": "Google GenerateContent 的显式思考参数、Flash-Lite 正式版与图像版档位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/thinking.md?generate-content=true",
      "contentSha256": "ede535d7351d9e834fabae015b22ed7f2e3cf562fc0b5242d6db256f5a3f835f"
    },
    {
      "id": "g-31pro-v151",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md",
      "kind": "official-doc",
      "scope": "gemini-3.1-pro-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md",
      "contentSha256": "2244930167bf4ecd243bd149427942fa43b8280604cdf35d278172720884e301"
    },
    {
      "id": "g-price-v157",
      "url": "https://aistudio.google.com/docs/pricing.md",
      "resolvedUrl": "https://aistudio.google.com/docs/pricing.md",
      "kind": "official-doc",
      "scope": "Google Gemini API Standard 价格表。长上下文、音频、缓存读和存储分项。未来价格另核。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7891643b0be922474a262954e1d09eea1a5877abe03d2c0a234c77f482255de3"
    },
    {
      "id": "g-lifecycle-v157",
      "url": "https://aistudio.google.com/docs/deprecations.md",
      "resolvedUrl": "https://aistudio.google.com/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "官方停服和重定向清单。区分自动转发旧请求名与彻底关闭端点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0732d1dec76fa5ab8d81f130d71249c8fe61ac6932c09becc1700a19944f1d17"
    },
    {
      "id": "g-limit-gemini-3-flash-preview-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3-flash-preview.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3-flash-preview.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3-flash-preview 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "fbbc2240845f1a90910a6c1825986319e4b8d6ed80b21a126bd4e37a36331e88"
    },
    {
      "id": "g-limit-gemini-3-1-flash-lite-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-flash-lite.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.1-flash-lite 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd27d4b5c3ef6b0d8e38e3d160acaf2fc71b38e3dded79fb62845223637b3d20"
    },
    {
      "id": "g-limit-gemini-3-1-pro-preview-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.1-pro-preview.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.1-pro-preview 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2244930167bf4ecd243bd149427942fa43b8280604cdf35d278172720884e301"
    },
    {
      "id": "g-limit-gemini-3-5-flash-lite-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.5-flash-lite.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.5-flash-lite 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "76f9f2276f152ba71d6de6ee514158c9eb45067e91e912c7b273ba17c38550b8"
    },
    {
      "id": "g-limit-gemini-3-5-flash-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.5-flash.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.5-flash.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.5-flash 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "91172dc64cc6387713ee360c3dc797aaed6ffa6af6d828317219c7c061156189"
    },
    {
      "id": "g-limit-gemini-3-7-flash-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.7-flash.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.7-flash.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.7-flash 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5c05214932246a8d3a08613d17b34463c90ce4861b4b250ea3226a3748f107b1"
    },
    {
      "id": "g-limit-gemini-3-8-flash-v157",
      "url": "https://aistudio.google.com/docs/models/gemini-3.8-flash.md",
      "resolvedUrl": "https://aistudio.google.com/docs/models/gemini-3.8-flash.md",
      "kind": "official-doc",
      "scope": "Google API gemini-3.8-flash 型号页，区分输入 token 限制与输出 token 限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5253493950ce00fde05e32b9e231dcba5aae9c31386c9ebee345828370a5714a"
    },
    {
      "id": "google-g-thinking-v158",
      "url": "https://aistudio.google.com/docs/thinking.md",
      "resolvedUrl": "https://aistudio.google.com/docs/thinking.md",
      "kind": "official-doc",
      "scope": "Gemini 原生思考功能页列当前精确型号的档位和默认。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "87ef0341b014dd7ab808cee3cad89daf6c34850ad08c8ff79e23b8ec132df745"
    },
    {
      "id": "google-g-life-v158",
      "url": "https://aistudio.google.com/docs/deprecations.md",
      "resolvedUrl": "https://aistudio.google.com/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "旧型号当前生命周期以及仍接受请求的转发关系。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0732d1dec76fa5ab8d81f130d71249c8fe61ac6932c09becc1700a19944f1d17"
    },
    {
      "id": "google-g-schema-v158",
      "url": "https://ai.google.dev/api/generate-content.md",
      "resolvedUrl": "https://ai.google.dev/api/generate-content.md",
      "kind": "official-doc",
      "scope": "原生 GenerateContent 的采样默认由具体 Models API 记录决定。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "05084ccd51ba3212bf3212652cfbc727305cfe021860b8ae52dd7bb42c06dafe"
    },
    {
      "id": "google-g-embed-v158",
      "url": "https://aistudio.google.com/docs/embeddings.md",
      "resolvedUrl": "https://aistudio.google.com/docs/embeddings.md",
      "kind": "official-doc",
      "scope": "Gemini Embedding 2 精确请求 ID、输入模态与向量维度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1d393831382860b846959c7205b348aee524162c7cf4634ed178093b11e89774"
    },
    {
      "id": "g-earliest-v160",
      "url": "https://aistudio.google.com/docs/deprecations.md",
      "resolvedUrl": "https://aistudio.google.com/docs/deprecations.md",
      "kind": "official-announcement",
      "retrieval": "fetched",
      "scope": "Developer API 表中的 2027-05-07 为最早可能停服日期，确切停服日另行通知。",
      "checkedAt": "2026-12-26",
      "contentSha256": "0732d1dec76fa5ab8d81f130d71249c8fe61ac6932c09becc1700a19944f1d17"
    }
  ]
}
```
<!-- source-metadata:end -->
