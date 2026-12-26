# qwen/qwen4-max：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen/qwen4-max`。
- 核验日期：2026-11-16；仅下列字段取得官网证明，未执行收费 API 或订阅账号调用。

## 接入合同与核验边界

本条窗口、最大输出、effort、模态和价格仅描述 OpenRouter 官方目录本次快照；不同原厂或套餐限制分别记录。USD/token 价格按精确十进制乘以 1000000，web_search、音视频及缓存写入等不同计量项不并入 token 单价。新型号保持手动选择。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 2 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-qwen-qwen4-max](../SOURCES.md#or-v157-qwen-qwen4-max)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"qwen/qwen4-max"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Qwen4 Max，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context",
    "vision",
    "video_understanding"
  ],
  "inputPrice": 1.425,
  "outputPrice": 4.275,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "xhigh",
        "high",
        "low",
        "none"
      ],
      "defaultEffort": "high"
    },
    "cachedInputPrice": 0.07125,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen/qwen4-max` | 1000000 / 131072 | USD：1.425 / 4.275 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-qwen-qwen4-max](../SOURCES.md#or-v157-qwen-qwen4-max)、`maxOutputTokens`→[or-v157-qwen-qwen4-max](../SOURCES.md#or-v157-qwen-qwen4-max)、`capabilities`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.reasoning`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157) | [openrouter-20261116](../SOURCES.md#openrouter-20261116)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-qwen-qwen4-max](../SOURCES.md#or-v157-qwen-qwen4-max) | partial | `738b52c6cf2131abd257dee9eb341f2f9b7fcb21629f110dcefe6df9339f6220` |

## 待核实项

未列出字段仍为未核实；目录、编译和 Schema 校验不能替代账号调用。不同接入面的价格、限制与协议分别核对；未加入默认自动路由。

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
