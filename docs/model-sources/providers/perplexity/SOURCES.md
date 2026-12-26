# Perplexity：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### perplexity

- 入口：[perplexity](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`perplexity 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

官网迁移文档确认平台正在转向 Agent API；旧 Sonar 型号规格与当前账号可调用性必须独立核对，不能只修改 model 字符串。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### p-mark-v151

[官方入口](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md) · `fetched`。2026-09-27 起同步、流式逐步改写到 Agent API，异步不再支持。

### p-how-v151

[官方入口](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md) · `fetched`。旧 Sonar Chat Completions 与 Agent API 的请求协议和逐个型号迁移表。新入口不接受原 ID。

### p-price-v151

[官方入口](https://docs.perplexity.ai/docs/getting-started/pricing) · `fetched`。现行 Agent API、工具和检索费率不能直接替代旧 Chat 入口报价。

## 批次 152 复核

2026-12-26 逐条复核。OpenAPI 的请求校验上限与每个 Sonar 型号的可用输出不同。仅复核旧 Chat Completions，未把 Agent API 的预设与计价倒推到旧型号。 GitHub 链接固定到本次读取的提交，摘要对文件原文计算。未进行付费调用。

### p-openapi-v152

[官方入口](https://docs.perplexity.ai/openapi.json) · `fetched`。公开 OpenAPI 中 /v1/sonar 引用 ApiChatCompletionsRequest。列出的 max_tokens 是请求值范围，未给出分型号上限。

### p-python-v152

[官方源码](https://github.com/perplexityai/perplexity-py/blob/d8a5a5cd092f7799bb3db60722e967f35349cbff/src/perplexity/generated/api.py) · `fetched`。Python SDK 的 Chat Completions 客户端使用 /chat/completions，max_tokens 与 reasoning_effort 为调用参数。

### p-node-v152

[官方源码](https://github.com/perplexityai/perplexity-node/blob/da7d167044200a39cbd3a971f76aeb5d2a790b0e/src/generated/api.ts) · `fetched`。Node SDK 的 Chat Completions 客户端保留兼容路径和独立的请求参数定义。

### p-migration-v152

[官方源码](https://github.com/perplexityai/api-platform-developers/blob/086a69856928ecf2aa404ca015f40db7b6af428a/skills/migrate-sonar-to-agent-api/references/models-and-presets.md) · `fetched`。官方迁移参考按旧标识提供迁移起点。替代预设或 Agent 模型的参数不等同于旧接口。

### p-mapping-v152

[官方入口](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md) · `fetched`。当前官方迁移指南说明 /chat/completions 与 /v1/sonar 使用同一路由，迁移到 Agent API 须转换请求。

### p-release-v152

[官方入口](https://docs.perplexity.ai/docs/resources/changelog.md) · `fetched`。官方更新日志明确 sonar-reasoning-pro 的多步推理与搜索能力。Pro Search 是独立搜索功能。

### p-account-v152

[官方入口](https://api.perplexity.ai/v1/models) · `unreadable`。无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。

## 2026-12-26 批次 154 复核

重读[兼容路由说明](#p-mark-v151)、[请求迁移表](#p-mapping-v152)、[产品变更日志](#p-release-v152)和[OpenAPI](#p-openapi-v152)。三个 Chat 标识都支持内置网页检索。联网与引用能力不表示允许调用方提供自定义工具。Sonar Pro 的多步推理对应独立的 Pro Search 功能。旧 sonar-reasoning 不可再用，sonar-deep-research 有独立的请求名，均不应匹配这些预设。

### p-chat-ids-v154

[官方入口](https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md) · `fetched`。官方集成指南的 Available Models 明列三个兼容 ID 和同步 Chat 端点，Use Cases 说明联网查询及可追溯的来源链接。仅据此核对 Perplexity 服务能力，不继承第三方客户端的工具权限。

### p-baselines-v154

[官方入口](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/benchmarks.md) · `fetched`。旧 Sonar 与 Agent API 的基准测试区分历史模型与新入口。测试集平均成本不等于账号费率。

### p-price-v154

[官方入口](https://docs.perplexity.ai/docs/getting-started/pricing.md) · `fetched`。官方现行价目按具体 API、模型和工具计费，未给出三个旧 Chat ID 转发后的固定报价。

## 批次 157 官方参数复核

### p-redispatch-v157

[官方来源](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md)。Sonar 旧版请求兼容与 Agent API 的模型对应。同步和流式转派，异步已停止。

### p-current-prices-v157

[官方来源](https://docs.perplexity.ai/docs/getting-started/pricing.md)。Perplexity 当前 Orchestrator 与 Agent API 的计费表，不能外推到旧 Sonar 兼容路由。

### p-chat-compatible-v157

[官方来源](https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md)。兼容集成仍列出 Sonar Chat Completions 的精确同步请求 ID。

## 批次 158 证据缺口复核

### p-compat-route-v158

[官方来源](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md)。旧 Sonar 同步与流式 Chat 请求继续转写至 Agent API，官方迁移表并非兼容 ID 的稳定窗口、输出或价格合同。

## 2026-12-26 批次 159

### p-sonar-edge-v159

[官方原文](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md) · `fetched`。Edge 与官方 Markdown 均确认同步及流式 Chat 继续兼容，异步停止。

### p-sonar-mapping-v159

[官方原文](https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md) · `fetched`。新 Agent API model 或 effort 的对应表，兼容 Chat 请求限额单独核验。

### p-prices-v159

[官方原文](https://docs.perplexity.ai/docs/getting-started/pricing.md) · `fetched`。公开 Agent 模型和工具费用。三个兼容 Chat 请求名没有独立报价表。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "perplexity",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "perplexity",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview",
      "kind": "official-doc",
      "scope": "perplexity 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "ec4e1d1fcf5c9bb7f4f18450e05be0c9f2fdec218b348da140f10b03d37bc1a6",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview"
    },
    {
      "id": "p-mark-v151",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "kind": "official-doc",
      "scope": "2026-09-27 起同步、流式逐步改写到 Agent API，异步不再支持。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "contentSha256": "0d69d139473c27a675e7eaab62a2efc02b9ff1c02a84d16eb22010f125b92395"
    },
    {
      "id": "p-how-v151",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "kind": "official-doc",
      "scope": "旧 Sonar Chat Completions 与 Agent API 的请求协议和逐个型号迁移表。新入口不接受原 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "contentSha256": "d01b41d20f24e4573e75e87a6a92c4c19a9929f6f0725dfc0af864ad6b67d47b"
    },
    {
      "id": "p-price-v151",
      "url": "https://docs.perplexity.ai/docs/getting-started/pricing",
      "kind": "official-doc",
      "scope": "现行 Agent API、工具和检索费率不能直接替代旧 Chat 入口报价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/pricing",
      "contentSha256": "7f07b2c02a8728b4862ff7f76ddc085b9225790cc821fe66636cca9bd8e1292f"
    },
    {
      "id": "p-openapi-v152",
      "url": "https://docs.perplexity.ai/openapi.json",
      "kind": "official-api",
      "scope": "公开 OpenAPI 中 /v1/sonar 引用 ApiChatCompletionsRequest。列出的 max_tokens 是请求值范围，未给出分型号上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/openapi.json",
      "contentSha256": "0a5264ac249a68357a3793144478e4095888d50b46c3a276e02d0020e62cc53b"
    },
    {
      "id": "p-python-v152",
      "url": "https://github.com/perplexityai/perplexity-py/blob/d8a5a5cd092f7799bb3db60722e967f35349cbff/src/perplexity/generated/api.py",
      "kind": "official-repository",
      "scope": "Python SDK 的 Chat Completions 客户端使用 /chat/completions，max_tokens 与 reasoning_effort 为调用参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e8000e2d63d6e479146ff0acd5a69a9f6ca3a19519a7969d9297c167e3f1a795",
      "resolvedUrl": "https://github.com/perplexityai/perplexity-py/blob/d8a5a5cd092f7799bb3db60722e967f35349cbff/src/perplexity/generated/api.py"
    },
    {
      "id": "p-node-v152",
      "url": "https://github.com/perplexityai/perplexity-node/blob/da7d167044200a39cbd3a971f76aeb5d2a790b0e/src/generated/api.ts",
      "kind": "official-repository",
      "scope": "Node SDK 的 Chat Completions 客户端保留兼容路径和独立的请求参数定义。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "162e7ac31cc7333b23508ba29a8af408c2c3b25475bbf708833625b38d9d7426",
      "resolvedUrl": "https://github.com/perplexityai/perplexity-node/blob/da7d167044200a39cbd3a971f76aeb5d2a790b0e/src/generated/api.ts"
    },
    {
      "id": "p-migration-v152",
      "url": "https://github.com/perplexityai/api-platform-developers/blob/086a69856928ecf2aa404ca015f40db7b6af428a/skills/migrate-sonar-to-agent-api/references/models-and-presets.md",
      "kind": "official-repository",
      "scope": "官方迁移参考按旧标识提供迁移起点。替代预设或 Agent 模型的参数不等同于旧接口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "21e03ca263f5ada37eacbbfa71b91fc616d47575e53e784895495a6da388330f",
      "resolvedUrl": "https://github.com/perplexityai/api-platform-developers/blob/086a69856928ecf2aa404ca015f40db7b6af428a/skills/migrate-sonar-to-agent-api/references/models-and-presets.md"
    },
    {
      "id": "p-mapping-v152",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "kind": "official-doc",
      "scope": "当前官方迁移指南说明 /chat/completions 与 /v1/sonar 使用同一路由，迁移到 Agent API 须转换请求。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "contentSha256": "d01b41d20f24e4573e75e87a6a92c4c19a9929f6f0725dfc0af864ad6b67d47b"
    },
    {
      "id": "p-release-v152",
      "url": "https://docs.perplexity.ai/docs/resources/changelog.md",
      "kind": "official-doc",
      "scope": "官方更新日志明确 sonar-reasoning-pro 的多步推理与搜索能力。Pro Search 是独立搜索功能。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/resources/changelog.md",
      "contentSha256": "64ab17d029f39dffa228d7ed4d6b33522e48d6c86213e63da351f5319d837684"
    },
    {
      "id": "p-account-v152",
      "url": "https://api.perplexity.ai/v1/models",
      "kind": "official-api",
      "scope": "无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.perplexity.ai/v1/models"
    },
    {
      "id": "p-chat-ids-v154",
      "url": "https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md",
      "kind": "official-doc",
      "scope": "官方集成指南的 Available Models 明列三个兼容 ID 和同步 Chat 端点，Use Cases 说明联网查询及可追溯的来源链接。仅据此核对 Perplexity 服务能力，不继承第三方客户端的工具权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0bd2443584b53cca3127f04b18652cf6bde0916680ca07a8987bc12ab71b9e9f"
    },
    {
      "id": "p-baselines-v154",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/benchmarks.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/benchmarks.md",
      "kind": "official-doc",
      "scope": "旧 Sonar 与 Agent API 的基准测试区分历史模型与新入口。测试集平均成本不等于账号费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5acb5e8ef31a99860e86ab0b551274c555255f4f6704e128345e8a8061770852"
    },
    {
      "id": "p-price-v154",
      "url": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "kind": "official-doc",
      "scope": "官方现行价目按具体 API、模型和工具计费，未给出三个旧 Chat ID 转发后的固定报价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8740682374b7539ae6b0d38cdd8093d68df74754ca2e90a312061d8c13a90386"
    },
    {
      "id": "p-redispatch-v157",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "kind": "official-doc",
      "scope": "Sonar 旧版请求兼容与 Agent API 的模型对应。同步和流式转派，异步已停止。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "contentSha256": "0d69d139473c27a675e7eaab62a2efc02b9ff1c02a84d16eb22010f125b92395"
    },
    {
      "id": "p-current-prices-v157",
      "url": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "kind": "official-doc",
      "scope": "Perplexity 当前 Orchestrator 与 Agent API 的计费表，不能外推到旧 Sonar 兼容路由。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "contentSha256": "8740682374b7539ae6b0d38cdd8093d68df74754ca2e90a312061d8c13a90386"
    },
    {
      "id": "p-chat-compatible-v157",
      "url": "https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md",
      "kind": "official-doc",
      "scope": "兼容集成仍列出 Sonar Chat Completions 的精确同步请求 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/integrations/anythingllm.md",
      "contentSha256": "0bd2443584b53cca3127f04b18652cf6bde0916680ca07a8987bc12ab71b9e9f"
    },
    {
      "id": "p-compat-route-v158",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "kind": "official-doc",
      "scope": "旧 Sonar 同步与流式 Chat 请求继续转写至 Agent API，官方迁移表并非兼容 ID 的稳定窗口、输出或价格合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0d69d139473c27a675e7eaab62a2efc02b9ff1c02a84d16eb22010f125b92395"
    },
    {
      "id": "p-sonar-edge-v159",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/overview.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "Edge 与官方 Markdown 均确认同步及流式 Chat 继续兼容，异步停止。",
      "checkedAt": "2026-12-26",
      "contentSha256": "0d69d139473c27a675e7eaab62a2efc02b9ff1c02a84d16eb22010f125b92395"
    },
    {
      "id": "p-sonar-mapping-v159",
      "url": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/agent-api/migrate-from-sonar/how-to.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "新 Agent API model 或 effort 的对应表，兼容 Chat 请求限额单独核验。",
      "checkedAt": "2026-12-26",
      "contentSha256": "d01b41d20f24e4573e75e87a6a92c4c19a9929f6f0725dfc0af864ad6b67d47b"
    },
    {
      "id": "p-prices-v159",
      "url": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "resolvedUrl": "https://docs.perplexity.ai/docs/getting-started/pricing.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "公开 Agent 模型和工具费用。三个兼容 Chat 请求名没有独立报价表。",
      "checkedAt": "2026-12-26",
      "contentSha256": "8740682374b7539ae6b0d38cdd8093d68df74754ca2e90a312061d8c13a90386"
    }
  ]
}
```
<!-- source-metadata:end -->
