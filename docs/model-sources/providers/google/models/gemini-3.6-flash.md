# Gemini 3.6 Flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google GenerateContent 直连。稳定版支持文本、图片、视频、音频和 PDF 输入，返回文本，支持函数调用、结构化输出、代码执行和搜索。[google-flash36-v150](../SOURCES.md#google-flash36-v150)

指南明确 1M 上下文，本仓按二进制 M 取 1048576。型号页另列最大输入 1048576 和最大输出 65536，独立输入上限仅放在 V2。不能将两项相加作为总窗口。[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)

思考档位为 minimal、low、medium、high，默认 medium，minimal 仍可能思考。省略 temperature、top_p、top_k。路由分级属于本仓策略，仅手动选择。访问权限、消息回放和实际计费待验。[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)

Standard 每百万 token 输入、输出（含思考）、缓存读分别为 0.75、3.75、0.075 美元，缓存存储每百万 token 每小时 0.50 美元。2027-01-01 四项费率翻倍，届时需复核并刷新预设。兼容 ID [gemini-3.5-flash](gemini-3.5-flash.md) 的实际结算未单独公布。[google-pricing-20261226](../SOURCES.md#google-pricing-20261226) [google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.6-flash"} -->
```json
{
  "spec": {
    "contextWindow": 1048576,
    "maxOutputTokens": 65536,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "audio_understanding",
      "video_understanding",
      "tool_use",
      "long_context",
      "code"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Gemini 3.6 Flash，支持图像、音频、视频输入和函数调用，默认 medium 推理",
    "extra": {
      "thinkingOnly": true,
      "samplingParametersDeprecated": true
    }
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "minimal",
        "low",
        "medium",
        "high"
      ],
      "defaultMode": "medium"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.6-flash` | 1048576 / 65536 | 非计价主数据 | `id`→[google-flash36-v150](../SOURCES.md#google-flash36-v150)、`spec.contextWindow`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`spec.maxOutputTokens`→[google-flash36-v150](../SOURCES.md#google-flash36-v150)、`spec.supportsReasoning`→[google-flash36-v150](../SOURCES.md#google-flash36-v150)、`spec.extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`spec.extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226) | [google-flash36-v150](../SOURCES.md#google-flash36-v150)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226) | partial | `9ae89146828f4d636f0471d5628b41b18c614415b47cd950b045fa25269b2e1f` |

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-3.6-flash"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini 3.6 Flash，支持图像、音频、视频输入和函数调用，默认 medium 推理",
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "audio_understanding",
    "video_understanding",
    "tool_use",
    "long_context",
    "code"
  ],
  "inputPrice": 0.75,
  "outputPrice": 3.75,
  "extra": {
    "cachePricing": {
      "inputCacheRead": 0.075
    },
    "reasoning": {
      "supportedEfforts": [
        "minimal",
        "low",
        "medium",
        "high"
      ],
      "defaultEffort": "medium"
    },
    "pricingNotes": "Google Standard 每百万 token 输入、输出和缓存读分别为 0.75、3.75、0.075 美元。2027-01-01 起分别为 1.50、7.50、0.15 美元。缓存存储每百万 token 每小时由 0.50 调至 1.00 美元。",
    "thinkingOnly": true,
    "samplingParametersDeprecated": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.6-flash` | 1048576 / 65536 | USD：0.75 / 3.75 | `modelName`→[google-flash36-v150](../SOURCES.md#google-flash36-v150)、`contextWindow`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`maxOutputTokens`→[google-flash36-v150](../SOURCES.md#google-flash36-v150)、`inputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`outputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.cachePricing.inputCacheRead`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`extra.reasoning`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226) | [google-flash36-v150](../SOURCES.md#google-flash36-v150)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[g-price-v157](../SOURCES.md#g-price-v157) | partial | `ae64888eea47d700bd0a1a05b67d67760e680c509b1a6bd3771e9b2b2ab3289b` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
