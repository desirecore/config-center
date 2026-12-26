# minimax/minimax-m3.1-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`minimax/minimax-m3.1-flash`。
- 核验日期：2026-10-28；仅下表列出的字段取得官网证明，未进行收费 API 或订阅账号调用。

## 接入合同与核验边界

只新增 gpt-6.1-terra、claude-haiku-5.5、minimax-m3.1-flash、kimi-k3.1-pro、gemini-4-argon 和 mistral-large-4-0 六个托管条目，不添加 batch 变体、Terra Pro 或本次未取得原厂精确身份证明的其他目录项。价格以 Decimal 等价十进制换算 USD/token × 1000000；不得把媒体、search 单位视为 token 费。MiniMax 平台窗口 1048576 与原厂 1000000 不同，Kimi/Argon 输出 943718 均为独立平台合同；无账号调用验收。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。UTC 15:00 至次日 01:00 输入/输出/缓存读为 0.075/0.3/0.0075，其他时段为 0.15/0.6/0.015。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 12 个公开端点。目录未标到期。 contextWindow 1048576 → 1000000、maxOutputTokens 524288 → 131072、inputPrice 0.075 → 0.15、outputPrice 0.3 → 0.6、extra.cachedInputPrice 0.0075 → 0.015。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-minimax-minimax-m3-1-flash](../SOURCES.md#or-v157-minimax-minimax-m3-1-flash)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"minimax/minimax-m3.1-flash"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "MiniMax M3.1 Flash，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context",
    "video_understanding"
  ],
  "inputPrice": 0.15,
  "outputPrice": 0.6,
  "extra": {
    "cachedInputPrice": 0.015,
    "pricingNotes": "OpenRouter 目录基准价，美元/百万 token。UTC 15:00 至次日 01:00 输入/输出/缓存读为 0.075/0.30/0.0075；其余为 0.15/0.60/0.015。实际取决于调用端点与时段。"
  },
  "modelName": "minimax/minimax-m3.1-flash"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `minimax/minimax-m3.1-flash` | 1000000 / 131072 | USD：0.15 / 0.6 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`capabilities`→[openrouter-20261028](../SOURCES.md#openrouter-20261028)、`contextWindow`→[or-v157-minimax-minimax-m3-1-flash](../SOURCES.md#or-v157-minimax-minimax-m3-1-flash)、`maxOutputTokens`→[or-v157-minimax-minimax-m3-1-flash](../SOURCES.md#or-v157-minimax-minimax-m3-1-flash)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157) | [openrouter-20261028](../SOURCES.md#openrouter-20261028)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-minimax-minimax-m3-1-flash-20261226](../SOURCES.md#or-minimax-minimax-m3-1-flash-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-minimax-minimax-m3-1-flash](../SOURCES.md#or-v157-minimax-minimax-m3-1-flash) | partial | `b991319c9ed15c617aab350077e607f0f22be95068580201d22b5a5687459697` |

## 待核实项

- 未列入字段来源的参数维持待核实；本地 Schema、编译与 resolver 对照不能替代账号调用。
- 原厂、订阅、聚合平台分别复核；不能从模型名称、目录存在或 HTTP 200 推导全部协议能力。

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
