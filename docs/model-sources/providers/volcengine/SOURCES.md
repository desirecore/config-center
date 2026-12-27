# 火山引擎：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### volcengine-models

- 入口：[volcengine-models](https://docs.volcengine.com/docs/ark/model-list?lang=zh)
- 类型：`official-doc`；当前读取状态：`shell`；地域/接入面：`volcengine 官方入口；具体地域与接入面待该页面逐字段确认`。
### volcengine-latest

- 入口：[volcengine-latest](https://docs.volcengine.com/docs/ark/latest-model?lang=zh)
- 类型：`official-doc`；当前读取状态：`shell`；地域/接入面：`volcengine 官方入口；具体地域与接入面待该页面逐字段确认`。
### volcengine-plan

- 入口：[volcengine-plan](https://docs.volcengine.com/docs/ark/coding-plan-personal-model-release?lang=zh)
- 类型：`official-doc`；当前读取状态：`shell`；地域/接入面：`volcengine 官方入口；具体地域与接入面待该页面逐字段确认`。
### volcengine-seed

- 入口：[volcengine-seed](https://docs.volcengine.com/docs/82379/2549861)
- 类型：`official-doc`；当前读取状态：`unreadable`；地域/接入面：`volcengine 官方入口；具体地域与接入面待该页面逐字段确认`。

### volcengine-coding-get-started

- 入口：[volcengine-coding-get-started](https://docs.volcengine.com/docs/ark/coding-plan-personal-get-started?lang=zh)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：方舟 Coding Plan 个人版快速开始（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-23）。

### volcengine-coding-overview

- 入口：[volcengine-coding-overview](https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：方舟 Coding Plan 个人版套餐概览（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-29）。

### volcengine-models-rendered

- 入口：[volcengine-models-rendered](https://docs.volcengine.com/docs/ark/model-list?lang=zh)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：方舟模型列表（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-28）；2026-10-05 只核对「工具调用能力」表。

## 已知边界与核验说明

官方页面本次返回 JavaScript 页面壳，不能把 HTTP 200 当参数证明。Seed 2.1 Pro/Turbo 当前配置的输入/输出数字与官网最新值需通过控制台或正文继续核实；本次不采用开发者社区文章补数。

2026-10-05 工具调用核对：以上 `volcengine-coding-get-started`、`volcengine-coding-overview`、`volcengine-models-rendered` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 增量核查

### volcengine-turbo-20261226

[官网原文](https://docs.volcengine.com/docs/ark/coze-seed-2-2-turbo?lang=zh)（`fetched`）。方舟 Coze 和 Seed 2.2 Turbo 详情正文列明两个完整日期 ID、模态、工具、窗口、最大输入、思考预算和 Chat API 的推理与采样控制。

### volcengine-news-20261226

[官网原文](https://docs.volcengine.com/docs/ark/latest-model?lang=zh)（`fetched`）。Seed Evolving 型号详情正文列出 2026-12-16 音频升级、最大输入输出、思考档位及加密原文回传建议。

### volcengine-price-20261226

[官网原文](https://docs.volcengine.com/docs/ark/model-pricing?lang=zh)（`fetched`）。方舟大语言模型在线推理（常规）表，0–1024K 区间，人民币每百万 token。区分音频、非音频、缓存命中及每小时的缓存存储，排除低优和批量费率。

### volcengine-list-20261226

[官网原文](https://docs.volcengine.com/docs/ark/model-list?lang=zh)（`shell`）。通用模型列表正文缺少动态参数表。本轮证据来自上述三个可读取型号与定价页。

## 2026-12-26 批次 150 复核

旧型号仅留作历史记录。下线公告使用日期长名，现行教程同时列出两个有效写法。客户端仍按适配器最多转发 10 张图片。

### ark-eos-20261226

[官方正文](https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh) · 2026-12-26 · `fetched`。第十批 EOS 清单，旧版 250828 下线后自动替换为 20260415。

### ark-seedream-20261226

[官方正文](https://docs.volcengine.com/docs/ark/image-generation-tutorial?lang=zh) · 2026-12-26 · `fetched`。图片生成教程中的 Seedream 4.0 主 ID、兼容 ID、图生图与多图融合。

### ark-image-20261226

[官方正文](https://docs.volcengine.com/docs/ark/image-generation-api?lang=zh) · 2026-12-26 · `fetched`。图片生成接口、尺寸和参考图限制。

### ark-image-price-20261226

[官方正文](https://docs.volcengine.com/docs/ark/model-pricing?lang=zh) · 2026-12-26 · `fetched`。北京方舟按成功输出图计费。Seedream 4.0 输入图免费，输出图每张 0.20 元。

## 2026-12-26 批次 150 的套餐和存量复核

本轮独立读取套餐概览、接入指南和下线表。早期页面壳记录保留。套餐概览、套餐下线和方舟同传三页的摘要取自解压后的官方 HTML。其余摘要取自网页读取器当次返回的正文行，去除行号、空行、行首尾空白和链接编号，保留链接文字后按 LF 拼接。摘要按 UTF-8 计算。

- 仅在 Coding Plan 个人版处理正式下线清单。官方表中 GLM-5.3、DeepSeek V4 Flash、Kimi K2.8 Preview 已不开放新用户，未作为新增预置。Embedding 的独立接口待验。GLM-5.3 Flash、DeepSeek V4 Pro 的现有共享规格允许自动路由，本批未在套餐中扩大自动路由。
- 新增套餐使用官网短 ID。按同平台已公布的 256K 等于 262144 的口径换算，另有三项主动收窄预算，详见单模型页。未声明音视频传输、工具调用、多轮思考回放或套餐抵扣已经实测。
- 按量接入的旧 Seed 与 DeepSeek 短名仍需独立核对。下线公告明确的是日期快照。方舟同传的产品接口另有 WebSocket 接入要求，未证实当前短名。

### ark-cp-list-20261226

[官方正文](https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh) · 2026-12-26 · `fetched`

个人版的在售型号、上下文、最大输出和输入模态。Auto 以控制台实际路由为准。

### ark-cp-gateway-20261226

[官方正文](https://docs.volcengine.com/docs/ark/coding-plan-personal-ai-deepseek-harness?lang=zh) · 2026-12-26 · `fetched`

个人版接入方式和专属 OpenAI 兼容地址 https://ark.cn-beijing.volces.com/api/coding/v3。普通 /api/v3 会产生套餐外费用。

### ark-cp-eos-20261226

[官方正文](https://docs.volcengine.com/docs/ark/coding-plan-personal-model-deprecation?lang=zh) · 2026-12-26 · `fetched`

个人版历史下线记录。按正式下线日移除 12 条预设，公告中的过渡期与停止新用户开放不等同于实际下线。

### ark-api-list-20261226

[官方正文](https://docs.volcengine.com/docs/ark/model-list?lang=zh&redirect=1) · 2026-12-26 · `fetched`

按量模型列表正文中两个 260628 快照的调用 ID、256K 最大输出和深度思考能力。另列 260915 新版 Pro，不能混用限制。

### ark-text-fees-20261226

[官方正文](https://docs.volcengine.com/docs/ark/model-pricing?lang=zh) · 2026-12-26 · `fetched`

大语言模型常规在线推理表，人民币每百万 token。Seed 2.1 Pro、Turbo 与 Seed 2.0 Pro、Lite、Mini 的非音频基准费率，排除批处理和低优先级价格。

### ark-names-eos-20261226

[官方正文](https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh) · 2026-12-26 · `fetched`

第六、八、九批的旧 Seed 1.6 与 1.8、DeepSeek-R1 和 V3.2 日期快照。不能据此推定短名或其他端点也已下线。

### ark-sim-api-20261226

[官方正文](https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh) · 2026-12-26 · `fetched`

方舟实时同传要求 WebSocket 和会话事件。实际模型标识以申请开通结果为准。网页读取器仅显示页头，直接获取官方 HTML 后成功提取正文。

## 2026-12-26 批次 151 的逐项复核

本节链接在 2026-12-26 读取，成功项记录官方 HTML、Markdown 或文本的原始响应正文摘要。早期页面壳和失败记录保留。 未执行付费调用。

### ark-table-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/model-list.md) · `fetched`。方舟按量模型列表正文。核对 260628 的 Seed 2.1 Pro 与 Turbo，Seedance 2.0 三个日期 ID 和有效输出规格。

### ark-chat-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/chat-api.md) · `fetched`。Chat Completions 参数说明。方舟文档明确 256K 对应 262144、128K 对应 131072。按量快照与套餐分别核对。

### ark-cp-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md) · `fetched`。方舟 Coding Plan 个人版专属短名、公开窗口与输出限制。说明原厂限制和实际路由差异。

### ark-eosmd-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md) · `fetched`。第六至第十批下线记录。按量公告指定日期版本，旧向量模型仅停止新建接入点。

### ark-embedding-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/vectorization.md) · `fetched`。向量化接口文档当前描述多模态 Embedding Vision，不据此覆盖旧纯文本型号。

### ark-video-api-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/create-video-generation-task-api.md) · `fetched`。方舟创建视频生成任务的 URL、任务流程、参考图张数及视频输出规则。

### ark-vidref-v151

[官方入口](https://docs.volcengine.com/docs/zh/ark/seedance-2-0.md) · `fetched`。Seedance 2.0 系列对照表，按标准版、Fast、Mini 分别核对。

### ark-trans-v151

[官方入口](https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md) · `fetched`。机器翻译专用接口，签名调用 TranslateText，不属于方舟对话协议。

### ark-clone-v151

[官方入口](https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md) · `fetched`。豆包语音复刻 V3，音色训练使用独立服务和请求路径。

### ark-speech-v151

[官方入口](https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md) · `fetched`。端到端实时语音使用独立的 WebSocket 双向会话。

### volc-sim-v151

[官方入口](https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh) · `fetched`。方舟同声传译的 WebSocket 及会话参数，未列出本仓短名。

## 2026-12-26 批次 152 的版本与协议复核

原厂公开 API 需要鉴权。另查官方文档原文、历史发布与下线记录，以及火山组织仓库中的固定提交。文档摘要取自解压后的 Markdown 原文，代码摘要取自 GitHub 返回的文件内容。失败请求不作为字段证明。官方示例中的名称、控制台展示名和服务端接受的 ID 分别核对。未进行付费调用。

客户端复核使用 DesireCore v10.0.225（`cd5b5d7e5c8a`）。`packages/agent-service/src/compute/resolver.ts` 的 490–496 行按用户覆盖、预设 apiModelId、modelName 顺序选用实际调用标识。四条 volc 专用短名没有单独的请求改写或协议实现。V1 的 deprecated 禁止选择，不保证阻断显式请求。V2 对未适配入口另设协议门控，不使用虚构的版本门槛。

### ark-api-models-v152

[官方来源](https://ark.cn-beijing.volces.com/api/v3/models) · 2026-12-26 · `unreadable`。北京按量 OpenAI 兼容模型目录，未提供凭据时返回 401。不能据此确认或否定某个模型的可用性。

### ark-api-plan-v152

[官方来源](https://ark.cn-beijing.volces.com/api/coding/v3/models) · 2026-12-26 · `unreadable`。北京套餐兼容模型目录，未提供凭据时返回 401。未使用用户密钥。

### ark-plan-list-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/list-ark-coding-plan-model-api.md) · 2026-12-26 · `fetched`。控制面 ListArkCodingPlanModel 需 Access Key，返回可传给推理接口的 ModelID。

### ark-versions-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/get-foundation-model-version-api.md) · 2026-12-26 · `fetched`。控制面 GetFoundationModelVersion 按模型和版本分别读取配置，不能从统一展示名推断账号版本。

### ark-registry-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-list.md) · 2026-12-26 · `fetched`。北京方舟按量目录。固定 260428 的 Seed 2.0 Lite、Mini 为长期支持版本。256K 窗口、224K 输入、128K 输出分别记录。

### ark-chat-params-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/chat-api.md) · 2026-12-26 · `fetched`。方舟 Chat API 使用 Model ID 或推理接入点。文档有 256K 对应 262144、128K 对应 131072 的整数示例，按量模型采用二进制 K。

### ark-fees-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-pricing.md) · 2026-12-26 · `fetched`。北京方舟常规在线推理。Seed 2.0 Lite、Mini 按输入长度区分音频与非音频计价。知识库的 Embedding 价格不能证明旧按量 Embeddings 接口的单价。

### ark-eos-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md) · 2026-12-26 · `fetched`。按量日期版本的 EOS、自动替换和停购边界。260215 Lite 与 Mini 于北京时间 2026-10-22 14:00 下线并转入 260428，Pro 的 260215 版本计划于 2027-01-22 14:00 下线。

### ark-migration-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-deprecation-migration-guide.md) · 2026-12-26 · `fetched`。官方迁移说明以 doubao-seed-1.8 作为历史系列名称，实际迁移需区分版本和参数。

### ark-launch24-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2024.md) · 2026-12-26 · `fetched`。旧文本向量版本。240515 给出 4K 上下文，240715 列出向量维度。不能把维度和上下文混为一项。

### ark-launch25-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2025.md) · 2026-12-26 · `fetched`。核对旧 Seed、Seed Code Preview、DeepSeek 及文本 Embedding Large 的历史发布日期标识和模型类别。

### ark-launch26-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-release-announcement.md) · 2026-12-26 · `fetched`。核查 Seed 2.0 的全模态 260428 与旧 260215，区分 Code Preview 日期版本。

### ark-history25-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/product-update-announcement-2025.md) · 2026-12-26 · `fetched`。旧 Seed 1.6 及 Flash 在产品动态中的商品名称及分段计费记录，不证明当前短名仍可调用。

### ark-think-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/deep-thinking.md) · 2026-12-26 · `fetched`。历史 Seed 1.8 的工具轮思考说明，独立于当前激活的推理接入点。

### ark-cp-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md) · 2026-12-26 · `fetched`。Coding Plan 个人版的短 ID、窗口和最大输出。Auto 由控制台实际路由决定。

### ark-cp-pi-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md) · 2026-12-26 · `fetched`。同一北京套餐和 OpenAI Chat Completions 协议下的 Pi 手工配置。整数仅用于选择本地预算，不能单独证明服务端上限。

### ark-cp-oc-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-opencode.md) · 2026-12-26 · `fetched`。同名套餐的 OpenCode 示例，部分输出仅配置 65536。与 Pi 的差异说明工具预算和服务端最大输出需要分列。

### ark-cp-eos-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md) · 2026-12-26 · `fetched`。方舟个人套餐下线历史中的 DeepSeek V3.2 与两款 Seed Code 精确短名，不外推到按量接口。

### ark-cp-news-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-feature-release.md) · 2026-12-26 · `fetched`。套餐短名首次支持与调整记录，包含低成本档和 DeepSeek 1214。

### ark-voice-v152

[官方来源](https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md) · 2026-12-26 · `fetched`。豆包端到端语音通过独立 OpenSpeech WebSocket 会话传入音频和事件。

### ark-clone-v152

[官方来源](https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md) · 2026-12-26 · `fetched`。声音复刻 V3 使用 OpenSpeech 专用 POST、音色槽位和语音凭据。

### ark-ast-v152

[官方来源](https://docs.volcengine.com/docs/zh/doubao-voice/simultaneous-interpretation.md) · 2026-12-26 · `fetched`。豆包语音同传使用独立的 /api/v4/ast/v2/translate WebSocket，指定服务资源 ID 与协议事件。

### ark-clasi-v152

[官方来源](https://docs.volcengine.com/docs/zh/ark/simultaneous-interpretation-api.md) · 2026-12-26 · `fetched`。方舟 CLASI 使用实时 WebSocket 和模型占位参数，不等同于普通对话。

### ark-trans-v152

[官方来源](https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md) · 2026-12-26 · `fetched`。机器翻译服务使用独立域名、签名鉴权与 TranslateText 动作。

### ark-sdk-app-v152

[官方来源](https://github.com/volcengine/MineContext/blob/171c7a9ea8091e326ddcf0f10718aa1b58c83c65/frontend/src/renderer/src/pages/settings/constants.tsx) · 2026-12-26 · `fetched`。MineContext 的设置代码分别给出 1.6 Flash 显示短名和请求日期版本。仅用于历史名称溯源。

### ark-sdk-seed-v152

[官方来源](https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/basic-app/README.zh.md) · 2026-12-26 · `fetched`。VeADK 基础应用说明使用 1.6 的简写。它不证明当前账号能直接请求短 ID。

### ark-sdk-vision-v152

[官方来源](https://github.com/volcengine/ve-tos-golang-sdk/blob/2b5edf3e6804d9f4a8491298cadc21fa4890f4b9/tos/tests/data_process_test.go) · 2026-12-26 · `fetched`。对象存储 SDK 测试中使用 1.6 Vision 短名。对象存储产品不能替方舟按量 ID 或限额作证。

### ark-sdk-picker-v152

[官方来源](https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/frontend/src/components-preview/examples/SelectPreview.tsx) · 2026-12-26 · `fetched`。VeADK 界面预览中提供 Seed 1.6 Thinking 等名称。界面选项没有推理请求效力。

### ark-sdk-cli-v152

[官方来源](https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-plans/references/arkcli-plans-model-list.md) · 2026-12-26 · `fetched`。Ark CLI 的个人套餐清单结构区分实际可发送的 direct_models 和 Auto 候选，不能根据显示名构造版本。

### ark-sdk-discovery-v152

[官方来源](https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-search.md) · 2026-12-26 · `fetched`。Ark CLI 搜索指南区分展示名、模型名和版本。应使用真实返回结果生成请求，不从展示名拼接。

### ark-sdk-agentkit-v152

[官方来源](https://github.com/volcengine/agentkit-sdk-python/blob/4a738cececd817b7cc8f1913b740a68cc54c0471/agentkit/toolkit/cli/sandbox/model_config.py) · 2026-12-26 · `fetched`。AgentKit 沙箱区分不同入口和模型配置，单个沙箱的长度设置不等于平台通用最大值。

### ark-sdk-kb-v152

[官方来源](https://github.com/volcengine/volc-sdk-python/blob/1195e4729d146cf4a19acc7900461cdf61fa77a9/volcengine/viking_knowledgebase/common.py) · 2026-12-26 · `fetched`。火山知识库 Python SDK 的向量模型常量，可核对产品拼写，不是按量推理 API 的独立合同。

### ark-sdk-node-v152

[官方来源](https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/arkruntime/example/embeddings.ts) · 2026-12-26 · `fetched`。Ark Runtime Node.js SDK 的文本向量示例直接将 doubao-embedding-large 作为请求模型传给 createEmbeddings。示例不证明现行账号已开通。

### ark-sdk-embed-v152

[官方来源](https://github.com/volcengine/ark-runtime-python/blob/be4a94944777472c3be9346281c17f7213a46b41/examples/volc/embeddings.py) · 2026-12-26 · `fetched`。Ark Runtime Python SDK 的向量示例默认使用 doubao-embedding-large-text-250515，允许配置接入点。

### ark-sdk-r1-v152

[官方来源](https://github.com/volcengine/ai-app-lab/blob/047ea9a8a0ae7244974436a11971ede2db0890ec/demohouse/deep_search/config.py) · 2026-12-26 · `fetched`。官方应用示例请求 deepseek-r1-250120。该日期版本不等同于未标版本的请求 ID。

### ark-sdk-v32-v152

[官方来源](https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/08_model_config/main.py) · 2026-12-26 · `fetched`。VeADK 代码例子展示 Seed 1.6 与 DeepSeek V3.2 的具体日期版本。

### ark-sdk-old-v152

[官方来源](https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/docs/content/docs/framework/agent/model.mdx) · 2026-12-26 · `fetched`。VeADK 的模型配置示例给出 1.8 及 DeepSeek R1 的日期调用 ID。

### ark-sdk-dialogue-v152

[官方来源](https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/veadk/configs/model_configs.py) · 2026-12-26 · `fetched`。VeADK 配置区分实时对话的 WebSocket 地址和文本向量的日期 ID。

### ark-sdk-mini-v152

[官方来源](https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-scenario-table.md) · 2026-12-26 · `fetched`。Ark CLI 场景表列出 2.0 Lite、Mini 的日期版本。只是查找参考，最终以官方模型表和 EOS 公告核对。

### ark-sdk-openviking-v152

[官方来源](https://github.com/volcengine/OpenViking/blob/69fc7fe414cca1a2ff204a01df1ea93939b020a6/openviking_cli/setup_wizard.py) · 2026-12-26 · `fetched`。OpenViking 设置向导区分个人套餐 2.1 Lite 短名与按量日期 ID。

### ark-sdk-one-v152

[官方来源](https://github.com/volcengine/onesdk/blob/657fceccab227bd860c984cdf37aeae3e68c5b4a/examples/onesdk_realtime/translation/main.c) · 2026-12-26 · `fetched`。OneSDK 的实时翻译示例使用网关实时路径及独立同传型号，不是方舟 Chat Completions。

### ark-sdk-mt-v152

[官方来源](https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/translate20250301/src/api.ts) · 2026-12-26 · `fetched`。火山 Node.js 翻译 SDK 使用 TranslateText 命令，版本与旧签名文档分开，均非模型对话请求。

## 2026-12-26 批次 154 精简复核

本次重读北京按量模型表、个人套餐模型表、Pi 接入示例、下线与套餐发布公告及专用协议文档。仅将当前表中选定的型号保留为预设，退场记录包括已下线、进入下线周期、未适配和本仓主动精简四类。

### ark-cp-release-v154

[官方公告](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-release.md) · 2026-12-26 · `fetched`。2026 年 12 月 23 日的套餐发布记录明确列出 doubao-seed-2.2-turbo 的工具调用能力，仅限套餐短名。

### ark-eos-v154

[官方公告](https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md) · 2026-12-26 · `fetched`。北京按量第六至第十批下线表。逐项核对原型号列、日期例外和替换列，向量模型只停止新购，不要求强制迁移。

### ark-cp-eos-v154

[官方公告](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md) · 2026-12-26 · `fetched`。个人套餐下线记录。12 月 22 日和 23 日批次包含 glm-5.3、kimi-k2.8-preview、deepseek-v4-flash，清退不影响其他渠道。

## 2026-12-26 批次 158 来源补录

### ark-think-v158

[官方正文](https://docs.volcengine.com/docs/zh/ark/deep-thinking.md) · 2026-12-26 · `fetched`。原厂按量 Seed Evolving 默认 high，minimal 关闭，medium 映射 high，xhigh 映射 max。

### ark-plan-limits-v158

[官方正文](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md) · 2026-12-26 · `fetched`。精确列出个人 Coding Plan 的 GLM-5.4 与 DeepSeek V4.1 Flash 1214，官方值分别为 1024K/128K 与 1024K/384K。

### ark-pi-budget-v158

[官方正文](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md) · 2026-12-26 · `fetched`。同 Coding Plan OpenAI 兼容接入的 Pi 手工客户端样例，区分示例预算与服务端硬上限。

## 2026-12-26 批次 159 来源复核

### ark-catalog-id-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-list.md) · 2026-12-26 · `fetched`。北京按量模型表，区别 Seed 260428/260628 和 Seedance 260128/260615 精确日期版。

### ark-chat-defaults-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/chat-api.md) · 2026-12-26 · `fetched`。北京按量 Chat API 对 temperature 的 1.0 默认值、固定参数和指定型号例外分开列示。

### ark-pi-client-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md) · 2026-12-26 · `fetched`。北京个人 Coding Plan OpenAI 兼容 Pi 配置。GLM-5.4 和 DeepSeek V4.1 Flash 1214 的 contextWindow 1024000 是示例，不证明精确服务端上限。

### ark-personal-scope-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md) · 2026-12-26 · `fetched`。个人版模型范围、公开窗口和输出长度及控制台默认思考说明。

### ark-personal-eos-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md) · 2026-12-26 · `fetched`。个人 Coding Plan 停服公告，区别 Seed 2.1 Turbo 订阅退场和同名按量日期版。

### ark-video-bill-v159

[官方来源](https://docs.volcengine.com/docs/zh/ark/model-pricing.md) · 2026-12-26 · `fetched`。北京按量视频计价表，Seedance 按具体日期版、分辨率、输入模式和生成时长或相应 token 计费。

## 2026-12-27 视频生成

### ark-video-v163

[官方来源](https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh) · 2026-12-27 · `fetched`。方舟直连的 Seedance 2.6 和 2.5 各有标准及 Flash 两个日期版本。复核精确 ID、视频模式、分辨率、帧率、时长及各类参考素材数量。

### ark-video-fees-20261228

[官方原文](https://docs.volcengine.com/docs/zh/ark/model-pricing.md) · 2026-12-28 · `fetched`。方舟北京按量视频生成。按输出分辨率和是否输入视频选价，使用成功任务返回的 completion_tokens 结算。

## 2026-12-28 批次 167 文本决策

沿用北京方舟的 API 凭据。仅决策型号使用 POST https://ark.cn-beijing.volces.com/api/v1/systemone 和 ark-beta-systemone-api: true，由客户端适配器处理。聊天等原服务继续使用 /api/v3。 仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### ark-decision-beta

[官方入口](https://docs.volcengine.com/docs/ark/decision-model?lang=zh) · `fetched`。方舟北京决策评估 Beta，接入的真实 API 模型 ID、专用路径和测试请求头。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "volcengine-models",
      "url": "https://docs.volcengine.com/docs/ark/model-list?lang=zh",
      "kind": "official-doc",
      "scope": "volcengine 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "contentSha256": "f778a4ab9ca6a777e6b48c061c18aca14d3b9c25a02d0415d9375bcb6b7eba9d",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-list?lang=zh"
    },
    {
      "id": "volcengine-latest",
      "url": "https://docs.volcengine.com/docs/ark/latest-model?lang=zh",
      "kind": "official-doc",
      "scope": "volcengine 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "contentSha256": "ec23e84786c64869d37af1ce3ad95ed0ccceeabf47c1b8dce92fae81c62919f1",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/latest-model?lang=zh"
    },
    {
      "id": "volcengine-plan",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-model-release?lang=zh",
      "kind": "official-doc",
      "scope": "volcengine 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "contentSha256": "5c92f4be6cd794f2fc3390f4c06c75b965f604bbc2daa1f118de65bf58a0ad38",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-model-release?lang=zh"
    },
    {
      "id": "volcengine-seed",
      "url": "https://docs.volcengine.com/docs/82379/2549861",
      "kind": "official-doc",
      "scope": "volcengine 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "unreadable",
      "checkedAt": "2026-10-03",
      "contentSha256": null,
      "resolvedUrl": null
    },
    {
      "id": "volcengine-coding-get-started",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-get-started?lang=zh",
      "kind": "official-doc",
      "scope": "方舟 Coding Plan 个人版快速开始（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-23）",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "dbd6bc539e6671be232d086ff0c0a9d57314dd534b7151369184b2b40a89f461",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-get-started?lang=zh"
    },
    {
      "id": "volcengine-coding-overview",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh",
      "kind": "official-doc",
      "scope": "方舟 Coding Plan 个人版套餐概览（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-29）",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "5fd7c037c21f6c8072abd7cbbc31078a7c22c7b2abd35f14826241c636ece4d4",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh"
    },
    {
      "id": "volcengine-models-rendered",
      "url": "https://docs.volcengine.com/docs/ark/model-list?lang=zh",
      "kind": "official-doc",
      "scope": "方舟模型列表（浏览器渲染后读取，摘要为渲染正文；页面更新时间 2026-09-28）；2026-10-05 只核对「工具调用能力」表",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "5092413aad51eb2271bef9dfff5e756bd0d28e492efb0569a5311300a43616ba",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-list?lang=zh"
    },
    {
      "id": "volcengine-turbo-20261226",
      "url": "https://docs.volcengine.com/docs/ark/coze-seed-2-2-turbo?lang=zh",
      "kind": "official-doc",
      "scope": "方舟 Coze 和 Seed 2.2 Turbo 详情正文列明两个完整日期 ID、模态、工具、窗口、最大输入、思考预算和 Chat API 的推理与采样控制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "17d20ab9c21f511da988c09b8def69f462ca7e80de284d08abcc2c6e7b4dd7da",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coze-seed-2-2-turbo?lang=zh"
    },
    {
      "id": "volcengine-news-20261226",
      "url": "https://docs.volcengine.com/docs/ark/latest-model?lang=zh",
      "kind": "official-doc",
      "scope": "Seed Evolving 型号详情正文列出 2026-12-16 音频升级、最大输入输出、思考档位及加密原文回传建议。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "11cf56382000d798068558ea35b4f5e1330b160fd7bf34ba8e2d3309c075888a",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/latest-model?lang=zh"
    },
    {
      "id": "volcengine-price-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh",
      "kind": "official-doc",
      "scope": "方舟大语言模型在线推理（常规）表，0–1024K 区间，人民币每百万 token。区分音频、非音频、缓存命中及每小时的缓存存储，排除低优和批量费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8f62b38662c4edc7af21cf264d7b00cd65d1ab8ea344190de2493ce1070de4d9",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh"
    },
    {
      "id": "volcengine-list-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-list?lang=zh",
      "kind": "official-doc",
      "scope": "通用模型列表正文缺少动态参数表。本轮证据来自上述三个可读取型号与定价页。",
      "retrieval": "shell",
      "checkedAt": "2026-12-26",
      "contentSha256": null,
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-list?lang=zh"
    },
    {
      "id": "ark-eos-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh",
      "kind": "official-announcement",
      "scope": "第十批 EOS 清单，旧版 250828 下线后自动替换为 20260415。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh",
      "contentSha256": "228ce6a9282a663b70e41cd9b89bd43f1445b8bc403d8d195ff4257a793d57f9"
    },
    {
      "id": "ark-seedream-20261226",
      "url": "https://docs.volcengine.com/docs/ark/image-generation-tutorial?lang=zh",
      "kind": "official-doc",
      "scope": "图片生成教程中的 Seedream 4.0 主 ID、兼容 ID、图生图与多图融合。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/image-generation-tutorial?lang=zh",
      "contentSha256": "6761b678830a8686a8914ea2a311973ddfecd664d78aa674766a8061b13c9244"
    },
    {
      "id": "ark-image-20261226",
      "url": "https://docs.volcengine.com/docs/ark/image-generation-api?lang=zh",
      "kind": "official-doc",
      "scope": "图片生成接口、尺寸和参考图限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/image-generation-api?lang=zh",
      "contentSha256": "d631166d96e9465e0424ed74232e609afb655a4baeebaa057fad558af8b9774c"
    },
    {
      "id": "ark-image-price-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh",
      "kind": "official-doc",
      "scope": "北京方舟按成功输出图计费。Seedream 4.0 输入图免费，输出图每张 0.20 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh",
      "contentSha256": "0d2995b3ad70fe9c5edb7691fc889aeafa7f894542ba64209ba2da236bb890dd"
    },
    {
      "id": "ark-cp-list-20261226",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-plan-overview?lang=zh",
      "kind": "official-doc",
      "scope": "个人版的在售型号、上下文、最大输出和输入模态。Auto 以控制台实际路由为准。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "53d9b23534cd438b91bf4ac05cf0068f0360d3c714392a774fb73bfaa8fded72"
    },
    {
      "id": "ark-cp-gateway-20261226",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-ai-deepseek-harness?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-ai-deepseek-harness?lang=zh",
      "kind": "official-doc",
      "scope": "个人版接入方式和专属 OpenAI 兼容地址 https://ark.cn-beijing.volces.com/api/coding/v3。普通 /api/v3 会产生套餐外费用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8fcc370a6d67ea5eca1bd064a2edc06f73effdd00a9a216143a64c7053c86426"
    },
    {
      "id": "ark-cp-eos-20261226",
      "url": "https://docs.volcengine.com/docs/ark/coding-plan-personal-model-deprecation?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/coding-plan-personal-model-deprecation?lang=zh",
      "kind": "official-doc",
      "scope": "个人版历史下线记录。按正式下线日移除 12 条预设，公告中的过渡期与停止新用户开放不等同于实际下线。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c7ce403a64b17e2aef8cd02204afef0ec89d469ee47cf9d7ad66ecba9ade648e"
    },
    {
      "id": "ark-api-list-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-list?lang=zh&redirect=1",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-list?lang=zh&redirect=1",
      "kind": "official-doc",
      "scope": "按量模型列表正文中两个 260628 快照的调用 ID、256K 最大输出和深度思考能力。另列 260915 新版 Pro，不能混用限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b8381a1aa8fc02b7a6f25e40d25d5dd0ba30a89e9a54b0d069b8bd3b049c67cc"
    },
    {
      "id": "ark-text-fees-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-pricing?lang=zh",
      "kind": "official-doc",
      "scope": "大语言模型常规在线推理表，人民币每百万 token。Seed 2.1 Pro、Turbo 与 Seed 2.0 Pro、Lite、Mini 的非音频基准费率，排除批处理和低优先级价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2f11059f455efda46e12fe860e0a41d1f7af5a518274b035f0a525a45aaa387e"
    },
    {
      "id": "ark-names-eos-20261226",
      "url": "https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/model-deprecation-notice?lang=zh",
      "kind": "official-doc",
      "scope": "第六、八、九批的旧 Seed 1.6 与 1.8、DeepSeek-R1 和 V3.2 日期快照。不能据此推定短名或其他端点也已下线。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d99229db70416ed546831ce889869695e9654a1aec5ca6f7c56b149abe2214f9"
    },
    {
      "id": "ark-sim-api-20261226",
      "url": "https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh",
      "kind": "official-doc",
      "scope": "方舟实时同传要求 WebSocket 和会话事件。实际模型标识以申请开通结果为准。网页读取器仅显示页头，直接获取官方 HTML 后成功提取正文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "71a9a9e4a2388cee033a83138ad2cd681d2db7fda74be397322819ea7af0d23b"
    },
    {
      "id": "ark-table-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "kind": "official-doc",
      "scope": "方舟按量模型列表正文。核对 260628 的 Seed 2.1 Pro 与 Turbo，Seedance 2.0 三个日期 ID 和有效输出规格。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "4092cca1fa4df515bbfe149b09c2ac049f640508f637e8a5ff4c90ce845eae7e"
    },
    {
      "id": "ark-chat-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "kind": "official-doc",
      "scope": "Chat Completions 参数说明。方舟文档明确 256K 对应 262144、128K 对应 131072。按量快照与套餐分别核对。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "20c5ffb1ff77f67daeb1e95e102b4db3c5ee329893ccc0635903fcb6fbde4120"
    },
    {
      "id": "ark-cp-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "kind": "official-doc",
      "scope": "方舟 Coding Plan 个人版专属短名、公开窗口与输出限制。说明原厂限制和实际路由差异。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "0108cb0078627463eac18f5cb7bc7aca861d795b8231f82cc1c4fa8bcbb208fb"
    },
    {
      "id": "ark-eosmd-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "kind": "official-doc",
      "scope": "第六至第十批下线记录。按量公告指定日期版本，旧向量模型仅停止新建接入点。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c90c81d8edd55e43e36094414c2e6847c7f980b9b2e746445a39f0e42ecd3c5a"
    },
    {
      "id": "ark-embedding-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/vectorization.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/vectorization.md",
      "kind": "official-doc",
      "scope": "向量化接口文档当前描述多模态 Embedding Vision，不据此覆盖旧纯文本型号。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "3404e0a23d629e68d4385fd48ded7dce96fe086f4a5618fda1f13c6996ed3d75"
    },
    {
      "id": "ark-video-api-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/create-video-generation-task-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/create-video-generation-task-api.md",
      "kind": "official-doc",
      "scope": "方舟创建视频生成任务的 URL、任务流程、参考图张数及视频输出规则。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "17da922da3c983be80acee31e590c9ad14e6e507264aeb954ce9f786c05d03bb"
    },
    {
      "id": "ark-vidref-v151",
      "url": "https://docs.volcengine.com/docs/zh/ark/seedance-2-0.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/seedance-2-0.md",
      "kind": "official-doc",
      "scope": "Seedance 2.0 系列对照表，按标准版、Fast、Mini 分别核对。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "3e848f562fd59c99e856bb082c28b7780d3e4c5d4b96df1e508569ab2b63cd6c"
    },
    {
      "id": "ark-trans-v151",
      "url": "https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md",
      "kind": "official-doc",
      "scope": "机器翻译专用接口，签名调用 TranslateText，不属于方舟对话协议。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "6676045a58ad69a1c896a39358d306dddd0ddcedfc59bf7c23848c2cecdeef40"
    },
    {
      "id": "ark-clone-v151",
      "url": "https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md",
      "kind": "official-doc",
      "scope": "豆包语音复刻 V3，音色训练使用独立服务和请求路径。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "9b14824bcfa7f02a9ce0da99560d2133fb76216f58d59462f2eab3a5a532bcdd"
    },
    {
      "id": "ark-speech-v151",
      "url": "https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md",
      "kind": "official-doc",
      "scope": "端到端实时语音使用独立的 WebSocket 双向会话。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "55a42bcc27a2917e56b4e85aaa75c73101c799f728bf375bdd295237cc982909"
    },
    {
      "id": "volc-sim-v151",
      "url": "https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/simultaneous-interpretation-api?lang=zh",
      "kind": "official-doc",
      "scope": "方舟同声传译的 WebSocket 及会话参数，未列出本仓短名。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "6bd1da3d4972df13830761874f78c1ba2203aba4b1e7fb170020cb7f64c2d394"
    },
    {
      "id": "ark-api-models-v152",
      "url": "https://ark.cn-beijing.volces.com/api/v3/models",
      "resolvedUrl": "https://ark.cn-beijing.volces.com/api/v3/models",
      "kind": "official-api",
      "scope": "北京按量 OpenAI 兼容模型目录，未提供凭据时返回 401。不能据此确认或否定某个模型的可用性。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26"
    },
    {
      "id": "ark-api-plan-v152",
      "url": "https://ark.cn-beijing.volces.com/api/coding/v3/models",
      "resolvedUrl": "https://ark.cn-beijing.volces.com/api/coding/v3/models",
      "kind": "official-api",
      "scope": "北京套餐兼容模型目录，未提供凭据时返回 401。未使用用户密钥。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26"
    },
    {
      "id": "ark-plan-list-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/list-ark-coding-plan-model-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/list-ark-coding-plan-model-api.md",
      "kind": "official-doc",
      "scope": "控制面 ListArkCodingPlanModel 需 Access Key，返回可传给推理接口的 ModelID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "16692308dd74d8934a3959fd573b61b94c2fba38b9ba21a2d0cdfa4d681b9c7b"
    },
    {
      "id": "ark-versions-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/get-foundation-model-version-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/get-foundation-model-version-api.md",
      "kind": "official-doc",
      "scope": "控制面 GetFoundationModelVersion 按模型和版本分别读取配置，不能从统一展示名推断账号版本。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7147407b501f0a73028c6f42168e66434d5e78bc7a969ac064debe8faa7724f7"
    },
    {
      "id": "ark-registry-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "kind": "official-doc",
      "scope": "北京方舟按量目录。固定 260428 的 Seed 2.0 Lite、Mini 为长期支持版本。256K 窗口、224K 输入、128K 输出分别记录。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4092cca1fa4df515bbfe149b09c2ac049f640508f637e8a5ff4c90ce845eae7e"
    },
    {
      "id": "ark-chat-params-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "kind": "official-doc",
      "scope": "方舟 Chat API 使用 Model ID 或推理接入点。文档有 256K 对应 262144、128K 对应 131072 的整数示例，按量模型采用二进制 K。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "20c5ffb1ff77f67daeb1e95e102b4db3c5ee329893ccc0635903fcb6fbde4120"
    },
    {
      "id": "ark-fees-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "kind": "official-doc",
      "scope": "北京方舟常规在线推理。Seed 2.0 Lite、Mini 按输入长度区分音频与非音频计价。知识库的 Embedding 价格不能证明旧按量 Embeddings 接口的单价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8044ffcf5df0405c0946ad02ae8e427e05564b497d9a4611590afaed3b072e1a"
    },
    {
      "id": "ark-eos-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "kind": "official-doc",
      "scope": "按量日期版本的 EOS、自动替换和停购边界。260215 Lite 与 Mini 于北京时间 2026-10-22 14:00 下线并转入 260428，Pro 的 260215 版本计划于 2027-01-22 14:00 下线。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c90c81d8edd55e43e36094414c2e6847c7f980b9b2e746445a39f0e42ecd3c5a"
    },
    {
      "id": "ark-migration-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-migration-guide.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-migration-guide.md",
      "kind": "official-doc",
      "scope": "官方迁移说明以 doubao-seed-1.8 作为历史系列名称，实际迁移需区分版本和参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b4cf7e9ff9dd1c0998aa5305b4f7f6cdb1680249fbe9989362975244f0eba1e4"
    },
    {
      "id": "ark-launch24-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2024.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2024.md",
      "kind": "official-doc",
      "scope": "旧文本向量版本。240515 给出 4K 上下文，240715 列出向量维度。不能把维度和上下文混为一项。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f409d0371fa4d06b22e3a87bf8cdad085946b33e6a96d6f755002773b638f320"
    },
    {
      "id": "ark-launch25-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2025.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement-2025.md",
      "kind": "official-doc",
      "scope": "核对旧 Seed、Seed Code Preview、DeepSeek 及文本 Embedding Large 的历史发布日期标识和模型类别。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c4a20fbe5d1ac4c28ebd53034373e9f9c039eb065f90a877596448e282df20e9"
    },
    {
      "id": "ark-launch26-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-release-announcement.md",
      "kind": "official-doc",
      "scope": "核查 Seed 2.0 的全模态 260428 与旧 260215，区分 Code Preview 日期版本。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "435e6b3dda349f14536573a55cfc5fb92df798c9882a456b12caf9f7b05a6d3a"
    },
    {
      "id": "ark-history25-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/product-update-announcement-2025.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/product-update-announcement-2025.md",
      "kind": "official-doc",
      "scope": "旧 Seed 1.6 及 Flash 在产品动态中的商品名称及分段计费记录，不证明当前短名仍可调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8b5c4d6cc8e03fcb7ccc00c94b70deb638ef5c49711d1cb811f2e069b990c7c6"
    },
    {
      "id": "ark-think-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/deep-thinking.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/deep-thinking.md",
      "kind": "official-doc",
      "scope": "历史 Seed 1.8 的工具轮思考说明，独立于当前激活的推理接入点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a8f7b3aab0cfa9bd82f331939134b9bb61300b6cc576c6ecda3d6a7f5d54139a"
    },
    {
      "id": "ark-cp-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "kind": "official-doc",
      "scope": "Coding Plan 个人版的短 ID、窗口和最大输出。Auto 由控制台实际路由决定。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0108cb0078627463eac18f5cb7bc7aca861d795b8231f82cc1c4fa8bcbb208fb"
    },
    {
      "id": "ark-cp-pi-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "kind": "official-doc",
      "scope": "同一北京套餐和 OpenAI Chat Completions 协议下的 Pi 手工配置。整数仅用于选择本地预算，不能单独证明服务端上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "49adb51984785fecb7eb56f2434f34433839a8fe60f542b3720d292d29e9843d"
    },
    {
      "id": "ark-cp-oc-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-opencode.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-opencode.md",
      "kind": "official-doc",
      "scope": "同名套餐的 OpenCode 示例，部分输出仅配置 65536。与 Pi 的差异说明工具预算和服务端最大输出需要分列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "978397bc4c33a3508ffea9c4682fb7ef558b742dbab0d8531747b4dfda1b3337"
    },
    {
      "id": "ark-cp-eos-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "kind": "official-doc",
      "scope": "方舟个人套餐下线历史中的 DeepSeek V3.2 与两款 Seed Code 精确短名，不外推到按量接口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "42dc6f86a911026ecc484ea911571e83af99a5995de24e035dc14c44e497e66b"
    },
    {
      "id": "ark-cp-news-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-feature-release.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-feature-release.md",
      "kind": "official-doc",
      "scope": "套餐短名首次支持与调整记录，包含低成本档和 DeepSeek 1214。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6ff60d6f8589d6b3408ab0a28ee0861fe4336c7d6de06d7ec4e22135f3625563"
    },
    {
      "id": "ark-voice-v152",
      "url": "https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/doubao-voice/end-to-endreal-time-speech-large-model-api-access-document.md",
      "kind": "official-doc",
      "scope": "豆包端到端语音通过独立 OpenSpeech WebSocket 会话传入音频和事件。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "55a42bcc27a2917e56b4e85aaa75c73101c799f728bf375bdd295237cc982909"
    },
    {
      "id": "ark-clone-v152",
      "url": "https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/doubao-voice/sound-replica-api-v3.md",
      "kind": "official-doc",
      "scope": "声音复刻 V3 使用 OpenSpeech 专用 POST、音色槽位和语音凭据。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9b14824bcfa7f02a9ce0da99560d2133fb76216f58d59462f2eab3a5a532bcdd"
    },
    {
      "id": "ark-ast-v152",
      "url": "https://docs.volcengine.com/docs/zh/doubao-voice/simultaneous-interpretation.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/doubao-voice/simultaneous-interpretation.md",
      "kind": "official-doc",
      "scope": "豆包语音同传使用独立的 /api/v4/ast/v2/translate WebSocket，指定服务资源 ID 与协议事件。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ad014e8949c6caf305fefb0489772648f399e9ae6655bf373514f03a2eb05f5e"
    },
    {
      "id": "ark-clasi-v152",
      "url": "https://docs.volcengine.com/docs/zh/ark/simultaneous-interpretation-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/simultaneous-interpretation-api.md",
      "kind": "official-doc",
      "scope": "方舟 CLASI 使用实时 WebSocket 和模型占位参数，不等同于普通对话。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9e13801ebd5ebabe0c47b80418ba29de6081dea02165343f99b49e8ae6803351"
    },
    {
      "id": "ark-trans-v152",
      "url": "https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/machine-translation/text-translation-api.md",
      "kind": "official-doc",
      "scope": "机器翻译服务使用独立域名、签名鉴权与 TranslateText 动作。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6676045a58ad69a1c896a39358d306dddd0ddcedfc59bf7c23848c2cecdeef40"
    },
    {
      "id": "ark-sdk-app-v152",
      "url": "https://github.com/volcengine/MineContext/blob/171c7a9ea8091e326ddcf0f10718aa1b58c83c65/frontend/src/renderer/src/pages/settings/constants.tsx",
      "resolvedUrl": "https://github.com/volcengine/MineContext/blob/171c7a9ea8091e326ddcf0f10718aa1b58c83c65/frontend/src/renderer/src/pages/settings/constants.tsx",
      "kind": "official-repository",
      "scope": "MineContext 的设置代码分别给出 1.6 Flash 显示短名和请求日期版本。仅用于历史名称溯源。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e8ea5c432d22ab5acc2eea2bada4b8da644b37372d03d42c74337a857497dded"
    },
    {
      "id": "ark-sdk-seed-v152",
      "url": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/basic-app/README.zh.md",
      "resolvedUrl": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/basic-app/README.zh.md",
      "kind": "official-repository",
      "scope": "VeADK 基础应用说明使用 1.6 的简写。它不证明当前账号能直接请求短 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d8dac8f06bc8bdf0dd1ab3faaccf080d59923e5a99e8b99d14890a832bcc0f3e"
    },
    {
      "id": "ark-sdk-vision-v152",
      "url": "https://github.com/volcengine/ve-tos-golang-sdk/blob/2b5edf3e6804d9f4a8491298cadc21fa4890f4b9/tos/tests/data_process_test.go",
      "resolvedUrl": "https://github.com/volcengine/ve-tos-golang-sdk/blob/2b5edf3e6804d9f4a8491298cadc21fa4890f4b9/tos/tests/data_process_test.go",
      "kind": "official-repository",
      "scope": "对象存储 SDK 测试中使用 1.6 Vision 短名。对象存储产品不能替方舟按量 ID 或限额作证。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d24a5e0b23522662a6dc930e3cfe5296f975e4f345f50be99fdd4df8ec8acc20"
    },
    {
      "id": "ark-sdk-picker-v152",
      "url": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/frontend/src/components-preview/examples/SelectPreview.tsx",
      "resolvedUrl": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/frontend/src/components-preview/examples/SelectPreview.tsx",
      "kind": "official-repository",
      "scope": "VeADK 界面预览中提供 Seed 1.6 Thinking 等名称。界面选项没有推理请求效力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "79cfc98ef6a9b940eacf4c7efcfbd182b1006401b3c77544c4261984d1826f4c"
    },
    {
      "id": "ark-sdk-cli-v152",
      "url": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-plans/references/arkcli-plans-model-list.md",
      "resolvedUrl": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-plans/references/arkcli-plans-model-list.md",
      "kind": "official-repository",
      "scope": "Ark CLI 的个人套餐清单结构区分实际可发送的 direct_models 和 Auto 候选，不能根据显示名构造版本。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2ee0a51f717d06f8d2e88e6d08022b731ea439ee04942ab4d427259010569f30"
    },
    {
      "id": "ark-sdk-discovery-v152",
      "url": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-search.md",
      "resolvedUrl": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-search.md",
      "kind": "official-repository",
      "scope": "Ark CLI 搜索指南区分展示名、模型名和版本。应使用真实返回结果生成请求，不从展示名拼接。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4fc070d2bd50a85a4be89c21325981d593195f4a742521f111ed11fc578eb391"
    },
    {
      "id": "ark-sdk-agentkit-v152",
      "url": "https://github.com/volcengine/agentkit-sdk-python/blob/4a738cececd817b7cc8f1913b740a68cc54c0471/agentkit/toolkit/cli/sandbox/model_config.py",
      "resolvedUrl": "https://github.com/volcengine/agentkit-sdk-python/blob/4a738cececd817b7cc8f1913b740a68cc54c0471/agentkit/toolkit/cli/sandbox/model_config.py",
      "kind": "official-repository",
      "scope": "AgentKit 沙箱区分不同入口和模型配置，单个沙箱的长度设置不等于平台通用最大值。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0374da817863601d475adb040c845550f99539f73a73f7bba9c8a94a4a8204b9"
    },
    {
      "id": "ark-sdk-kb-v152",
      "url": "https://github.com/volcengine/volc-sdk-python/blob/1195e4729d146cf4a19acc7900461cdf61fa77a9/volcengine/viking_knowledgebase/common.py",
      "resolvedUrl": "https://github.com/volcengine/volc-sdk-python/blob/1195e4729d146cf4a19acc7900461cdf61fa77a9/volcengine/viking_knowledgebase/common.py",
      "kind": "official-repository",
      "scope": "火山知识库 Python SDK 的向量模型常量，可核对产品拼写，不是按量推理 API 的独立合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2955c6a365326d2d5377cc5ea83e44ca0eec068b93f8b4d4a1f30b41803718f8"
    },
    {
      "id": "ark-sdk-node-v152",
      "url": "https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/arkruntime/example/embeddings.ts",
      "resolvedUrl": "https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/arkruntime/example/embeddings.ts",
      "kind": "official-repository",
      "scope": "Ark Runtime Node.js SDK 的文本向量示例直接将 doubao-embedding-large 作为请求模型传给 createEmbeddings。示例不证明现行账号已开通。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0809d6288561b5cdb904ee033307f764e4d72c813762f6a7726cb004d97603e8"
    },
    {
      "id": "ark-sdk-embed-v152",
      "url": "https://github.com/volcengine/ark-runtime-python/blob/be4a94944777472c3be9346281c17f7213a46b41/examples/volc/embeddings.py",
      "resolvedUrl": "https://github.com/volcengine/ark-runtime-python/blob/be4a94944777472c3be9346281c17f7213a46b41/examples/volc/embeddings.py",
      "kind": "official-repository",
      "scope": "Ark Runtime Python SDK 的向量示例默认使用 doubao-embedding-large-text-250515，允许配置接入点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "60a84d9818c31a2e0aaffaba6c29de803aacba82a9afefb3182f4f260c7501b8"
    },
    {
      "id": "ark-sdk-r1-v152",
      "url": "https://github.com/volcengine/ai-app-lab/blob/047ea9a8a0ae7244974436a11971ede2db0890ec/demohouse/deep_search/config.py",
      "resolvedUrl": "https://github.com/volcengine/ai-app-lab/blob/047ea9a8a0ae7244974436a11971ede2db0890ec/demohouse/deep_search/config.py",
      "kind": "official-repository",
      "scope": "官方应用示例请求 deepseek-r1-250120。该日期版本不等同于未标版本的请求 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0e8384da947e44148a30c02ed5d1e4b03c3c070a20da1bc4180306937190c806"
    },
    {
      "id": "ark-sdk-v32-v152",
      "url": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/08_model_config/main.py",
      "resolvedUrl": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/examples/08_model_config/main.py",
      "kind": "official-repository",
      "scope": "VeADK 代码例子展示 Seed 1.6 与 DeepSeek V3.2 的具体日期版本。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "15baf906e06032f59f075c5010014cdc28bb5dc93c75d3319d66d500cf98f97c"
    },
    {
      "id": "ark-sdk-old-v152",
      "url": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/docs/content/docs/framework/agent/model.mdx",
      "resolvedUrl": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/docs/content/docs/framework/agent/model.mdx",
      "kind": "official-repository",
      "scope": "VeADK 的模型配置示例给出 1.8 及 DeepSeek R1 的日期调用 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f6cd9fc9c619037cc90d73b30c138bd5e205afbb665b76a08b46e83332430bc8"
    },
    {
      "id": "ark-sdk-dialogue-v152",
      "url": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/veadk/configs/model_configs.py",
      "resolvedUrl": "https://github.com/volcengine/veadk-python/blob/d8c86f4caedb819ef24d3496854e8f7727987565/veadk/configs/model_configs.py",
      "kind": "official-repository",
      "scope": "VeADK 配置区分实时对话的 WebSocket 地址和文本向量的日期 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3bf77b8959ac6013594e6d164c6df32942563bab569a47a10e81ffe7211953a3"
    },
    {
      "id": "ark-sdk-mini-v152",
      "url": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-scenario-table.md",
      "resolvedUrl": "https://github.com/volcengine/ark-cli/blob/60fd9e360320eb4d82f389cd1507dfc85102138e/skills/arkcli-models/references/arkcli-models-scenario-table.md",
      "kind": "official-repository",
      "scope": "Ark CLI 场景表列出 2.0 Lite、Mini 的日期版本。只是查找参考，最终以官方模型表和 EOS 公告核对。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "001a33c88418d59b82dcc826cace4230a4e236b0f1283f1384d80071248dca16"
    },
    {
      "id": "ark-sdk-openviking-v152",
      "url": "https://github.com/volcengine/OpenViking/blob/69fc7fe414cca1a2ff204a01df1ea93939b020a6/openviking_cli/setup_wizard.py",
      "resolvedUrl": "https://github.com/volcengine/OpenViking/blob/69fc7fe414cca1a2ff204a01df1ea93939b020a6/openviking_cli/setup_wizard.py",
      "kind": "official-repository",
      "scope": "OpenViking 设置向导区分个人套餐 2.1 Lite 短名与按量日期 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6e302f85f3055af58f81e5972ded3d9c3e610f8c55545815916bacc55446f204"
    },
    {
      "id": "ark-sdk-one-v152",
      "url": "https://github.com/volcengine/onesdk/blob/657fceccab227bd860c984cdf37aeae3e68c5b4a/examples/onesdk_realtime/translation/main.c",
      "resolvedUrl": "https://github.com/volcengine/onesdk/blob/657fceccab227bd860c984cdf37aeae3e68c5b4a/examples/onesdk_realtime/translation/main.c",
      "kind": "official-repository",
      "scope": "OneSDK 的实时翻译示例使用网关实时路径及独立同传型号，不是方舟 Chat Completions。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ddc5b64e66d6f92f0ef5f08e7c3c9dcc4718d174f1bda168fdf6d7ebe2a586ba"
    },
    {
      "id": "ark-sdk-mt-v152",
      "url": "https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/translate20250301/src/api.ts",
      "resolvedUrl": "https://github.com/volcengine/volcengine-nodejs-sdk/blob/105c47d37e5014e0138f55e6f29a722fce6082b7/service/translate20250301/src/api.ts",
      "kind": "official-repository",
      "scope": "火山 Node.js 翻译 SDK 使用 TranslateText 命令，版本与旧签名文档分开，均非模型对话请求。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6b5fbf8b0cce0c676794ecadd3de3dca8e006283413a9fece962a3142fa47ef3"
    },
    {
      "id": "ark-cp-release-v154",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-release.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-release.md",
      "kind": "official-announcement",
      "scope": "2026 年 12 月 23 日的套餐发布记录明确列出 doubao-seed-2.2-turbo 的工具调用能力，仅限套餐短名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e55d96b8588026835966d887e9443c8692e92eabf0ca2cad0dcb4c0ee06a2394"
    },
    {
      "id": "ark-eos-v154",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-deprecation-notice.md",
      "kind": "official-announcement",
      "scope": "北京按量第六至第十批下线表。逐项核对原型号列、日期例外和替换列，向量模型只停止新购，不要求强制迁移。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c90c81d8edd55e43e36094414c2e6847c7f980b9b2e746445a39f0e42ecd3c5a"
    },
    {
      "id": "ark-cp-eos-v154",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "kind": "official-announcement",
      "scope": "个人套餐下线记录。12 月 22 日和 23 日批次包含 glm-5.3、kimi-k2.8-preview、deepseek-v4-flash，清退不影响其他渠道。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "42dc6f86a911026ecc484ea911571e83af99a5995de24e035dc14c44e497e66b"
    },
    {
      "id": "ark-think-v158",
      "url": "https://docs.volcengine.com/docs/zh/ark/deep-thinking.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/deep-thinking.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "原厂按量 Seed Evolving 默认 high，minimal 关闭，medium 映射 high，xhigh 映射 max。",
      "contentSha256": "a8f7b3aab0cfa9bd82f331939134b9bb61300b6cc576c6ecda3d6a7f5d54139a"
    },
    {
      "id": "ark-plan-limits-v158",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "精确列出个人 Coding Plan 的 GLM-5.4 与 DeepSeek V4.1 Flash 1214，官方值分别为 1024K/128K 与 1024K/384K。",
      "contentSha256": "0108cb0078627463eac18f5cb7bc7aca861d795b8231f82cc1c4fa8bcbb208fb"
    },
    {
      "id": "ark-pi-budget-v158",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "同 Coding Plan OpenAI 兼容接入的 Pi 手工客户端样例，区分示例预算与服务端硬上限。",
      "contentSha256": "49adb51984785fecb7eb56f2434f34433839a8fe60f542b3720d292d29e9843d"
    },
    {
      "id": "ark-catalog-id-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-list.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京按量模型表，区别 Seed 260428/260628 和 Seedance 260128/260615 精确日期版。",
      "contentSha256": "4092cca1fa4df515bbfe149b09c2ac049f640508f637e8a5ff4c90ce845eae7e"
    },
    {
      "id": "ark-chat-defaults-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/chat-api.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京按量 Chat API 对 temperature 的 1.0 默认值、固定参数和指定型号例外分开列示。",
      "contentSha256": "20c5ffb1ff77f67daeb1e95e102b4db3c5ee329893ccc0635903fcb6fbde4120"
    },
    {
      "id": "ark-pi-client-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-ai-pi.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京个人 Coding Plan OpenAI 兼容 Pi 配置。GLM-5.4 和 DeepSeek V4.1 Flash 1214 的 contextWindow 1024000 是示例，不证明精确服务端上限。",
      "contentSha256": "49adb51984785fecb7eb56f2434f34433839a8fe60f542b3720d292d29e9843d"
    },
    {
      "id": "ark-personal-scope-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-plan-overview.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "个人版模型范围、公开窗口和输出长度及控制台默认思考说明。",
      "contentSha256": "0108cb0078627463eac18f5cb7bc7aca861d795b8231f82cc1c4fa8bcbb208fb"
    },
    {
      "id": "ark-personal-eos-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/coding-plan-personal-model-deprecation.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "个人 Coding Plan 停服公告，区别 Seed 2.1 Turbo 订阅退场和同名按量日期版。",
      "contentSha256": "42dc6f86a911026ecc484ea911571e83af99a5995de24e035dc14c44e497e66b"
    },
    {
      "id": "ark-video-bill-v159",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京按量视频计价表，Seedance 按具体日期版、分辨率、输入模式和生成时长或相应 token 计费。",
      "contentSha256": "8044ffcf5df0405c0946ad02ae8e427e05564b497d9a4611590afaed3b072e1a"
    },
    {
      "id": "ark-video-v163",
      "url": "https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/seedance-2-5-and-2-6?lang=zh",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "方舟直连的 Seedance 2.6 和 2.5 各有标准及 Flash 两个日期版本。复核精确 ID、视频模式、分辨率、帧率、时长及各类参考素材数量。"
    },
    {
      "id": "ark-video-fees-20261228",
      "url": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "resolvedUrl": "https://docs.volcengine.com/docs/zh/ark/model-pricing.md",
      "kind": "official-doc",
      "scope": "方舟北京按量视频生成。按输出分辨率和是否输入视频选价，使用成功任务返回的 completion_tokens 结算。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ark-decision-beta",
      "url": "https://docs.volcengine.com/docs/ark/decision-model?lang=zh",
      "resolvedUrl": "https://docs.volcengine.com/docs/ark/decision-model?lang=zh",
      "kind": "official-doc",
      "scope": "方舟北京决策评估 Beta，接入的真实 API 模型 ID、专用路径和测试请求头。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "90f6ba65d1ec5c83316c295f84ec4066fab42f44dd5d2e98876eb58a0cfc33dd"
    }
  ]
}
```
<!-- source-metadata:end -->
