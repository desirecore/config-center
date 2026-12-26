# mistralai/mistral-large-4-0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistralai/mistral-large-4-0`。
- 核验日期：2026-10-28；仅下表列出的字段取得官网证明，未进行收费 API 或订阅账号调用。

## 接入合同与核验边界

只新增 gpt-6.1-terra、claude-haiku-5.5、minimax-m3.1-flash、kimi-k3.1-pro、gemini-4-argon 和 mistral-large-4-0 六个托管条目，不添加 batch 变体、Terra Pro 或本次未取得原厂精确身份证明的其他目录项。价格以 Decimal 等价十进制换算 USD/token × 1000000；不得把媒体、search 单位视为 token 费。MiniMax 平台窗口 1048576 与原厂 1000000 不同，Kimi/Argon 输出 943718 均为独立平台合同；无账号调用验收。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。 平台列出 high 和 none。原厂已拒绝 none，保守地仅启用 high。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 1 个公开端点。目录未标到期。 平台目录也公布 none；共享规格仍要求思考，预设暂只提供已兼容的 high。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-mistralai-mistral-large-4-0](../SOURCES.md#or-v157-mistralai-mistral-large-4-0)

## 批次 158 复核

**`compute/providers/openrouter.json`** 官方托管目录列出 high、none。客户端只公开 high，共享规格的兼容约束可能进一步缩小范围。 托管目录标明思考可关闭，现有共享硬门控仍启用，本条不把门控视为托管限制。 [or-route-v158-mistralai-mistral-large-4-0](../SOURCES.md#or-route-v158-mistralai-mistral-large-4-0)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)

## 2026-12-26 批次 159 复核

**实际接入** 精确单路由归 Mistral。原厂有强制思考公告，OpenRouter 未公布关闭请求的具体转发语义。维持 high，托管强制思考待核。 [or-large-route-v159](../SOURCES.md#or-large-route-v159)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"mistralai/mistral-large-4-0"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Mistral Large 4，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1048576,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.7,
  "outputPrice": 2.1,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "high"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.07,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistralai/mistral-large-4-0` | 1048576 / 262144 | USD：0.7 / 2.1 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-mistralai-mistral-large-4-0](../SOURCES.md#or-v157-mistralai-mistral-large-4-0)、`maxOutputTokens`→[or-v157-mistralai-mistral-large-4-0](../SOURCES.md#or-v157-mistralai-mistral-large-4-0)、`capabilities`→[openrouter-20261028](../SOURCES.md#openrouter-20261028)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.reasoning.defaultEffort`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.reasoning.supportedEfforts`→[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158) | [openrouter-20261028](../SOURCES.md#openrouter-20261028)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-mistralai-mistral-large-4-0](../SOURCES.md#or-v157-mistralai-mistral-large-4-0)、[or-route-v158-mistralai-mistral-large-4-0](../SOURCES.md#or-route-v158-mistralai-mistral-large-4-0)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-large-route-v159](../SOURCES.md#or-large-route-v159) | partial | `b1b5300f56409e3b95e7a426bb5d2a35b0b7e872b3a96e3de9edfa78aa97b792` |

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
