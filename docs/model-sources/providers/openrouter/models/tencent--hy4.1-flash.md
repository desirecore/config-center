# tencent/hy4.1-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

OpenRouter 2026-12-26 挂牌价，美元/百万 token。腾讯端点当前含折扣，其他端点费率有别。

核对 2 条公开端点记录，窗口和输出分别采用端点所列上限的最小值。未单列独立输入上限。手动选择，不参与默认自动路由。对应腾讯 TokenHub 的 [hy4-flash](../../tencent/models/hy4-flash.md)。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 3 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-tencent-hy4-1-flash](../SOURCES.md#or-v157-tencent-hy4-1-flash)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"tencent/hy4.1-flash"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Tencent Hy4.1 Flash，通过 OpenRouter 调用，限额与费用随端点变化",
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.035,
  "outputPrice": 0.1405,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "high",
        "none"
      ],
      "defaultEffort": "high"
    },
    "cachedInputPrice": 0.0015,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。腾讯端点当前含折扣，其他端点费率有别。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `tencent/hy4.1-flash` | 1048576 / 65536 | USD：0.035 / 0.1405 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-tencent-hy4-1-flash](../SOURCES.md#or-v157-tencent-hy4-1-flash)、`maxOutputTokens`→[or-v157-tencent-hy4-1-flash](../SOURCES.md#or-v157-tencent-hy4-1-flash)、`extra.reasoning`→[or-models-20261226](../SOURCES.md#or-models-20261226) | [or-models-20261226](../SOURCES.md#or-models-20261226)、[or-tencent-hy4-1-flash-20261226](../SOURCES.md#or-tencent-hy4-1-flash-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-tencent-hy4-1-flash](../SOURCES.md#or-v157-tencent-hy4-1-flash) | partial | `2184aa2a38ed703eb3381c9e1803da704751712dd08597d4011c482bba172ecb` |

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
