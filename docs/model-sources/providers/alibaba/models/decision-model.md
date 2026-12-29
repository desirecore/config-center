# 阿里云百炼 · 决策（北京体验） · `decision-model`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 文本决策

原生结构化决策，支持是非、单选和评分。每次最多 16 题。北京体验域名仅供调试，生产使用业务空间专属域名。北京每百万输入 token 0.30 元，仅按输入计费。 [bailian-decision-api](../SOURCES.md#bailian-decision-api) [bailian-decision-price](../SOURCES.md#bailian-decision-price) [bailian-decision-regions](../SOURCES.md#bailian-decision-regions)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/model-specs/bailian-decision.json

[百炼决策规格投影](../../../../../compute/model-specs/bailian-decision.json) · [接入面说明](../access/model-specs--bailian-decision.md)

<!-- source-details: {"config":"compute/model-specs/bailian-decision.json","id":"decision-model"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "contextWindow": 268288,
    "description": "原生结构化决策，支持是非、单选和评分。每次最多 16 题。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/bailian-decision.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `decision-model` | 268288 / 未声明 | 非计价主数据 | `id`→[bailian-decision-api](../SOURCES.md#bailian-decision-api)、`spec.description`→[bailian-decision-api](../SOURCES.md#bailian-decision-api)、`spec.contextWindow`→[bailian-decision-price](../SOURCES.md#bailian-decision-price) | [bailian-decision-api](../SOURCES.md#bailian-decision-api)、[bailian-decision-price](../SOURCES.md#bailian-decision-price)、[bailian-decision-regions](../SOURCES.md#bailian-decision-regions) | partial | `9635277c6f1b300a6dc4be924b8c4c67b5b8e75f5568c4fbb2506b6d6f91534e` |

### compute/providers/bailian-decision.json

[百炼决策接入投影](../../../../../compute/providers/bailian-decision.json) · [接入面说明](../access/providers--bailian-decision.md)

<!-- source-details: {"config":"compute/providers/bailian-decision.json","id":"decision-model"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "contextWindow": 268288,
  "description": "原生结构化决策，支持是非、单选和评分。每次最多 16 题。北京体验域名仅供调试，生产使用业务空间专属域名。",
  "inputPrice": 0.3,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "北京每百万输入 token 0.30 元，仅按输入计费。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/bailian-decision.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `decision-model` | 268288 / 未声明 | CNY：0.3 / 0 | `modelName`→[bailian-decision-api](../SOURCES.md#bailian-decision-api)、`contextWindow`→[bailian-decision-price](../SOURCES.md#bailian-decision-price)、`inputPrice`→[bailian-decision-price](../SOURCES.md#bailian-decision-price)、`outputPrice`→[bailian-decision-price](../SOURCES.md#bailian-decision-price) | [bailian-decision-api](../SOURCES.md#bailian-decision-api)、[bailian-decision-price](../SOURCES.md#bailian-decision-price)、[bailian-decision-regions](../SOURCES.md#bailian-decision-regions) | partial | `e088d2e0100141526377cff20762f19e337d9ead36104e80cb9649b5db30f00a` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
