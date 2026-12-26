# MiniMax-M4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

国内 Anthropic Messages 接收文本、图像、视频和工具消息，输出文本。原厂为 1000000 上下文，单次输出 262144，包含思考 token，推荐 max_tokens=131072。按量价为人民币每百万 token 输入 5、输出 20、缓存读 0.30。独立最大输入待核。

强制 adaptive thinking，固定档 low、medium、high、xhigh、max，默认 max。温度和 top_p 固定为 1 与 0.95，top_k 忽略，tool_choice 只接受 auto。官网示例包含 thinking 内容块，客户端端到端回放待验。

国内 M Plan 明列 M4 与 Anthropic 协议，预设取官方工具示例的 131072 作为本仓输出规划预算。官方新文档示例使用 api.minimax.cn，仓库现有国内接入使用 api.minimaxi.com，当前仅验证公共端点的连通性，账号权限和配额待验。[minimax-m4-plan-20261212](../SOURCES.md#minimax-m4-plan-20261212)

## 2026-12-26 批次 151 复核

**套餐**　订阅指南明确 MiniMax-M4 必须开启思考。工具接入示例中 512K 是客户端配置，现有 1000000 窗口与 131072 输出仍是本仓预算，不作为套餐专属上限。 [mm-tools-v151](../SOURCES.md#mm-tools-v151) [mm-sub-v151](../SOURCES.md#mm-sub-v151) [mm-legacy-v151](../SOURCES.md#mm-legacy-v151)

## 批次 157 复核

**`compute/model-specs/minimax.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。按量价格与模型规格分别核对。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

**`compute/providers/minimax.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。按量价格与模型规格分别核对。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/coding-plans/minimax-coding.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。套餐范围按订阅确认，输出可采用独立本地预算。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-plan-v157](../SOURCES.md#mm-plan-v157)

## 批次 158 复核

**`compute/model-specs/minimax.json`** 国内现行模型参数矩阵按精确型号说明 Anthropic Messages 的 adaptive 思考形态，强制状态与思考档分别记录。 [mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158)

**`compute/coding-plans/minimax-coding.json`** M Plan 官方客户端配置给出 maxTokens 131072，是 Oh My Pi 规划预算，套餐资格和真实硬上限仍以账号为准。原厂 Anthropic Messages 参数参考的 tool_choice 只列 auto。 [mm-plan-budget-v158](../SOURCES.md#mm-plan-budget-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158)、[mm-plan-v157](../SOURCES.md#mm-plan-v157)

## 字段级来源记录

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-M4"} -->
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
      "chat"
    ],
    "supportsReasoning": true,
    "description": "MiniMax M4，支持视觉理解和长上下文的旗舰推理模型",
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
| `MiniMax-M4` | 1000000 / 262144 | 非计价主数据 | `id`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`spec.contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.maxOutputTokens`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.capabilities`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`spec.supportsReasoning`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`spec.extra.adaptiveThinking`→[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、`spec.extra.thinkingOnly`→[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158) | [minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、[minimax-m4-messages-20261212](../SOURCES.md#minimax-m4-messages-20261212)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158) | partial | `ec89657e42f0d4d080abde5a54d04e81830215937016f7eef61f1e0fb4689f20` |

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

<!-- source-details: {"config":"compute/providers/minimax.json","id":"MiniMax-M4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "MiniMax M4，支持视觉理解和长上下文的旗舰推理模型",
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
  "inputPrice": 5,
  "outputPrice": 20,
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
    "cacheReadPrice": 0.3,
    "pricingNotes": "MiniMax 国内按量 Standard，CNY/百万 tokens。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-M4` | 1000000 / 262144 | CNY：5 / 20 | `modelName`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`capabilities`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`extra.adaptiveThinking`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.thinkingOnly`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.forcedToolChoiceUnsupported`→[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、`extra.samplingParametersDeprecated`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.supportedEfforts`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.defaultEffort`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`maxOutputTokens`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`inputPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`outputPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`extra.cacheReadPrice`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | [minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、[minimax-m4-messages-20261212](../SOURCES.md#minimax-m4-messages-20261212)、[minimax-m4-pricing-20261212](../SOURCES.md#minimax-m4-pricing-20261212)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `3fc2ed3ce0246e5644493da38db93ec7493b8d830fbcee4711407625ded0fc2a` |

### compute/coding-plans/minimax-coding.json

[查看配置](../../../../../compute/coding-plans/minimax-coding.json) · [接入面说明](../access/coding-plans--minimax-coding.md)

<!-- source-details: {"config":"compute/coding-plans/minimax-coding.json","id":"MiniMax-M4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "MiniMax M4，国内 M Plan 订阅接入",
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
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
    "forcedToolChoiceUnsupported": true
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/minimax-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-M4` | 1000000 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[mm-tools-v151](../SOURCES.md#mm-tools-v151)、`extra.thinkingOnly`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.adaptiveThinking`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.samplingParametersDeprecated`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.supportedEfforts`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`extra.reasoning.defaultEffort`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`maxOutputTokens`→[mm-plan-budget-v158](../SOURCES.md#mm-plan-budget-v158)、`extra.forcedToolChoiceUnsupported`→[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158) | [minimax-m4-plan-20261212](../SOURCES.md#minimax-m4-plan-20261212)、[minimax-m4-sdk-20261212](../SOURCES.md#minimax-m4-sdk-20261212)、[minimax-m4-messages-20261212](../SOURCES.md#minimax-m4-messages-20261212)、[mm-tools-v151](../SOURCES.md#mm-tools-v151)、[mm-sub-v151](../SOURCES.md#mm-sub-v151)、[mm-legacy-v151](../SOURCES.md#mm-legacy-v151)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-plan-v157](../SOURCES.md#mm-plan-v157)、[mm-plan-budget-v158](../SOURCES.md#mm-plan-budget-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158) | partial | `8c50d649562be18aa2aba90cc318810915f23fd7af9beb61cbe0c626e53a257e` |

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
