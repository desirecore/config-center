# google/gemini-4-carbon：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`google/gemini-4-carbon`。
- 核验日期：2026-11-16；仅下列字段取得官网证明，未执行收费 API 或订阅账号调用。

## 接入合同与核验边界

本条窗口、最大输出、effort、模态和价格仅描述 OpenRouter 官方目录本次快照；不同原厂或套餐限制分别记录。USD/token 价格按精确十进制乘以 1000000，web_search、音视频及缓存写入等不同计量项不并入 token 单价。新型号保持手动选择。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"google/gemini-4-carbon"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini 4 Carbon，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1048576,
  "maxOutputTokens": 943718,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context",
    "vision",
    "video_understanding",
    "audio_understanding"
  ],
  "inputPrice": 4,
  "outputPrice": 20,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "high",
        "medium",
        "low"
      ],
      "defaultEffort": "medium"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.2,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `google/gemini-4-carbon` | 1048576 / 943718 | USD：4 / 20 | `modelName`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`contextWindow`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`maxOutputTokens`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`capabilities`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`inputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`outputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.reasoning`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`extra.cachedInputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`extra.thinkingOnly`→[openrouter-20261116](../SOURCES.md#openrouter-20261116) | [openrouter-20261116](../SOURCES.md#openrouter-20261116)、[or-models-20261226](../SOURCES.md#or-models-20261226) | partial | `f14698b0162f45708debd0cb7c3b7f0aa89a20ea509aeca307f25d65c2a9cafd` |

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
