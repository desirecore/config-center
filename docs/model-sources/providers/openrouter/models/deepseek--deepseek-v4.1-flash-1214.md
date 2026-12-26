# deepseek/deepseek-v4.1-flash-1214 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。采用各公开端点共同的保守窗口和输出预算，部分端点不支持强制工具。

核对 70 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。手动选择，不参与默认自动路由。平台也列出 none，本仓按共享推理档位收窄为 low、high、max。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"deepseek/deepseek-v4.1-flash-1214"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "DeepSeek V4.1 Flash 1214，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 524288,
  "maxOutputTokens": 32768,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.02,
  "outputPrice": 0.1,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "max",
        "high",
        "low"
      ],
      "defaultEffort": "high"
    },
    "forcedToolChoiceUnsupported": true,
    "cachedInputPrice": 0.018,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。采用各公开端点共同的保守窗口和输出预算，部分端点不支持强制工具。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek/deepseek-v4.1-flash-1214` | 524288 / 32768 | USD：0.02 / 0.1 | `modelName`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`inputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`outputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.cachedInputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`contextWindow`→[or-deepseek-deepseek-v4-1-flash-1214-20261226](../SOURCES.md#or-deepseek-deepseek-v4-1-flash-1214-20261226)、`maxOutputTokens`→[or-deepseek-deepseek-v4-1-flash-1214-20261226](../SOURCES.md#or-deepseek-deepseek-v4-1-flash-1214-20261226)、`extra.reasoning.defaultEffort`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.forcedToolChoiceUnsupported`→[or-deepseek-deepseek-v4-1-flash-1214-20261226](../SOURCES.md#or-deepseek-deepseek-v4-1-flash-1214-20261226) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-deepseek-deepseek-v4-1-flash-1214-20261226](../SOURCES.md#or-deepseek-deepseek-v4-1-flash-1214-20261226) | partial | `0092385788ad039cca1a70aff99924d1f03d02f0749cada271deab6044d3c9d8` |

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
