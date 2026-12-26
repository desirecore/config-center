# deepseek-v4.1-flash-1214 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

12 月 14 日发布的独立快照。原厂滚动 API 仍调用 `deepseek-flash`，该日期 ID 供百炼 Token Plan 与 OpenRouter 的精确绑定使用。1M/384K 沿用十进制 1000000/384000 保守预算。支持图像、工具调用和 JSON 输出，原厂默认开启思考。独立最大输入和模型默认输出待核。[deepseek-cn-thinking-20261226](../SOURCES.md#deepseek-cn-thinking-20261226)

## 批次 157 复核

**`compute/model-specs/deepseek.json`** 官网更新记录可区分该历史名称与实际转派版本。保留旧规格的兼容边界，当前路由或新快照的费率、窗口不能作为旧快照上限。 [ds-updates-v157](../SOURCES.md#ds-updates-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

## 2026-12-26 批次 158 复核

**共享规格** 原厂更新公告明确 1214 快照，原厂实际请求为 deepseek-flash。端点按各自模型名调用。 [ds-identities-v158](../SOURCES.md#ds-identities-v158)

## 字段级来源记录

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-v4.1-flash-1214"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 384000,
    "capabilities": [
      "chat",
      "code",
      "reasoning",
      "deep_thinking",
      "vision",
      "multilingual",
      "tool_use"
    ],
    "serviceType": [
      "chat",
      "reasoning",
      "vision"
    ],
    "supportsReasoning": true,
    "extra": {
      "supportsThinking": true,
      "thinkingDefault": true
    },
    "description": "DeepSeek V4.1 Flash 2026-12-14 快照，支持图像理解与工具调用",
    "releasedAt": "2026-12-14"
  },
  "routing": {
    "tier": "lightweight",
    "routingPriority": 35,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "high",
        "max"
      ],
      "defaultMode": "high"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4.1-flash-1214` | 1000000 / 384000 | 非计价主数据 | `spec.releasedAt`→[deepseek-news-20261226](../SOURCES.md#deepseek-news-20261226)、`spec.contextWindow`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`spec.maxOutputTokens`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`spec.supportsReasoning`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`id`→[ds-identities-v158](../SOURCES.md#ds-identities-v158) | [deepseek-news-20261226](../SOURCES.md#deepseek-news-20261226)、[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、[ds-updates-v157](../SOURCES.md#ds-updates-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、[ds-identities-v158](../SOURCES.md#ds-identities-v158) | partial | `24bd53ea14952047fd8013935db58bce1fc98431070121c28bdde71ec3c0987f` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
