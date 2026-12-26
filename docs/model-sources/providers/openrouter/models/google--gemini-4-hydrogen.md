# google/gemini-4-hydrogen：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`google/gemini-4-hydrogen`。
- 核验日期：2026-11-16；仅下列字段取得官网证明，未执行收费 API 或订阅账号调用。

## 接入合同与核验边界

本条窗口、最大输出、effort、模态和价格仅描述 OpenRouter 官方目录本次快照；不同原厂或套餐限制分别记录。USD/token 价格按精确十进制乘以 1000000，web_search、音视频及缓存写入等不同计量项不并入 token 单价。新型号保持手动选择。

OpenRouter 默认 medium，原厂默认 high；平台输出 943718 与原厂单次 65536 独立维护，不将原生适配器的 xhigh 限制套到托管平台。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 maxOutputTokens 943718 → 65536。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-4-hydrogen](../SOURCES.md#or-v157-google-gemini-4-hydrogen)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"google/gemini-4-hydrogen"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini 4 Hydrogen，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context",
    "vision",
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
        "low"
      ],
      "defaultEffort": "medium"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.075,
    "pricingNotes": "OpenRouter 官方 Models API 2026-11-16 快照；USD/token × 1000000；窗口、输出、effort 与计价属于独立托管合同，不反写原厂或订阅。 平台默认 medium，原厂默认 high 分别保留。"
  },
  "modelName": "google/gemini-4-hydrogen"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `google/gemini-4-hydrogen` | 1048576 / 65536 | USD：1.5 / 7.5 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-google-gemini-4-hydrogen](../SOURCES.md#or-v157-google-gemini-4-hydrogen)、`capabilities`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.reasoning`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.thinkingOnly`→[openrouter-20261116](../SOURCES.md#openrouter-20261116)、`maxOutputTokens`→[or-v157-google-gemini-4-hydrogen](../SOURCES.md#or-v157-google-gemini-4-hydrogen) | [openrouter-20261116](../SOURCES.md#openrouter-20261116)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-4-hydrogen](../SOURCES.md#or-v157-google-gemini-4-hydrogen) | partial | `e9afcbda21267b70a16547cd11f2f79a7085054420536f4c2deaa006a238f591` |

## 待核实项

未列出字段仍为未核实；目录、编译和 Schema 校验不能替代账号调用。不同接入面的价格、限制与协议分别核对；未加入默认自动路由。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-11-16",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
