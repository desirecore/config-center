# google/gemini-helium 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。按普通端点估算，Flex 和 Priority 费率不同。

核对 5 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。手动选择，不参与默认自动路由。平台默认 medium，与原厂 high 分开。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-helium](../SOURCES.md#or-v157-google-gemini-helium)

## 批次 158 复核

**`compute/providers/openrouter.json`** 公开 5 条路由中分别有 5 条和 5 条列出 temperature、top_p。实际执行随上游与推理模式变化，保留现有客户端兼容省略策略，不标作托管平台统一禁用。 [or-route-v158-google-gemini-helium](../SOURCES.md#or-route-v158-google-gemini-helium)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)

## 2026-12-26 批次 159 复核

**实际接入** 路由公布 temperature 与 top_p 请求字段。兼容名单仅描述入参，未证明后端在思考模式下实际采纳。 [or-helium-route-v159](../SOURCES.md#or-helium-route-v159)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"google/gemini-helium"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini Helium，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "video_understanding",
    "audio_understanding"
  ],
  "inputPrice": 1.5,
  "outputPrice": 7.5,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "xhigh",
        "high",
        "medium",
        "low",
        "minimal"
      ],
      "defaultEffort": "medium"
    },
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.075,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。按普通端点估算，Flex 和 Priority 费率不同。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `google/gemini-helium` | 1048576 / 65536 | USD：1.5 / 7.5 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-google-gemini-helium](../SOURCES.md#or-v157-google-gemini-helium)、`maxOutputTokens`→[or-v157-google-gemini-helium](../SOURCES.md#or-v157-google-gemini-helium)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[or-models-20261226](../SOURCES.md#or-models-20261226) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-google-gemini-helium-20261226](../SOURCES.md#or-google-gemini-helium-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-helium](../SOURCES.md#or-v157-google-gemini-helium)、[or-route-v158-google-gemini-helium](../SOURCES.md#or-route-v158-google-gemini-helium)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)、[or-helium-route-v159](../SOURCES.md#or-helium-route-v159) | partial | `b33847c4f0672d5cb278530565f8c57faf3b08c1c33b6be75f20192b47ad511a` |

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
