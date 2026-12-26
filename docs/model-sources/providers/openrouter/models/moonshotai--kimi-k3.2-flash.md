# moonshotai/kimi-k3.2-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。

核对 1 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。按共享规格省略采样参数。手动选择，不参与默认自动路由。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 1 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-v157-moonshotai-kimi-k3-2-flash)

## 批次 158 复核

**`compute/providers/openrouter.json`** 公开 1 条路由中分别有 1 条和 1 条列出 temperature、top_p。实际执行随上游与推理模式变化，保留现有客户端兼容省略策略，不标作托管平台统一禁用。 [or-route-v158-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-route-v158-moonshotai-kimi-k3-2-flash)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)

## 2026-12-26 批次 159 复核

**实际接入** OpenRouter 精确型号卡明确固定采样，自定义 temperature 与 top_p 不生效。保留现有兼容省略策略。 [or-kimi-card-v159](../SOURCES.md#or-kimi-card-v159)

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
| `moonshotai/kimi-k3.2-flash` | 1048576 / 943718 | USD：0.3 / 1.2 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-v157-moonshotai-kimi-k3-2-flash)、`maxOutputTokens`→[or-v157-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-v157-moonshotai-kimi-k3-2-flash)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.forcedToolChoiceUnsupported`→[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226)、`extra.samplingParametersDeprecated`→[or-kimi-card-v159](../SOURCES.md#or-kimi-card-v159) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-moonshotai-kimi-k3-2-flash-20261226](../SOURCES.md#or-moonshotai-kimi-k3-2-flash-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-v157-moonshotai-kimi-k3-2-flash)、[or-route-v158-moonshotai-kimi-k3-2-flash](../SOURCES.md#or-route-v158-moonshotai-kimi-k3-2-flash)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)、[or-kimi-card-v159](../SOURCES.md#or-kimi-card-v159) | partial | `2676232ac2ca6787104fb3e75ab17588af42b75c0418441cf35b09a2393cc83f` |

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
