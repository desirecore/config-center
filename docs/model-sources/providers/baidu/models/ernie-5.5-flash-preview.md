# ernie-5.5-flash-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 国内千帆 API

窗口、输入及输出各标 1M，按十进制预算 1000000，输出含思考，默认 64K。不传采样参数。默认开启思考，支持 low、medium、high，默认 high。08:00 至 22:00 原价为 2/8/0.2 元，其余时段 1/4/0.1 元，深度思考活动价另计。

价格以北京在线推理原价计，单位为人民币每百万 token。输入上限仅在 V2 保留，完整请求还受总窗口限制。预设只登记已核实的文本、推理和函数调用能力。使用 v2 Chat Completions，现有客户端不发送 reasoning_effort，未暴露不可用的强度选项。未核实账号、长输出、工具回放或账单。 [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)

### compute/model-specs/baidu.json

[查看配置](../../../../../compute/model-specs/baidu.json) · [接入面说明](../access/model-specs--baidu.md)

<!-- source-details: {"config":"compute/model-specs/baidu.json","id":"ernie-5.5-flash-preview"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 1000000,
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
    "description": "文心 ERNIE 5.5 Flash Preview，支持文本生成、思考与函数调用",
    "extra": {
      "samplingParametersDeprecated": true
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.5-flash-preview` | 1000000 / 1000000 | 非计价主数据 | `id`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.maxOutputTokens`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.supportsReasoning`→[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)、`spec.extra.samplingParametersDeprecated`→[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226) | partial | `3cbe862ed204c2f64abe5194fef35e5d72031213ad9bba611152e566191e2236` |

### compute/providers/baidu.json

[查看配置](../../../../../compute/providers/baidu.json) · [接入面说明](../access/providers--baidu.md)

<!-- source-details: {"config":"compute/providers/baidu.json","id":"ernie-5.5-flash-preview"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "文心 ERNIE 5.5 Flash Preview，支持文本生成、思考与函数调用",
  "contextWindow": 1000000,
  "maxOutputTokens": 1000000,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 2,
  "outputPrice": 8,
  "extra": {
    "samplingParametersDeprecated": true,
    "cacheHitPrice": 0.2,
    "pricingTiers": [
      {
        "condition": "peak",
        "inputPrice": 2,
        "outputPrice": 8,
        "cacheHitPrice": 0.2
      },
      {
        "condition": "idle",
        "inputPrice": 1,
        "outputPrice": 4,
        "cacheHitPrice": 0.1
      }
    ],
    "pricingNotes": "千帆国内在线推理按量原价，人民币每百万 token。08:00 至 22:00 的输入、输出、缓存命中为 2/8/0.2 元，其余时段为 1/4/0.1 元。深度思考活动折扣依账单另计。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.5-flash-preview` | 1000000 / 1000000 | CNY：2 / 8 | `modelName`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`maxOutputTokens`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`extra.samplingParametersDeprecated`→[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、`inputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`outputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`extra.cacheHitPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`extra.pricingTiers`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226) | partial | `f0b88e62e0e7c80dd46ad90bb3ecfc0f108040f4176985a7721ceae1af51ae59` |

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
