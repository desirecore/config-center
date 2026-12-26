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
    }
  ]
}
```
<!-- source-metadata:end -->
