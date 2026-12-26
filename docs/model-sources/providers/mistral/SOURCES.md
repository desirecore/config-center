# Mistral：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### mistral-models

- 入口：[mistral-models](https://docs.mistral.ai/models)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`mistral 官方入口；具体地域与接入面待该页面逐字段确认`。
### mistral-medium

- 入口：[mistral-medium](https://docs.mistral.ai/models/mistral-medium-3-5-26-04)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Mistral 原厂 Medium 3.5；USD 原价，窗口 256k 是简写`。
### mistral-small

- 入口：[mistral-small](https://docs.mistral.ai/models/mistral-small-4-0-26-03)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Mistral 原厂 Small 4；USD 原价，窗口 256k 是简写`。
### mistral-large

- 入口：[mistral-large](https://docs.mistral.ai/models/mistral-large-3-25-12)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Mistral 原厂 Large 3；USD 原价，窗口 256k 是简写`。

### codestral2508

- 入口：[codestral2508](https://docs.mistral.ai/models/codestral-25-08)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Mistral Codestral2508原厂页；USD每百万token标准价，128k简写。

## 已知边界与核验说明

官网确认 Medium 3.5、Small 4、Large 3 的名称、版本和价格；256k 是官网简写，262144 的精确换算仍列为未逐字段证明。匹配 family 已收窄，避免旧型号继承新规格；无法确认的 maxOutputTokens 不填。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-28 新型号核对

Large 4 为 Public Preview。原厂模型页仅写 1M，精确窗口和输出上限保持 unknown，不把 OpenRouter 的 1048576/262144 复制成原厂硬上限。标准 USD/M 1.36/4.18/0.14，发布后两周五折已结束。本仓原生接入只暴露 none，以使用普通字符串响应；high 的 thinking/text chunk 数组尚未做客户端账号验收，不能凭通用 Chat Completions 名称宣布适配完成。OpenRouter 由平台正规化响应，独立记录其托管限额。

### mistral-large4

- 入口：[mistral-large4](https://docs.mistral.ai/models/mistral-large)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://docs.mistral.ai/models/mistral-large。
- 适用范围：Mistral Large 4 Public Preview，正式 ID/兼容 ID、文字与图像输入、函数调用和 USD 标准原价；1M 仅为简写、未取得原厂精确窗口及输出上限。

### mistral-large4-reasoning

- 入口：[mistral-large4-reasoning](https://docs.mistral.ai/studio/conversations/reasoning)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://docs.mistral.ai/studio/conversations/reasoning。
- 适用范围：Mistral 原生 Chat Completions none/high 行为；high 返回 thinking/text chunk 数组，当前预置暂仅 none。

## 2026-12-26 增量核查

Mistral 5 Flash 和 Nano 于 12 月 17 日进入公开预览。原厂支持图文输入，当前仅登记共享规格及 OpenRouter 的独立接入。原厂思考内容块仍需客户端适配验证。Large 4 直连更新为 low、medium、high，停用不再接受的 none。预告退役但仍在服务的型号本批保留。

### m5-announcement-20261226

[m5-announcement-20261226](https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview) · 2026-12-26 · `fetched`

两款公开预览的名称与别名、图文输入、函数调用、结构化输出和公开费率。

### m5-flash-20261226

[m5-flash-20261226](https://docs.mistral.ai/models/mistral-5-flash) · 2026-12-26 · `fetched`

Mistral 5 Flash 的模型 ID、1M 窗口、1M 输入和 256K 输出。

### m5-nano-20261226

[m5-nano-20261226](https://docs.mistral.ai/models/mistral-5-nano) · 2026-12-26 · `fetched`

Mistral 5 Nano 的模型 ID、1M 窗口、1M 输入和 256K 输出。

### mistral-price-20261226

[mistral-price-20261226](https://docs.mistral.ai/inference/pricing) · 2026-12-26 · `fetched`

原厂全球 Standard 每百万 token 的美元价格。区域推理、优先级和批处理分别定价。

### large4-effort-20261226

[large4-effort-20261226](https://docs.mistral.ai/resources/release-notes/2026-10-29-mistral-large-4-reasoning-effort-update.md) · 2026-12-26 · `fetched`

Large 4 的 2026-10-29 变更。最低 low，默认 high，发送 none 会返回 HTTP 400。

### mistral-think-20261226

[mistral-think-20261226](https://docs.mistral.ai/inference/conversations/reasoning.md) · 2026-12-26 · `fetched`

Large 4 推理档位及流中思考内容块的结构。

### mistral-models-20261226

[mistral-models-20261226](https://docs.mistral.ai/models) · 2026-12-26 · `fetched`

原厂退役日历。Codestral 25.08 的 codestral-latest 将于 2026-12-31 退役，Medium 3.5 将于 2027-04-30 退役。

## 批次 150 增量核查

2026-12-26 复核原厂三款型号页，均取得正文。下列未来日期仅为本仓原厂直连接入的复核提醒。OpenRouter 等独立渠道按其服务合同判断，不由原厂日期自动下架。

### mistral-codestral-v150

[官方文档](https://docs.mistral.ai/models/codestral-25-08.md)。Codestral 25.08 的正式调用 ID、别名和退役日期。

### mistral-medium-v150

[官方文档](https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md)。Medium 3.5 的两个 API 标识与退役日期。

### mistral-large-v150

[官方文档](https://docs.mistral.ai/models/mistral-large-3-25-12.md)。Large 3 的原厂固定版本和退役日期，当前型号页未将 mistral-large-latest 列为别名。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### m-code-v151

[官方入口](https://docs.mistral.ai/models/codestral-25-08.md) · `fetched`。codestral-latest 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### m-large-v151

[官方入口](https://docs.mistral.ai/models/mistral-large-3-25-12.md) · `fetched`。Large 3 固定型号的原厂规格与别名，未列出 mistral-large-latest，不证明当前浮动映射。

### m-current-v151

[官方入口](https://docs.mistral.ai/models/mistral-large-4-0.md) · `fetched`。Mistral Large 4 固定名称及别名范围。未推定旧 latest 标识的解析结果。

### m-life-v151

[官方入口](https://docs.mistral.ai/inference/model-lifecycle.md) · `fetched`。Mistral 浮动别名和固定名称的生命周期规则。

### m-med-v151

[官方入口](https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md) · `fetched`。mistral-medium-3.5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### m-think-v151

[官方入口](https://docs.mistral.ai/inference/conversations/reasoning.md) · `fetched`。Mistral Medium 3.5 的原厂思考开关与片段格式。

### m-small-v151

[官方入口](https://docs.mistral.ai/models/mistral-small-4-0-26-03.md) · `fetched`。mistral-small-latest 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### m-json-v151

[官方示例](https://docs.mistral.ai/inference/conversations/structured-output/json-mode.md) · `fetched`。原厂 JSON 模式示例中的完整模型 ID，示例未给出别名指向、窗口或费率。

## 批次 152 复核

2026-12-26 逐条复核。本次同时检查型号页的 API model IDs 与 Aliases 两栏。前者明确列出 `mistral-large-latest`，足以修正上轮只按别名栏判断的结果。 GitHub 链接固定到本次读取的提交，摘要对文件原文计算。未进行付费调用。

### m4-alias-v152

[官方入口](https://docs.mistral.ai/models/mistral-large-4-0.md) · `fetched`。Large 4 官方型号页的 API model IDs 列明确包含 mistral-large-latest。列有 1M 窗口、图文输入、思考和直连美元价格。

### m-pricing-v152

[官方入口](https://docs.mistral.ai/inference/pricing.md) · `fetched`。Mistral 全球 Standard 价格表，区分输入、缓存读和输出，其他处理档位另计。

### m-model-index-v152

[官方入口](https://docs.mistral.ai/models.md) · `fetched`。官方目录将 mistral-large-4、mistral-large-4-0 和 mistral-large-latest 归为同一版本。

### m-tools-v152

[官方入口](https://docs.mistral.ai/inference/conversations/function-calling.md) · `fetched`。Function Calling 指南的支持矩阵将浮动调用名指向 Large 4，示例使用同一 ID。

### m-think-v152

[官方入口](https://docs.mistral.ai/inference/conversations/reasoning.md) · `fetched`。Large 4 始终推理，支持 low、medium、high，省略时默认 high。

### m3-pin-v152

[官方入口](https://docs.mistral.ai/models/mistral-large-3-25-12.md) · `fetched`。Large 3 固定 ID、别名、256K 窗口及 2027-04-30 退役计划。

### m-python-card-v152

[官方源码](https://github.com/mistralai/client-python/blob/b53a00c8156b802392f86d12474ba4d1b4a78f38/src/mistralai/client/models/basemodelcard.py) · `fetched`。Python SDK 通用模型卡以 aliases、max_context_length 表示服务端信息，类默认值不作为具体型号上限。

### m-account-v152

[官方入口](https://api.mistral.ai/v1/models/mistral-large-latest) · `unreadable`。无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。

## 2026-12-26 批次 157 来源复核

### m-chat-api-v157

Chat Completions 的 temperature 缺省取决于具体型号，接口建议区间不证明该型号的默认值。 [官方资料](https://docs.mistral.ai/api/endpoint/chat.md)

### m-small4-v157

Small 4 v26.03 原厂卡，含精确别名、GA、256K 规格简写及标准美元计价。 [官方资料](https://docs.mistral.ai/models/mistral-small-4-0-26-03.md)

## 2026-12-26 批次 158 复核

### mistral-m-medium-v158

Medium 3.5 原厂 ID、latest 别名、256K 窗口及 2027-04-30 退役。 [官方资料](https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md)

### mistral-m-small-card-v158

Small 4 原厂别名和 256K 上下文。 [官方资料](https://docs.mistral.ai/models/mistral-small-4-0-26-03.md)

## 2026-12-26 批次 159 复核

### mi-med-v159

Medium 3.5 的原厂 API 请求 ID、latest 别名与 2027-04-30 退役日期。 [官方资料](https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md)

## 2026-12-26 批次 160

### mistral-medium-eos-v160

[官方原文](https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md) · `fetched`。Medium 3.5 4 月 28 日上线，后于 10 月 31 日弃用，2027-04-30 退役。列出 API 主名和别名。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "mistral-models",
      "url": "https://docs.mistral.ai/models",
      "kind": "official-doc",
      "scope": "本轮读取 mistral 官方 mistral-models 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "df08b65bf8c3f26c8c1de0c194b0c82e77b7aa58af7428779fdbe8db33534deb",
      "resolvedUrl": "https://docs.mistral.ai/models"
    },
    {
      "id": "mistral-medium",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04",
      "kind": "official-doc",
      "scope": "本轮读取 mistral 官方 mistral-medium 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "e9ecf8fd0ceb99e755e164bed57be8b91cea7a544504b0f62bfeea0b1f41df07",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04"
    },
    {
      "id": "mistral-small",
      "url": "https://docs.mistral.ai/models/mistral-small-4-0-26-03",
      "kind": "official-doc",
      "scope": "本轮读取 mistral 官方 mistral-small 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "63ae9e27aaeab6923ef30f53daa7d623c97d6d903a90f028e26fe00cd7f83112",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-small-4-0-26-03"
    },
    {
      "id": "mistral-large",
      "url": "https://docs.mistral.ai/models/mistral-large-3-25-12",
      "kind": "official-doc",
      "scope": "本轮读取 mistral 官方 mistral-large 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "34293e7a12d40b4f1c8e31d7c9bd8cbb4f59c4b0db978728d332f1c1749b09e3",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-3-25-12"
    },
    {
      "id": "codestral2508",
      "url": "https://docs.mistral.ai/models/codestral-25-08",
      "kind": "official-doc",
      "scope": "Mistral Codestral2508原厂页；USD每百万token标准价，128k简写",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "3248f36c4eca93679cc8507daf04d24e07aa9d51a06c10f2feec9415a62687d5",
      "resolvedUrl": "https://docs.mistral.ai/models/codestral-25-08"
    },
    {
      "id": "mistral-large4",
      "url": "https://docs.mistral.ai/models/mistral-large",
      "kind": "official-doc",
      "scope": "Mistral Large 4 Public Preview，正式 ID/兼容 ID、文字与图像输入、函数调用和 USD 标准原价；1M 仅为简写、未取得原厂精确窗口及输出上限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "b207954f3bd02b010e3439ade44607fe90932390ab8c635b9a6759d13529c2bd",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large"
    },
    {
      "id": "mistral-large4-reasoning",
      "url": "https://docs.mistral.ai/studio/conversations/reasoning",
      "kind": "official-doc",
      "scope": "Mistral 原生 Chat Completions none/high 行为；high 返回 thinking/text chunk 数组，当前预置暂仅 none",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "88d396069aaf8f23c0f6b6bafc80f2c5e4ea72cd4efa21e766f43ccd60f20135",
      "resolvedUrl": "https://docs.mistral.ai/studio/conversations/reasoning"
    },
    {
      "id": "m5-announcement-20261226",
      "url": "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
      "kind": "official-announcement",
      "scope": "两款公开预览的名称与别名、图文输入、函数调用、结构化输出和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview",
      "contentSha256": "fd252adc588a2f2c2805220dbf1b6eb3aa1bc0765cedd58de02133929e349c57"
    },
    {
      "id": "m5-flash-20261226",
      "url": "https://docs.mistral.ai/models/mistral-5-flash",
      "kind": "official-doc",
      "scope": "Mistral 5 Flash 的模型 ID、1M 窗口、1M 输入和 256K 输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-5-flash",
      "contentSha256": "aedd45d38733a9a016590d060267a5f7de57ab59c0b50cbaead4392e0fa44ef5"
    },
    {
      "id": "m5-nano-20261226",
      "url": "https://docs.mistral.ai/models/mistral-5-nano",
      "kind": "official-doc",
      "scope": "Mistral 5 Nano 的模型 ID、1M 窗口、1M 输入和 256K 输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-5-nano",
      "contentSha256": "35ddae64efcf8de1e7b58e303e97cdbacb6cd7b35a6c9b11b66a9603491a787e"
    },
    {
      "id": "mistral-price-20261226",
      "url": "https://docs.mistral.ai/inference/pricing",
      "kind": "official-doc",
      "scope": "原厂全球 Standard 每百万 token 的美元价格。区域推理、优先级和批处理分别定价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/pricing",
      "contentSha256": "2981906e30295b1d9fcf85a0501a12aad263f096583f7d154639dd5917d827f3"
    },
    {
      "id": "large4-effort-20261226",
      "url": "https://docs.mistral.ai/resources/release-notes/2026-10-29-mistral-large-4-reasoning-effort-update.md",
      "kind": "official-announcement",
      "scope": "Large 4 的 2026-10-29 变更。最低 low，默认 high，发送 none 会返回 HTTP 400。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/resources/release-notes/2026-10-29-mistral-large-4-reasoning-effort-update.md",
      "contentSha256": "3cb1f05d176fcf96b57d9ef8d076a9efac9e35a20baf9fcb8da363fefc3e0f6d"
    },
    {
      "id": "mistral-think-20261226",
      "url": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "kind": "official-doc",
      "scope": "Large 4 推理档位及流中思考内容块的结构。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "contentSha256": "12ad7f21139d5429a883c1a7e4496993e44519b295d4e8e24d6702507637166e"
    },
    {
      "id": "mistral-models-20261226",
      "url": "https://docs.mistral.ai/models",
      "kind": "official-doc",
      "scope": "原厂退役日历。Codestral 25.08 的 codestral-latest 将于 2026-12-31 退役，Medium 3.5 将于 2027-04-30 退役。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models",
      "contentSha256": "2a7418777f5ecde4379d74cb970ec04b3c6357dfd44fc4e61f48fb7c5ed76724"
    },
    {
      "id": "mistral-codestral-v150",
      "url": "https://docs.mistral.ai/models/codestral-25-08.md",
      "kind": "official-doc",
      "scope": "Codestral 25.08 的正式调用 ID、别名和退役日期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "af9d4aa1e96d30338b4201f07f1b3036c34d7c5335f882b0c9d1517f0be6ac4a",
      "resolvedUrl": "https://docs.mistral.ai/models/codestral-25-08.md"
    },
    {
      "id": "mistral-medium-v150",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "kind": "official-doc",
      "scope": "Medium 3.5 的两个 API 标识与退役日期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f37c4563e8972ad7612a54ee0c021a29a1fc9c607a9beea7df1d3892a08ff8d3",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md"
    },
    {
      "id": "mistral-large-v150",
      "url": "https://docs.mistral.ai/models/mistral-large-3-25-12.md",
      "kind": "official-doc",
      "scope": "Large 3 的原厂固定版本和退役日期，当前型号页未将 mistral-large-latest 列为别名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "abb5c0dd7fb8025b85522a370a45ee384e1c470ba0d24f4811aedc7f2030d8d9",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-3-25-12.md"
    },
    {
      "id": "m-code-v151",
      "url": "https://docs.mistral.ai/models/codestral-25-08.md",
      "kind": "official-doc",
      "scope": "codestral-latest 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/codestral-25-08.md",
      "contentSha256": "af9d4aa1e96d30338b4201f07f1b3036c34d7c5335f882b0c9d1517f0be6ac4a"
    },
    {
      "id": "m-large-v151",
      "url": "https://docs.mistral.ai/models/mistral-large-3-25-12.md",
      "kind": "official-doc",
      "scope": "Large 3 固定型号的原厂规格与别名，未列出 mistral-large-latest，不证明当前浮动映射。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-3-25-12.md",
      "contentSha256": "abb5c0dd7fb8025b85522a370a45ee384e1c470ba0d24f4811aedc7f2030d8d9"
    },
    {
      "id": "m-current-v151",
      "url": "https://docs.mistral.ai/models/mistral-large-4-0.md",
      "kind": "official-doc",
      "scope": "Mistral Large 4 固定名称及别名范围。未推定旧 latest 标识的解析结果。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-4-0.md",
      "contentSha256": "78beecdef53cecd33075a873f609fcf996263aa1af9478c809dfb64c553dbd51"
    },
    {
      "id": "m-life-v151",
      "url": "https://docs.mistral.ai/inference/model-lifecycle.md",
      "kind": "official-doc",
      "scope": "Mistral 浮动别名和固定名称的生命周期规则。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/model-lifecycle.md",
      "contentSha256": "f3dee053c2f3d9e4e347abd64af66b3cd64e6e2731a76f3475b39cd9966cc6f0"
    },
    {
      "id": "m-med-v151",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "kind": "official-doc",
      "scope": "mistral-medium-3.5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "contentSha256": "f37c4563e8972ad7612a54ee0c021a29a1fc9c607a9beea7df1d3892a08ff8d3"
    },
    {
      "id": "m-think-v151",
      "url": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "kind": "official-doc",
      "scope": "Mistral Medium 3.5 的原厂思考开关与片段格式。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "contentSha256": "12ad7f21139d5429a883c1a7e4496993e44519b295d4e8e24d6702507637166e"
    },
    {
      "id": "m-small-v151",
      "url": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "kind": "official-doc",
      "scope": "mistral-small-latest 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "contentSha256": "495a49da8d29e78671a95085e32a9677611a88738ab4ee21144c18d770874dd0"
    },
    {
      "id": "m-json-v151",
      "url": "https://docs.mistral.ai/inference/conversations/structured-output/json-mode.md",
      "kind": "official-doc",
      "scope": "原厂 JSON 模式示例中的完整模型 ID，示例未给出别名指向、窗口或费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/conversations/structured-output/json-mode.md",
      "contentSha256": "f16482d5bbd0614b1d6759ac0cd120dedbdecd5cb15f753a2befd9f78fc5c9fb"
    },
    {
      "id": "m4-alias-v152",
      "url": "https://docs.mistral.ai/models/mistral-large-4-0.md",
      "kind": "official-doc",
      "scope": "Large 4 官方型号页的 API model IDs 列明确包含 mistral-large-latest。列有 1M 窗口、图文输入、思考和直连美元价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-4-0.md",
      "contentSha256": "78beecdef53cecd33075a873f609fcf996263aa1af9478c809dfb64c553dbd51"
    },
    {
      "id": "m-pricing-v152",
      "url": "https://docs.mistral.ai/inference/pricing.md",
      "kind": "official-doc",
      "scope": "Mistral 全球 Standard 价格表，区分输入、缓存读和输出，其他处理档位另计。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/pricing.md",
      "contentSha256": "4369bbbb434a1248c68b870121c7fe2fac47e5a211acfe68820a54e783ab159f"
    },
    {
      "id": "m-model-index-v152",
      "url": "https://docs.mistral.ai/models.md",
      "kind": "official-doc",
      "scope": "官方目录将 mistral-large-4、mistral-large-4-0 和 mistral-large-latest 归为同一版本。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models.md",
      "contentSha256": "6ae353d077b9a2812f702d94fa2a3afe71b2174499b5e2ca5762e30812374ce6"
    },
    {
      "id": "m-tools-v152",
      "url": "https://docs.mistral.ai/inference/conversations/function-calling.md",
      "kind": "official-doc",
      "scope": "Function Calling 指南的支持矩阵将浮动调用名指向 Large 4，示例使用同一 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/conversations/function-calling.md",
      "contentSha256": "78efb1fdd7c9ead77122f77ec4e638f47532e0fedc0c60e8bf94225a93472d59"
    },
    {
      "id": "m-think-v152",
      "url": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "kind": "official-doc",
      "scope": "Large 4 始终推理，支持 low、medium、high，省略时默认 high。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/inference/conversations/reasoning.md",
      "contentSha256": "12ad7f21139d5429a883c1a7e4496993e44519b295d4e8e24d6702507637166e"
    },
    {
      "id": "m3-pin-v152",
      "url": "https://docs.mistral.ai/models/mistral-large-3-25-12.md",
      "kind": "official-doc",
      "scope": "Large 3 固定 ID、别名、256K 窗口及 2027-04-30 退役计划。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-large-3-25-12.md",
      "contentSha256": "abb5c0dd7fb8025b85522a370a45ee384e1c470ba0d24f4811aedc7f2030d8d9"
    },
    {
      "id": "m-python-card-v152",
      "url": "https://github.com/mistralai/client-python/blob/b53a00c8156b802392f86d12474ba4d1b4a78f38/src/mistralai/client/models/basemodelcard.py",
      "kind": "official-repository",
      "scope": "Python SDK 通用模型卡以 aliases、max_context_length 表示服务端信息，类默认值不作为具体型号上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3e8a5f9469dbb24aadaa21deb96065e5835447073ed9b56398d38cb6c4a9f54d",
      "resolvedUrl": "https://github.com/mistralai/client-python/blob/b53a00c8156b802392f86d12474ba4d1b4a78f38/src/mistralai/client/models/basemodelcard.py"
    },
    {
      "id": "m-account-v152",
      "url": "https://api.mistral.ai/v1/models/mistral-large-latest",
      "kind": "official-api",
      "scope": "无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.mistral.ai/v1/models/mistral-large-latest"
    },
    {
      "id": "m-chat-api-v157",
      "url": "https://docs.mistral.ai/api/endpoint/chat.md",
      "resolvedUrl": "https://docs.mistral.ai/api/endpoint/chat.md",
      "kind": "official-doc",
      "scope": "Chat Completions 的 temperature 缺省取决于具体型号，接口建议区间不证明该型号的默认值。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8a135643788bd7e7e4f1564b1e3d312c081c807201b799ad88e9d1e14ead0d36"
    },
    {
      "id": "m-small4-v157",
      "url": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "kind": "official-doc",
      "scope": "Small 4 v26.03 原厂卡，含精确别名、GA、256K 规格简写及标准美元计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "495a49da8d29e78671a95085e32a9677611a88738ab4ee21144c18d770874dd0"
    },
    {
      "id": "mistral-m-medium-v158",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "kind": "official-doc",
      "scope": "Medium 3.5 原厂 ID、latest 别名、256K 窗口及 2027-04-30 退役。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f37c4563e8972ad7612a54ee0c021a29a1fc9c607a9beea7df1d3892a08ff8d3"
    },
    {
      "id": "mistral-m-small-card-v158",
      "url": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-small-4-0-26-03.md",
      "kind": "official-doc",
      "scope": "Small 4 原厂别名和 256K 上下文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "495a49da8d29e78671a95085e32a9677611a88738ab4ee21144c18d770874dd0"
    },
    {
      "id": "mi-med-v159",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "kind": "official-doc",
      "scope": "Medium 3.5 的原厂 API 请求 ID、latest 别名与 2027-04-30 退役日期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f37c4563e8972ad7612a54ee0c021a29a1fc9c607a9beea7df1d3892a08ff8d3"
    },
    {
      "id": "mistral-medium-eos-v160",
      "url": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "resolvedUrl": "https://docs.mistral.ai/models/mistral-medium-3-5-26-04.md",
      "kind": "official-announcement",
      "retrieval": "fetched",
      "scope": "Medium 3.5 4 月 28 日上线，后于 10 月 31 日弃用，2027-04-30 退役。列出 API 主名和别名。",
      "checkedAt": "2026-12-26",
      "contentSha256": "f37c4563e8972ad7612a54ee0c021a29a1fc9c607a9beea7df1d3892a08ff8d3"
    }
  ]
}
```
<!-- source-metadata:end -->
