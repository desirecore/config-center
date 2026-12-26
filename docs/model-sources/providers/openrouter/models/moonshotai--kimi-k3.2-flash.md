# moonshotai/kimi-k3.2-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。

核对 1 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。按共享规格省略采样参数。手动选择，不参与默认自动路由。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"moonshotai/kimi-k3.2-flash"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Kimi K3.2 Flash，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 1048576,
  "maxOutputTokens": 943718,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "video_understanding"
  ],
  "inputPrice": 0.3,
  "outputPrice": 1.2,
  "extra": {
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "forcedToolChoiceUnsupported": true,
    "reasoning": {
      "supportedEfforts": [
        "max",
        "xhigh",
        "high",
        "medium",
        "low"
      ],
      "defaultEffort": "max"
    },
    "cachedInputPrice": 0.006,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `moonshotai/kimi-k3.2-flash` | 1048576 / 943718 | USD：0.3 / 1.2 | `modelName`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`inputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`outputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.cachedInputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`contextWindow`→[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226)、`maxOutputTokens`→[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.forcedToolChoiceUnsupported`→[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226) | partial | `2676232ac2ca6787104fb3e75ab17588af42b75c0418441cf35b09a2393cc83f` |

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
