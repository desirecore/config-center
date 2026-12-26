# ernie-light-dt-1.0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 国内千帆 API

窗口和输入的 1M 保守记为 1000000，输出上限 131072、默认 65536。默认开启思考，支持 low、high、max，默认 max。基础输入、输出及缓存读为 8、28、0.8 元。

价格以北京在线推理原价计，单位为人民币每百万 token。输入上限仅在 V2 保留，完整请求还受总窗口限制。预设只登记已核实的文本、推理和函数调用能力。使用 v2 Chat Completions，现有客户端不发送 reasoning_effort，未暴露不可用的强度选项。未核实账号、长输出、工具回放或账单。 [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)

### compute/model-specs/baidu.json

[查看配置](../../../../../compute/model-specs/baidu.json) · [接入面说明](../access/model-specs--baidu.md)

<!-- source-details: {"config":"compute/model-specs/baidu.json","id":"ernie-light-dt-1.0"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 131072,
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
    "description": "文心 ERNIE Light DT 1.0，支持文本生成、思考与函数调用"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-light-dt-1.0` | 1000000 / 131072 | 非计价主数据 | `id`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`spec.maxOutputTokens`→[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、`spec.supportsReasoning`→[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226) | partial | `c740f69deabadf255e194c08c8799c6a0aa8566f4b8b69188fd10170a9cfc821` |

### compute/providers/baidu.json

[查看配置](../../../../../compute/providers/baidu.json) · [接入面说明](../access/providers--baidu.md)

<!-- source-details: {"config":"compute/providers/baidu.json","id":"ernie-light-dt-1.0"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "文心 ERNIE Light DT 1.0，支持文本生成、思考与函数调用",
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 8,
  "outputPrice": 28,
  "extra": {
    "cacheHitPrice": 0.8,
    "pricingNotes": "千帆国内在线推理按量原价，人民币每百万 token。缓存命中每百万 token 为 0.8 元。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-light-dt-1.0` | 1000000 / 131072 | CNY：8 / 28 | `modelName`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`contextWindow`→[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、`maxOutputTokens`→[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、`inputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`outputPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、`extra.cacheHitPrice`→[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226) | [bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)、[bd-params-review-20261226](../SOURCES.md#bd-params-review-20261226)、[bd-price-review-20261226](../SOURCES.md#bd-price-review-20261226)、[bd-api-review-20261226](../SOURCES.md#bd-api-review-20261226)、[bd-function-review-20261226](../SOURCES.md#bd-function-review-20261226)、[bd-reasoning-review-20261226](../SOURCES.md#bd-reasoning-review-20261226) | partial | `2a5194a0ad070766bdd9e0f343f2037edaf0f75d0a1c691b3166bd496b40b632` |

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
