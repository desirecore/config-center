# anthropic/claude-sonnet-5.6 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。缓存写入按 5 分钟计，1 小时为 4。

核对 5 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。手动选择，不参与默认自动路由。通过 Chat Completions 调用，保留完整 reasoning_details。已离线检查同一模型的工具消息转换，前缀改写和真实签名未实测。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-anthropic-claude-sonnet-5-6](../SOURCES.md#or-v157-anthropic-claude-sonnet-5-6)

## 批次 158 复核

**`compute/providers/openrouter.json`** 模型目录及 5 条公开端点均未列 temperature 和 top_p。本仓在此接入省略这两项，让路由遵循上游默认值；后续新增端点需再核。 [or-route-v158-anthropic-claude-sonnet-5-6](../SOURCES.md#or-route-v158-anthropic-claude-sonnet-5-6)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"anthropic/claude-sonnet-5.6"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Claude Sonnet 5.6，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 2,
  "outputPrice": 10,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "max",
        "xhigh",
        "high",
        "medium",
        "low"
      ],
      "defaultEffort": "medium"
    },
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "forcedToolChoiceUnsupported": true,
    "cachedInputPrice": 0.1,
    "cacheWritePrice": 2.5,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。缓存写入按 5 分钟计，1 小时为 4。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `anthropic/claude-sonnet-5.6` | 1000000 / 128000 | USD：2 / 10 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cacheWritePrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-anthropic-claude-sonnet-5-6](../SOURCES.md#or-v157-anthropic-claude-sonnet-5-6)、`maxOutputTokens`→[or-v157-anthropic-claude-sonnet-5-6](../SOURCES.md#or-v157-anthropic-claude-sonnet-5-6)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.forcedToolChoiceUnsupported`→[or-anthropic-claude-sonnet-5-6-20261226](../SOURCES.md#or-anthropic-claude-sonnet-5-6-20261226)、`extra.samplingParametersDeprecated`→[or-route-v158-anthropic-claude-sonnet-5-6](../SOURCES.md#or-route-v158-anthropic-claude-sonnet-5-6) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-anthropic-claude-sonnet-5-6-20261226](../SOURCES.md#or-anthropic-claude-sonnet-5-6-20261226)、[or-replay-20261226](../SOURCES.md#or-replay-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-anthropic-claude-sonnet-5-6](../SOURCES.md#or-v157-anthropic-claude-sonnet-5-6)、[or-route-v158-anthropic-claude-sonnet-5-6](../SOURCES.md#or-route-v158-anthropic-claude-sonnet-5-6)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158) | partial | `5f894a315a64c657b29763352d0bdcf7f7841c642572fa71ac6ce6132578723c` |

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
