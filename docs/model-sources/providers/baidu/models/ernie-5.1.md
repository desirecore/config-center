# ernie-5.1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 国内千帆 API

官方总窗口 128K、最大输入 119K，参照千帆上限示例的 1K=1024 分别记作 131072 和 121856。最大输出明文 65536。支持思考预算，不推断可选的强度档位。输入不超过 32K 为 4/18 元，超出至 128K 为 6/22 元。

价格以北京在线推理原价计，单位为人民币每百万 token。输入上限仅在 V2 保留，完整请求还受总窗口限制。预设只登记已核实的文本、推理和函数调用能力。使用 v2 Chat Completions，现有客户端不发送 reasoning_effort，未暴露不可用的强度选项。未核实账号、长输出、工具回放或账单。 [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)

### compute/model-specs/baidu.json

[查看配置](../../../../../compute/model-specs/baidu.json) · [接入面说明](../access/model-specs--baidu.md)

<!-- source-details: {"config":"compute/model-specs/baidu.json","id":"ernie-5.1"} -->
```json
{
  "spec": {
    "contextWindow": 131072,
    "maxOutputTokens": 65536,
    "serviceType": [
      "chat",
      "reasoning"
    ],
    "capabilities": [
      "chat",
      "reasoning",
      "tool_use",
      "long_context"
    ],
    "supportsReasoning": true,
    "description": "文心 ERNIE 5.1，支持文本生成、思考与函数调用"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.1` | 131072 / 65536 | 非计价主数据 | `id`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.maxOutputTokens`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.supportsReasoning`→[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226) | partial | `a8a525194c1809750ee01b78f4d156f0023f97d8d28f64470c62d9175d0e600b` |

### compute/providers/baidu.json

[查看配置](../../../../../compute/providers/baidu.json) · [接入面说明](../access/providers--baidu.md)

<!-- source-details: {"config":"compute/providers/baidu.json","id":"ernie-5.1"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "文心 ERNIE 5.1，支持文本生成、思考与函数调用",
  "contextWindow": 131072,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 4,
  "outputPrice": 18,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32768,
        "inputPrice": 4,
        "outputPrice": 18
      },
      {
        "maxInputTokens": 131072,
        "inputPrice": 6,
        "outputPrice": 22
      }
    ],
    "pricingNotes": "千帆国内在线推理按量原价，人民币每百万 token。输入不超过 32K 时为 4/18 元，超过 32K 至 128K 时为 6/22 元。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.1` | 131072 / 65536 | CNY：4 / 18 | `modelName`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`maxOutputTokens`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`inputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`outputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`extra.pricingTiers`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226) | partial | `bae6532c7a7c3f582099833db18484efcf64966ba9fb99f536d620c9f58adb50` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "baidu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
