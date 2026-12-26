# MiniMax-M4-Highspeed 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

支持文本、图像和视频输入。上下文为 1000000，模型表以 128K/256K 表示默认和最大输出，按既有 M4 的二进制 K 记作 131072/262144，思考计入输出。仅支持 adaptive，effort 为 low、medium、high、xhigh、max，默认 max。采样固定为 1 和 0.95，工具选择限 auto。

高速版仅按量开放，使用国内 Anthropic Messages，人民币每百万 token 输入 10、输出 40、缓存读 0.60。套餐不添加，独立输入上限与客户端多轮回放待验。

## 批次 157 复核

**`compute/model-specs/minimax.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。按量价格与模型规格分别核对。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

**`compute/providers/minimax.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。按量价格与模型规格分别核对。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

## 批次 158 复核

**`compute/model-specs/minimax.json`** 国内现行模型参数矩阵按精确型号说明 Anthropic Messages 的 adaptive 思考形态，强制状态与思考档分别记录。 [mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158)

## 字段级来源记录

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-M4-Highspeed"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "video_understanding"
    ],
    "serviceType": [
      "fast"
    ],
    "supportsReasoning": true,
    "description": "MiniMax M4 高速版，支持图像和视频输入，仅开放按量 API",
    "extra": {
      "adaptiveThinking": true,
      "thinkingOnly": true
    }
  },
  "routing": {
    "tier": "flagship",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultMode": "max"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-M4-Highspeed` | 1000000 / 262144 | 非计价主数据 | `id`→[minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、`spec.contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.supportsReasoning`→[minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、`spec.maxOutputTokens`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.extra.thinkingOnly`→[minimax-table-20261226](../SOURCES.md#minimax-table-20261226)、`spec.extra.adaptiveThinking`→[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158) | [minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、[minimax-table-20261226](../SOURCES.md#minimax-table-20261226)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158) | partial | `2dabd4123efc4a7ba6d629bc14cf5e1cd833bc5cfab2e1dea1b43751829ca5d7` |

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

<!-- source-details: {"config":"compute/providers/minimax.json","id":"MiniMax-M4-Highspeed"} -->
```json
{
  "serviceType": [
    "fast"
  ],
  "description": "MiniMax M4 高速版，支持图像和视频输入，仅开放按量 API",
  "contextWindow": 1000000,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 10,
  "outputPrice": 40,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultEffort": "max"
    },
    "adaptiveThinking": true,
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "forcedToolChoiceUnsupported": true,
    "cacheReadPrice": 0.6,
    "pricingNotes": "MiniMax 国内按量高速版，人民币每百万 token。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-M4-Highspeed` | 1000000 / 262144 | CNY：10 / 40 | `modelName`→[minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、`contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.adaptiveThinking`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.supportedEfforts`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.defaultEffort`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`maxOutputTokens`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.thinkingOnly`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.samplingParametersDeprecated`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.forcedToolChoiceUnsupported`→[minimax-messages-20261226](../SOURCES.md#minimax-messages-20261226)、`inputPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`outputPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`extra.cacheReadPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | [minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、[minimax-table-20261226](../SOURCES.md#minimax-table-20261226)、[minimax-messages-20261226](../SOURCES.md#minimax-messages-20261226)、[minimax-price-20261226](../SOURCES.md#minimax-price-20261226)、[minimax-faq-20261226](../SOURCES.md#minimax-faq-20261226)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `9097ee7ba8b400f04d3e6b9d2c33c453ed6cfaba995cf8c034ee2ca0f5ce9000` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
