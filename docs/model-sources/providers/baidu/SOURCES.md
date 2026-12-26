# 百度千帆：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### baidu-models

- 入口：[baidu-models](https://intl.cloud.baidu.com/en/doc/qianfan/s/7m95lyy43-intl-en)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`baidu 官方入口；具体地域与接入面待该页面逐字段确认`。
### baidu-plan

- 入口：[baidu-plan](https://cloud.baidu.com/doc/qianfan/s/imlg0beiu)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`baidu 官方入口；具体地域与接入面待该页面逐字段确认`。

### qianfan-function-calling

- 入口：[qianfan-function-calling](https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：千帆 Function calling 文档的支持模型范围（页面更新时间 2026-07-09）；千帆 V2 接口。

### qianfan-coding-plan-tools

- 入口：[qianfan-coding-plan-tools](https://cloud.baidu.com/doc/qianfan/s/imlg0beiu)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：千帆 Coding Plan 文档（页面更新时间 2026-06-03）；2026-10-05 只核对可配置的 Model Name 与适用工具，套餐已于 2026-07-13 停止新购。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

2026-10-05 工具调用核对：以上 `qianfan-function-calling`、`qianfan-coding-plan-tools` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-11-16 新品与来源缺口

官方新品页和计费页确认 ERNIE-5.5-Flash-Preview、ERNIE-Light-DT-1.0 已上架。前者是文本模型，官网写 1M 总窗口、默认输出 64K；默认值不能当作最大输出。后者写最大输出 128K、思考可开关，但本次未取得总窗口和精确国内 API `model` 参数的专属证明。通用 Chat API 文档可读，未在其正文找到这两个新型号的精确调用代码。

国内 Flash Preview 有峰谷与限时五折（至 2026-11-30 23:59:59），Light DT 1.0 按量 CNY 8/28/cache 0.8 每百万 tokens。这些国内报价不能直接套给 OpenRouter 的国际型号 `ernie-light-dt-1.0-intl`，也不能据展示名猜国内请求 ID。此次保存可读官网证据并保留身份/输出字段缺口，不新增国内 API 接入；OpenRouter 的精确身份和独立限额另记在平台来源。视频新品 ERNIE-Wizshot-ME 的异步原生协议未适配，本批不新增调用配置。

### baidu-newmodels-20261116

- 入口：[baidu-newmodels-20261116](https://cloud.baidu.com/product/qianfan_home/model_3.html)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.baidu.com/product/qianfan_home/model_3.html。
- 适用范围：百度国内新品公告；文本/视频型号展示名、部分规格与国内价格，非精确 API 模型参数证明。

### baidu-newpricing-20261116

- 入口：[baidu-newpricing-20261116](https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya。
- 适用范围：百度国内新文本模型价格；峰谷、限时优惠与元/千 tokens 原始单位。

### baidu-chat-api-20261116

- 入口：[baidu-chat-api-20261116](https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb。
- 适用范围：百度通用 Chat Completions API；本次正文不含新型号精确请求代码。

## 2026-12-26 旧记录逐项复核

按量 API 原有五款文心预设均已退役。新型号采用国内文本生成表中的精确 model 参数。旧版 Coding Plan 仍按存量账户单独核验。

### bd-api-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb)（`fetched`）。千帆 v2 Chat Completions 路径和请求格式。

### bd-catalog-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/rmh4stp0j)（`fetched`）。百度国内模型列表。逐项核实文本生成精确模型名、总窗口、输入和输出，区分深度思考与视觉理解分表。

### bd-function-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5)（`fetched`）。千帆 Function Calling 指南的 ERNIE 支持列表。

### bd-params-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/6mh4stoyf)（`fetched`）。所列型号的思考强度、采样限制、默认输出和参数上限。

### bd-plan-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/imlg0beiu)（`fetched`）。千帆 Coding Plan 对话入口、控制台选型、固定 ID 和各档扣费系数。未列的存量合同仍需账号核验。

### bd-price-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya)（`fetched`）。百度国内文本生成在线推理标准计价，人民币每百万 token。另列的深度思考活动价不作为通用原价。

### bd-reasoning-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan-docs/s/Wm95lyynv)（`fetched`）。思考开关、预算和强度的独立模型支持范围。

### bd-retire-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/zmh4stou3)（`fetched`）。千帆预置 API 版本退役清单。只用于按量接口和相关历史记录，不把替代建议视为自动转发。

### bd-stop-plan-review-20261226

[官方原文](https://cloud.baidu.com/doc/qianfan/s/Fmrexuejc)（`fetched`）。千帆 Coding Plan 自 2026-07-13 停止新购，存量账户在有效期内继续使用。

## 2026-12-26 目录与源码复核（批次 152）

普通模型列表需要账号权限。迁移公告确认旧套餐权益的承接机制，但没有给出每个账号的可选 ID 和模型上限。

### v152-bd-api-list

[官方来源](https://qianfan.baidubce.com/v2/models)（`unreadable`）。千帆普通 v2 目录查询返回 HTTP 403，不证明模型生命周期或套餐状态。

### v152-bd-deepseek

[官方来源](https://cloud.baidu.com/doc/qianfan/s/Imj11954v)（`fetched`）。千帆 DeepSeek-V3.2 服务升级记录，仅用于识别旧主线别名与版本变更。

### v152-bd-list

[官方来源](https://qianfan.baidubce.com/v2/coding/models)（`unreadable`）。千帆 Coding Plan 接入面的目录查询返回 HTTP 401，未取得可调用名单。

### v152-bd-model

[官方来源](https://github.com/baidubce/qianfan-cli/blob/0349d6ec8306c04e304ad549824b6e5e538b2ad7/skills/qianfan-models/SKILL.md)（`fetched`）。千帆 CLI 可绑定服务列表按账号可见范围生成，普通 API 服务目录不能作为编程套餐的权限清单。

### v152-bd-models-api

[官方来源](https://cloud.baidu.com/doc/qianfan/s/1mh4sueis)（`fetched`）。当前账号可用模型列表的查询契约，未列出已退役快照的历史上下文或输出。

### v152-bd-newplan

[官方来源](https://cloud.baidu.com/doc/qianfan/s/Dmrabu8b6)（`fetched`）。Token Plan 个人版的使用说明与计价，仅用于区分旧套餐和迁移后服务。

### v152-bd-oldplan

[官方来源](https://cloud.baidu.com/doc/qianfan/s/imlg0beiu)（`fetched`）。旧版千帆 Coding Plan 固定可选项、控制台选型和订阅用量。实际订阅权限可能不同。

### v152-bd-renewal

[官方来源](https://cloud.baidu.com/doc/qianfan/s/amradgluf)（`fetched`）。千帆官方迁移授权协议。用户迁移后适用新套餐条款，不能混用两个产品的权益表。

### v152-bd-report

[官方来源](https://cloud.baidu.com/doc/qianfan/s/Tmraddql4)（`fetched`）。千帆 Coding Plan 升级与权益承接说明。有效期内旧订阅按原规则承接，迁移后改按 Token Plan 扣费。

### v152-bd-retired

[官方来源](https://cloud.baidu.com/doc/qianfan/s/zmh4stou3)（`fetched`）。千帆预置服务退役台账。仅据此确认按量服务的精确退役日期，不推断订阅存量策略。

## 2026-12-26 百度预设精简（批次 153）

本次重读以下同日来源，官网正文均直接返回 HTTP 200，最终域名为 `cloud.baidu.com`。本仓按使用场景保留三个国内按量型号和一个控制台选型入口，未取得按调用量排序的官方榜单。

- [国内模型表](#bd-catalog-review-20261226)仍列 `ernie-5.1`、`ernie-light-dt-1.0`、`ernie-5.5-flash-preview`。本次核对文本生成表的 ID 和输入输出限制，未重新核价。预览版仍按预览状态展示。
- [旧套餐指南](#v152-bd-oldplan)同时支持控制台选型和固定选型。固定名称只列 `deepseek-v4-pro` 和 `glm-5.1`，前者不在本仓该入口的原有预设中，后者随其他固定项撤下。控制台选型使用 `qianfan-code-latest`，真实模型及抵扣随控制台选择变化。
- [停售公告](#bd-stop-plan-review-20261226)区分停止新购和有效期内继续使用。[退役台账](#v152-bd-retired)确认国内按量 `ernie-4.5-turbo-20260402` 已于 2026-10-29 退役。两份文档均不能证明任一特定存量账户的权限。
- 匿名复查[套餐目录](#v152-bd-list)与[按量目录](#v152-bd-api-list)，最终域名为 `qianfan.baidubce.com`，分别返回 HTTP 401、403，未取得名单。固定预设下架源于本仓精简策略，不据此判断上游停服。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "baidu",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "baidu-models",
      "url": "https://intl.cloud.baidu.com/en/doc/qianfan/s/7m95lyy43-intl-en",
      "kind": "official-doc",
      "scope": "baidu 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "9cf13493afc8d6ce4b21222066b4bd7fad8005631f6ec661dcc9d70e2d9cb5e9",
      "resolvedUrl": "https://intl.cloud.baidu.com/en/doc/qianfan/s/7m95lyy43-intl-en"
    },
    {
      "id": "baidu-plan",
      "url": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "kind": "official-doc",
      "scope": "baidu 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "a366e76ee3aeeecc787ba6d314076c20c1b960e03f47d82aef3cdb8b685ad595",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu"
    },
    {
      "id": "qianfan-function-calling",
      "url": "https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5",
      "kind": "official-doc",
      "scope": "千帆 Function calling 文档的支持模型范围（页面更新时间 2026-07-09）；千帆 V2 接口",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "db0c016665da14a9a8739d7749ca349bbb4136d92030e380614dace1c2b9940b",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5"
    },
    {
      "id": "qianfan-coding-plan-tools",
      "url": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "kind": "official-doc",
      "scope": "千帆 Coding Plan 文档（页面更新时间 2026-06-03）；2026-10-05 只核对可配置的 Model Name 与适用工具，套餐已于 2026-07-13 停止新购",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "a366e76ee3aeeecc787ba6d314076c20c1b960e03f47d82aef3cdb8b685ad595",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu"
    },
    {
      "id": "baidu-newmodels-20261116",
      "url": "https://cloud.baidu.com/product/qianfan_home/model_3.html",
      "kind": "official-doc",
      "scope": "百度国内新品公告；文本/视频型号展示名、部分规格与国内价格，非精确 API 模型参数证明",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "695e8cff9b3d1d6fbd0b4f69ea4718ea163487d7aeabebd5d8c0268c0b77d07c",
      "resolvedUrl": "https://cloud.baidu.com/product/qianfan_home/model_3.html"
    },
    {
      "id": "baidu-newpricing-20261116",
      "url": "https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya",
      "kind": "official-doc",
      "scope": "百度国内新文本模型价格；峰谷、限时优惠与元/千 tokens 原始单位",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "9f8e12e3e1b719bf99db7b4df321c4d9da09e33070ad16af022565055788c5b9",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya"
    },
    {
      "id": "baidu-chat-api-20261116",
      "url": "https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb",
      "kind": "official-doc",
      "scope": "百度通用 Chat Completions API；本次正文不含新型号精确请求代码",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "1404d478a721699fb3cfd5db220024813ba1b4cd60e19a8dd96e94031690907f",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb"
    },
    {
      "id": "bd-api-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan-api/s/3m7of64lb",
      "kind": "official-doc",
      "scope": "千帆 v2 Chat Completions 路径和请求格式。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "cbd07cd762acaa5176e59985f01c6d971ecdd7730520ce91f926a8aff9858023"
    },
    {
      "id": "bd-catalog-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/rmh4stp0j",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/rmh4stp0j",
      "kind": "official-doc",
      "scope": "百度国内模型列表。逐项核实文本生成精确模型名、总窗口、输入和输出，区分深度思考与视觉理解分表。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "bda3995ff92c2920e8a4cf58df5674f011423bed7aece7d8588c4430afd3ff54"
    },
    {
      "id": "bd-function-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan-docs/s/xm95lyys5",
      "kind": "official-doc",
      "scope": "千帆 Function Calling 指南的 ERNIE 支持列表。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "65b926854d2199149b1d767c8306866f73f79512ba273373405ad8710e78a036"
    },
    {
      "id": "bd-params-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/6mh4stoyf",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/6mh4stoyf",
      "kind": "official-doc",
      "scope": "所列型号的思考强度、采样限制、默认输出和参数上限。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c302e47242ce811913b1a606a3f08f3cc66316d0b2bbadaa431f45834edd376c"
    },
    {
      "id": "bd-plan-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "kind": "official-doc",
      "scope": "千帆 Coding Plan 对话入口、控制台选型、固定 ID 和各档扣费系数。未列的存量合同仍需账号核验。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c179afde723bc81f3278b46697c149dafdd70574c9e1cfd1b6271d4e6da72dfd"
    },
    {
      "id": "bd-price-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/wmh4sv6ya",
      "kind": "official-doc",
      "scope": "百度国内文本生成在线推理标准计价，人民币每百万 token。另列的深度思考活动价不作为通用原价。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "beac6d8a28c9693908d7ea443b3a7fb8a78e9feb8386da5247868b72eeb49d1d"
    },
    {
      "id": "bd-reasoning-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan-docs/s/Wm95lyynv",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan-docs/s/Wm95lyynv",
      "kind": "official-doc",
      "scope": "思考开关、预算和强度的独立模型支持范围。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "76e71c7b5460ea8ac80f71d37511dbfd6dc51026f095f3e469ba17e7b684c514"
    },
    {
      "id": "bd-retire-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/zmh4stou3",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/zmh4stou3",
      "kind": "official-doc",
      "scope": "千帆预置 API 版本退役清单。只用于按量接口和相关历史记录，不把替代建议视为自动转发。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "73a280bd1dcc81f404d689ba7cc324671e2eeae6b083aa5174c451b27503b388"
    },
    {
      "id": "bd-stop-plan-review-20261226",
      "url": "https://cloud.baidu.com/doc/qianfan/s/Fmrexuejc",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/Fmrexuejc",
      "kind": "official-doc",
      "scope": "千帆 Coding Plan 自 2026-07-13 停止新购，存量账户在有效期内继续使用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "f192780f65c51320e7927ec15eab2f6221aa20787947f2e7941725d2d48f21ad"
    },
    {
      "id": "v152-bd-api-list",
      "url": "https://qianfan.baidubce.com/v2/models",
      "resolvedUrl": "https://qianfan.baidubce.com/v2/models",
      "kind": "official-api",
      "scope": "千帆普通 v2 目录查询返回 HTTP 403，不证明模型生命周期或套餐状态。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-bd-deepseek",
      "url": "https://cloud.baidu.com/doc/qianfan/s/Imj11954v",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/Imj11954v",
      "kind": "official-doc",
      "scope": "千帆 DeepSeek-V3.2 服务升级记录，仅用于识别旧主线别名与版本变更。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "663c7805810dd7b40dea0a2c3a585495a0eab9ca4993241b01724a0c17aaa119"
    },
    {
      "id": "v152-bd-list",
      "url": "https://qianfan.baidubce.com/v2/coding/models",
      "resolvedUrl": "https://qianfan.baidubce.com/v2/coding/models",
      "kind": "official-api",
      "scope": "千帆 Coding Plan 接入面的目录查询返回 HTTP 401，未取得可调用名单。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-bd-model",
      "url": "https://github.com/baidubce/qianfan-cli/blob/0349d6ec8306c04e304ad549824b6e5e538b2ad7/skills/qianfan-models/SKILL.md",
      "resolvedUrl": "https://github.com/baidubce/qianfan-cli/blob/0349d6ec8306c04e304ad549824b6e5e538b2ad7/skills/qianfan-models/SKILL.md",
      "kind": "official-repository",
      "scope": "千帆 CLI 可绑定服务列表按账号可见范围生成，普通 API 服务目录不能作为编程套餐的权限清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "117295639ebb169ce89f424b3e1098509ec09e88a73092cead22b4ac4a06203a"
    },
    {
      "id": "v152-bd-models-api",
      "url": "https://cloud.baidu.com/doc/qianfan/s/1mh4sueis",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/1mh4sueis",
      "kind": "official-doc",
      "scope": "当前账号可用模型列表的查询契约，未列出已退役快照的历史上下文或输出。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "6a58634d52e193a3c6212156bdc15b430d6289bc5163a4651b425797b12b4425"
    },
    {
      "id": "v152-bd-newplan",
      "url": "https://cloud.baidu.com/doc/qianfan/s/Dmrabu8b6",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/Dmrabu8b6",
      "kind": "official-doc",
      "scope": "Token Plan 个人版的使用说明与计价，仅用于区分旧套餐和迁移后服务。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "f902c2d50c4fd18ded17bf04773441ffd0a4fc68854184153b3b35d536912fab"
    },
    {
      "id": "v152-bd-oldplan",
      "url": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/imlg0beiu",
      "kind": "official-doc",
      "scope": "旧版千帆 Coding Plan 固定可选项、控制台选型和订阅用量。实际订阅权限可能不同。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c179afde723bc81f3278b46697c149dafdd70574c9e1cfd1b6271d4e6da72dfd"
    },
    {
      "id": "v152-bd-renewal",
      "url": "https://cloud.baidu.com/doc/qianfan/s/amradgluf",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/amradgluf",
      "kind": "official-doc",
      "scope": "千帆官方迁移授权协议。用户迁移后适用新套餐条款，不能混用两个产品的权益表。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a2535e4212171da188b466f8b3e2a8b9645a5bf851e598d171734e7fb29b289f"
    },
    {
      "id": "v152-bd-report",
      "url": "https://cloud.baidu.com/doc/qianfan/s/Tmraddql4",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/Tmraddql4",
      "kind": "official-doc",
      "scope": "千帆 Coding Plan 升级与权益承接说明。有效期内旧订阅按原规则承接，迁移后改按 Token Plan 扣费。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "eb84cd3ccfb38e40f0c67e48b91ccf58e54c6a9461409b75264f831bc22d66e8"
    },
    {
      "id": "v152-bd-retired",
      "url": "https://cloud.baidu.com/doc/qianfan/s/zmh4stou3",
      "resolvedUrl": "https://cloud.baidu.com/doc/qianfan/s/zmh4stou3",
      "kind": "official-doc",
      "scope": "千帆预置服务退役台账。仅据此确认按量服务的精确退役日期，不推断订阅存量策略。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "73a280bd1dcc81f404d689ba7cc324671e2eeae6b083aa5174c451b27503b388"
    }
  ]
}
```
<!-- source-metadata:end -->
