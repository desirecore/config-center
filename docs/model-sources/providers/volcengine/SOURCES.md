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
    }
  ]
}
```
<!-- source-metadata:end -->
