# kimi-k3.2-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

原厂提供了规格和接入示例，并明确尚未在开放平台上线。仅登记共享规格。总窗口 1048576，最大输出参数为 1048576，默认 131072，实际输出仍受剩余上下文约束。强制思考，原厂支持 low、medium、high、xhigh、max 五档，默认 max。采样固定，工具调用后必须原样回传完整 assistant 消息。视觉仅接收 base64 或文件 ID。

[Kimi Code 使用短 ID](k3.2-flash.md)。订阅的档位和输出限制单列，短 ID 不进入全局别名。OpenRouter 精确匹配 `moonshotai/kimi-k3.2-flash`，托管计费和限制见该平台记录。

## 批次 157 复核

**`compute/model-specs/moonshot.json`** 原厂规格指南列出窗口与输出设置。大陆目录仍未向普通按量账号开放，采购渠道与订阅另算。 [km-flash-v157](../SOURCES.md#km-flash-v157)、[km-price-v157](../SOURCES.md#km-price-v157)、[km-cache-v157](../SOURCES.md#km-cache-v157)

## 字段级来源记录

### compute/model-specs/moonshot.json

[查看配置](../../../../../compute/model-specs/moonshot.json) · [接入面说明](../access/model-specs--moonshot.md)

<!-- source-details: {"config":"compute/model-specs/moonshot.json","id":"kimi-k3.2-flash"} -->
```json
{
  "spec": {
    "contextWindow": 1048576,
    "maxOutputTokens": 1048576,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context",
      "video_understanding"
    ],
    "serviceType": [
      "reasoning"
    ],
    "supportsReasoning": true,
    "description": "Kimi K3.2 Flash，强制思考，支持图片、视频与工具调用",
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

<!-- source-config: compute/model-specs/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k3.2-flash` | 1048576 / 1048576 | 非计价主数据 | `id`→[kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、`spec.maxOutputTokens`→[km-flash-v157](../SOURCES.md#km-flash-v157)、`spec.capabilities`→[kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、`spec.supportsReasoning`→[kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、`spec.extra.thinkingOnly`→[kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、`spec.extra.samplingParametersDeprecated`→[kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、`spec.contextWindow`→[km-price-v157](../SOURCES.md#km-price-v157) | [kimi-flash-20261226](../SOURCES.md#kimi-flash-20261226)、[kimi-price-20261226](../SOURCES.md#kimi-price-20261226)、[km-flash-v157](../SOURCES.md#km-flash-v157)、[km-price-v157](../SOURCES.md#km-price-v157)、[km-cache-v157](../SOURCES.md#km-cache-v157) | partial | `3945e488bf367b9dc2d763fc694ac3ad3e799c2fce405c2477fc7254e70d8ba8` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moonshot",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
