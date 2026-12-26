# Cohere：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### cohere-models

- 入口：[cohere-models](https://docs.cohere.com/docs/models.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Cohere 原厂型号/规格目录；不证明所有接入面开放`。
### cohere-command

- 入口：[cohere-command](https://docs.cohere.com/docs/command-a-plus.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Cohere 原厂 Command A+；兼容 reasoning 档位另核`。
### cohere-embed

- 入口：[cohere-embed](https://docs.cohere.com/v2/docs/cohere-embed.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Cohere 原生多模态 Embed；兼容端点只核实文本 Embed`。
### cohere-compat

- 入口：[cohere-compat](https://docs.cohere.com/docs/compatibility-api.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Cohere /compatibility/v1；OpenAI 兼容 Chat/文本 Embed`。
### cohere-rerank

- 入口：[cohere-rerank](https://docs.cohere.com/docs/rerank.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Cohere 原生 Rerank；未接入当前兼容 Provider`。

### north-mini-doc

- 入口：[north-mini-doc](https://docs.cohere.com/docs/north-mini-code-1.0.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Cohere原厂North Mini Code独立说明；精确API ID见cohere-models型号表。

### north-translate-doc

- 入口：[north-translate-doc](https://docs.cohere.com/docs/north-small-translate-1.0.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Cohere原厂North Small Translate；代码示例明确API ID，16K为窗口简写。

## 已知边界与核验说明

当前兼容 API 支持 Embed 5 的文本 embeddings；原厂多模态 Embed 能力不等于兼容端点支持图片输入。Compatibility API 官网明确不支持 `dimensions` 参数，Provider 移除可选维度列表；默认输出维度保留为响应元数据，共享规格继续记录原生支持的多维度。A+ 的 compatibility reasoning_effort 仅 none/high。Rerank 4 只保留共享规格。单位简写 128k/64k 按该记录既有十进制值展示，官网未返回 token 单价，不填写。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### c-models-v151

[官方入口](https://docs.cohere.com/docs/models.md) · `fetched`。Cohere 当前型号、输入、上下文、最大输出与原生端点。窗口和输出为 k 简写时保守按十进制登记。

### c-compat-v151

[官方入口](https://docs.cohere.com/docs/compatibility-api.md) · `fetched`。OpenAI 兼容 API 的 Chat 协议与限制。未推定兼容端点有独立的更高额度。

### c-command-v151

[官方入口](https://docs.cohere.com/docs/command-a.md) · `fetched`。command-a-03-2025 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### c-rate-v151

[官方入口](https://docs.cohere.com/docs/how-does-cohere-pricing-work.md) · `fetched`。Cohere 生成模型按输入及输出 token 独立计价，实际结算请核对账户。

### c-a-cost-v151

[官方入口](https://cohere.com/blog/command-a) · `fetched`。Command A 发布时的 API 价格，不能证明当前兼容接入的账单。

### c-plus-v151

[官方入口](https://docs.cohere.com/docs/command-a-plus.md) · `fetched`。command-a-plus-05-2026 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### c-r7b-v151

[官方入口](https://docs.cohere.com/docs/command-r7b.md) · `fetched`。command-r7b-12-2024 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### c-pricing-v151

[官方入口](https://cohere.com/pricing) · `fetched`。公开价目表和部署费用。未从硬件或旧版 R+ 价格推算 Command R7B 当前费率。

### c-r7b-cost-v151

[官方入口](https://cohere.com/blog/command-r7b) → [实际地址](https://cohere.com/command) · `fetched`。原始发布地址已跳转到产品页，未从跳转后的正文核实当前单价。

### c-north-mini-v151

[官方入口](https://docs.cohere.com/docs/north-mini-code-1.0.md) · `fetched`。north-mini-code-1-0 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### c-north-small-v151

[官方入口](https://docs.cohere.com/docs/north-small-translate-1.0.md) · `fetched`。north-small-translate-1-0 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### c-rerank-v151

[官方入口](https://docs.cohere.com/docs/rerank.md) · `fetched`。原生 Rerank 模型的版本、输入和 API 边界，不能推定 Chat 兼容协议支持重排。

## 2026-12-26 批次 157 来源复核

### c-model-index-v157

原厂 API 官方目录列各型号、上下文与输出预算，独立列第三方部署。 [官方资料](https://docs.cohere.com/docs/models.md)

### c-embedding-v157

原生 Embed 模型目录，列出各版本精确 ID、128k 输入和向量维度。 [官方资料](https://docs.cohere.com/v2/docs/cohere-embed.md)

## 2026-12-26 批次 158 复核

### cohere-co-compat-v158

Cohere OpenAI 兼容接口的 Chat Completions 和 Embeddings 支持字段。 [官方资料](https://docs.cohere.com/docs/compatibility-api.md)

### cohere-co-chat-v158

原生 Chat V2 参考，采样默认值的适用范围。 [官方资料](https://docs.cohere.com/v2/reference/chat.md)

### cohere-co-price2-v158

Cohere API 的 Chat 和 Embed 计费单位，正式和试用权限有差异。 [官方资料](https://docs.cohere.com/docs/how-does-cohere-pricing-work.md)

### cohere-co-models-v158

Cohere 官方模型目录，分别列出接口与部署。 [官方资料](https://docs.cohere.com/docs/models.md)

### cohere-co-a-live-v158

Command A 正式卡列 Chat Completions 接入及公开美元费率。 [官方资料](https://docs.cohere.com/docs/command-a)

### cohere-co-r7-live-v158

Command R7B 正式卡列 Chat Completions 接入及公开美元费率。 [官方资料](https://docs.cohere.com/docs/command-r7b)

### cohere-co-embed-v158

Embed 4 及其他原生嵌入型号目录，列窗口和维度。 [官方资料](https://docs.cohere.com/docs/cohere-embed.md)

## 2026-12-26 批次 159 复核

### co-mini-v159

North Mini Code 的精确原厂 ID 使用点号 1.0。 [官方资料](https://docs.cohere.com/v1/docs/north-mini-code-1.0)

### co-small-v159

North Small Translate 发布公告的精确原厂 ID 使用点号 1.0。 [官方资料](https://docs.cohere.com/changelog/north-small-translate-1-0)

### co-models-v159

Cohere North 系列原厂请求 ID、Live 状态、窗口和评测权限。 [官方资料](https://docs.cohere.com/docs/models)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "cohere",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "cohere-models",
      "url": "https://docs.cohere.com/docs/models.md",
      "kind": "official-doc",
      "scope": "本轮读取 cohere 官方 cohere-models 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "ada3af943113fdaaaada15b61d7b537f9ec2e340ca51adba6bfab852933dd8f1",
      "resolvedUrl": "https://docs.cohere.com/docs/models.md"
    },
    {
      "id": "cohere-command",
      "url": "https://docs.cohere.com/docs/command-a-plus.md",
      "kind": "official-doc",
      "scope": "本轮读取 cohere 官方 cohere-command 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "b1156c3b9e2229046dc672aa2dc44de3b41aaab5de8bbe26e4dab85d11546c9b",
      "resolvedUrl": "https://docs.cohere.com/docs/command-a-plus.md"
    },
    {
      "id": "cohere-embed",
      "url": "https://docs.cohere.com/v2/docs/cohere-embed.md",
      "kind": "official-doc",
      "scope": "本轮读取 cohere 官方 cohere-embed 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f5fc5abd4a5891a635069c8767a4570464310db33dbb9dc1ba68ee048b45fa90",
      "resolvedUrl": "https://docs.cohere.com/v2/docs/cohere-embed.md"
    },
    {
      "id": "cohere-compat",
      "url": "https://docs.cohere.com/docs/compatibility-api.md",
      "kind": "official-doc",
      "scope": "本轮读取 cohere 官方 cohere-compat 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "351a667d388039ee2724fae229b1cb6653ede0d41e6175d36cda76b483a1b07d",
      "resolvedUrl": "https://docs.cohere.com/docs/compatibility-api.md"
    },
    {
      "id": "cohere-rerank",
      "url": "https://docs.cohere.com/docs/rerank.md",
      "kind": "official-doc",
      "scope": "本轮读取 cohere 官方 cohere-rerank 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f3118586467d700939f82151110632e8271cc50fbadcf9a2943fcc1a333d82c0",
      "resolvedUrl": "https://docs.cohere.com/docs/rerank.md"
    },
    {
      "id": "north-mini-doc",
      "url": "https://docs.cohere.com/docs/north-mini-code-1.0.md",
      "kind": "official-doc",
      "scope": "Cohere原厂North Mini Code独立说明；精确API ID见cohere-models型号表",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "22a6ee1c7ce4a2339066f4ade915836c5e464252dfa15c1cc01a1aeeedfe57d4",
      "resolvedUrl": "https://docs.cohere.com/docs/north-mini-code-1.0.md"
    },
    {
      "id": "north-translate-doc",
      "url": "https://docs.cohere.com/docs/north-small-translate-1.0.md",
      "kind": "official-doc",
      "scope": "Cohere原厂North Small Translate；代码示例明确API ID，16K为窗口简写",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "3104fc5e8efbc7f218ecf70b7202985b9ba9ca9c2aa7979d8a38dc05198694c4",
      "resolvedUrl": "https://docs.cohere.com/docs/north-small-translate-1.0.md"
    },
    {
      "id": "c-models-v151",
      "url": "https://docs.cohere.com/docs/models.md",
      "kind": "official-doc",
      "scope": "Cohere 当前型号、输入、上下文、最大输出与原生端点。窗口和输出为 k 简写时保守按十进制登记。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/models.md",
      "contentSha256": "8d429cf4ea006694804d88ab1261c4c6db66a1beb878019530d6b9eb922f814c"
    },
    {
      "id": "c-compat-v151",
      "url": "https://docs.cohere.com/docs/compatibility-api.md",
      "kind": "official-doc",
      "scope": "OpenAI 兼容 API 的 Chat 协议与限制。未推定兼容端点有独立的更高额度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/compatibility-api.md",
      "contentSha256": "acba5639b657c0b9ecb99eb95d05937d2084de3cc0695ea719573814fea1135d"
    },
    {
      "id": "c-command-v151",
      "url": "https://docs.cohere.com/docs/command-a.md",
      "kind": "official-doc",
      "scope": "command-a-03-2025 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/command-a.md",
      "contentSha256": "1013ea88591ba31fbd97f6f67cfce7cb74b9cdb346a674fa23c7c44ec4f0895e"
    },
    {
      "id": "c-rate-v151",
      "url": "https://docs.cohere.com/docs/how-does-cohere-pricing-work.md",
      "kind": "official-doc",
      "scope": "Cohere 生成模型按输入及输出 token 独立计价，实际结算请核对账户。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/how-does-cohere-pricing-work.md",
      "contentSha256": "cea1e077f141784ea2203b9dafa1b76399d3c3fdfbcfd214d5122448ecaa7454"
    },
    {
      "id": "c-a-cost-v151",
      "url": "https://cohere.com/blog/command-a",
      "kind": "official-doc",
      "scope": "Command A 发布时的 API 价格，不能证明当前兼容接入的账单。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cohere.com/blog/command-a",
      "contentSha256": "f842d3c4fb34c927d026ea7d023665e84f80dfbafca14143e830e58fb46d2568"
    },
    {
      "id": "c-plus-v151",
      "url": "https://docs.cohere.com/docs/command-a-plus.md",
      "kind": "official-doc",
      "scope": "command-a-plus-05-2026 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/command-a-plus.md",
      "contentSha256": "42f400f11cab679e9fc0e5f5894043c34f11f58de401ad9b855ea0adbf45bb86"
    },
    {
      "id": "c-r7b-v151",
      "url": "https://docs.cohere.com/docs/command-r7b.md",
      "kind": "official-doc",
      "scope": "command-r7b-12-2024 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/command-r7b.md",
      "contentSha256": "d63238ef72524c8b6afbd10e603ee6e0e381d383442e0feb8740aafcd6c69798"
    },
    {
      "id": "c-pricing-v151",
      "url": "https://cohere.com/pricing",
      "kind": "official-doc",
      "scope": "公开价目表和部署费用。未从硬件或旧版 R+ 价格推算 Command R7B 当前费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cohere.com/pricing",
      "contentSha256": "b8d2c7c9b3f08e556e1531b0f4195216776d8e36097f8fc5ebd3228dadaf9199"
    },
    {
      "id": "c-r7b-cost-v151",
      "url": "https://cohere.com/blog/command-r7b",
      "kind": "official-doc",
      "scope": "原始发布地址已跳转到产品页，未从跳转后的正文核实当前单价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cohere.com/command",
      "contentSha256": "41b8c4df236302cddba913f925edb604c1a893b0a6185843990935bfe0c4c67a"
    },
    {
      "id": "c-north-mini-v151",
      "url": "https://docs.cohere.com/docs/north-mini-code-1.0.md",
      "kind": "official-doc",
      "scope": "north-mini-code-1-0 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/north-mini-code-1.0.md",
      "contentSha256": "66cee226de9633607f7b9c341732a650509940b85f85952b19d10335f75ba7b3"
    },
    {
      "id": "c-north-small-v151",
      "url": "https://docs.cohere.com/docs/north-small-translate-1.0.md",
      "kind": "official-doc",
      "scope": "north-small-translate-1-0 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/north-small-translate-1.0.md",
      "contentSha256": "f712445a19ccc633bc1fc5c6e492e2fd02c1d87b9bc87ff39940509dd94f1655"
    },
    {
      "id": "c-rerank-v151",
      "url": "https://docs.cohere.com/docs/rerank.md",
      "kind": "official-doc",
      "scope": "原生 Rerank 模型的版本、输入和 API 边界，不能推定 Chat 兼容协议支持重排。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.cohere.com/docs/rerank.md",
      "contentSha256": "a58806502fc7cecd3d915270515fa293952ca4237494e60ca62891b07fc57024"
    },
    {
      "id": "c-model-index-v157",
      "url": "https://docs.cohere.com/docs/models.md",
      "resolvedUrl": "https://docs.cohere.com/docs/models.md",
      "kind": "official-doc",
      "scope": "原厂 API 官方目录列各型号、上下文与输出预算，独立列第三方部署。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8d429cf4ea006694804d88ab1261c4c6db66a1beb878019530d6b9eb922f814c"
    },
    {
      "id": "c-embedding-v157",
      "url": "https://docs.cohere.com/v2/docs/cohere-embed.md",
      "resolvedUrl": "https://docs.cohere.com/v2/docs/cohere-embed.md",
      "kind": "official-doc",
      "scope": "原生 Embed 模型目录，列出各版本精确 ID、128k 输入和向量维度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "039bd8f54951d8465b18c7cd012929d8baf539125e9263b6af3c3fd9b615e253"
    },
    {
      "id": "cohere-co-compat-v158",
      "url": "https://docs.cohere.com/docs/compatibility-api.md",
      "resolvedUrl": "https://docs.cohere.com/docs/compatibility-api.md",
      "kind": "official-doc",
      "scope": "Cohere OpenAI 兼容接口的 Chat Completions 和 Embeddings 支持字段。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "acba5639b657c0b9ecb99eb95d05937d2084de3cc0695ea719573814fea1135d"
    },
    {
      "id": "cohere-co-chat-v158",
      "url": "https://docs.cohere.com/v2/reference/chat.md",
      "resolvedUrl": "https://docs.cohere.com/v2/reference/chat.md",
      "kind": "official-doc",
      "scope": "原生 Chat V2 参考，采样默认值的适用范围。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e41b4d2a2a3aee02c56ac969da5dd4e3489fb09960136fa64d39cbb871fbc891"
    },
    {
      "id": "cohere-co-price2-v158",
      "url": "https://docs.cohere.com/docs/how-does-cohere-pricing-work.md",
      "resolvedUrl": "https://docs.cohere.com/docs/how-does-cohere-pricing-work.md",
      "kind": "official-doc",
      "scope": "Cohere API 的 Chat 和 Embed 计费单位，正式和试用权限有差异。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cea1e077f141784ea2203b9dafa1b76399d3c3fdfbcfd214d5122448ecaa7454"
    },
    {
      "id": "cohere-co-models-v158",
      "url": "https://docs.cohere.com/docs/models.md",
      "resolvedUrl": "https://docs.cohere.com/docs/models.md",
      "kind": "official-doc",
      "scope": "Cohere 官方模型目录，分别列出接口与部署。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8d429cf4ea006694804d88ab1261c4c6db66a1beb878019530d6b9eb922f814c"
    },
    {
      "id": "cohere-co-a-live-v158",
      "url": "https://docs.cohere.com/docs/command-a",
      "resolvedUrl": "https://docs.cohere.com/docs/command-a",
      "kind": "official-doc",
      "scope": "Command A 正式卡列 Chat Completions 接入及公开美元费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f11c11421aa0a8c93a8b8402b53ea6ff8444eb52852b6fb1250c5008c9200b52"
    },
    {
      "id": "cohere-co-r7-live-v158",
      "url": "https://docs.cohere.com/docs/command-r7b",
      "resolvedUrl": "https://docs.cohere.com/docs/command-r7b",
      "kind": "official-doc",
      "scope": "Command R7B 正式卡列 Chat Completions 接入及公开美元费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a7add407e7ef3e76b8d19d04923ca0490439a08c4ee225cd7888d68712d11af0"
    },
    {
      "id": "cohere-co-embed-v158",
      "url": "https://docs.cohere.com/docs/cohere-embed.md",
      "resolvedUrl": "https://docs.cohere.com/docs/cohere-embed.md",
      "kind": "official-doc",
      "scope": "Embed 4 及其他原生嵌入型号目录，列窗口和维度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "aaef56dac811c725cc74c1118d88b9e3315a83a463e1a9d9c70d6bc9e7594a5a"
    },
    {
      "id": "co-mini-v159",
      "url": "https://docs.cohere.com/v1/docs/north-mini-code-1.0",
      "resolvedUrl": "https://docs.cohere.com/v1/docs/north-mini-code-1.0",
      "kind": "official-doc",
      "scope": "North Mini Code 的精确原厂 ID 使用点号 1.0。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "40d4981243998bd7e5f31396c49767bfb41898accb7b0227e81f51657a8fd3fa"
    },
    {
      "id": "co-small-v159",
      "url": "https://docs.cohere.com/changelog/north-small-translate-1-0",
      "resolvedUrl": "https://docs.cohere.com/changelog/north-small-translate-1-0",
      "kind": "official-doc",
      "scope": "North Small Translate 发布公告的精确原厂 ID 使用点号 1.0。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f64057cfc2d3c4a0c9f6bcadd7187d93f38249a1d514410c5391d761a3a1254b"
    },
    {
      "id": "co-models-v159",
      "url": "https://docs.cohere.com/docs/models",
      "resolvedUrl": "https://docs.cohere.com/docs/models",
      "kind": "official-doc",
      "scope": "Cohere North 系列原厂请求 ID、Live 状态、窗口和评测权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "45d9b65d40df049e1269e22dc1dd4db0effb8f3ed5717ba2f5c097fa03142042"
    }
  ]
}
```
<!-- source-metadata:end -->
