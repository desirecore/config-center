# mistralai/mistral-5-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。当前路由含折扣，端点标记 discount=0.5。

核对 2 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。手动选择，不参与默认自动路由。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"mistralai/mistral-5-flash"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Mistral 5 Flash，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 1048576,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.084,
  "outputPrice": 0.24,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "max",
        "high",
        "low"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.01,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。当前路由含折扣，端点标记 discount=0.5。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistralai/mistral-5-flash` | 1048576 / 262144 | USD：0.084 / 0.24 | `modelName`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`inputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`outputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.cachedInputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`contextWindow`→[or-mistralai-mistral-5-flash-20261226](../SOURCES.md#or-mistralai-mistral-5-flash-20261226)、`maxOutputTokens`→[or-mistralai-mistral-5-flash-20261226](../SOURCES.md#or-mistralai-mistral-5-flash-20261226)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[or-models-20261226](../SOURCES.md#or-models-20261226) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-mistralai-mistral-5-flash-20261226](../SOURCES.md#or-mistralai-mistral-5-flash-20261226) | partial | `6f619c9266b109fb6457910ace24b302420b37c6fb4eca69db704cdea086ee50` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
