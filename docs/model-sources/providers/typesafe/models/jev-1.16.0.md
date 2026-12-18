# jev-1.16.0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期：2026-12-18。原厂文档列出此固定版本，未实际验证账号调用。此版本具备原厂 24 个月长期支持，2026-12-16 上线；2026-12-31 UTC 前有首发输入价优惠。

默认上下文分别为每请求 64k、每问题 32k，未公开单独输出上限。能力标签 decision 为本仓接入分类，当前提供方作为通用决策模型供结构化选择、判断和评分等消费；不进入聊天自动路由。

### compute/model-specs/typesafe.json

[查看配置](../../../../../compute/model-specs/typesafe.json) · [接入面说明](../access/model-specs--typesafe.md)

<!-- source-details: {"config":"compute/model-specs/typesafe.json","id":"jev-1.16.0"} -->
```json
{
  "spec.serviceType": [
    "decision"
  ],
  "spec.capabilities": [
    "decision"
  ],
  "spec.description": "TypeSafe LTSafe 固定版本决策模型，适用于 Choice、Score 与 Noul。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/typesafe.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `jev-1.16.0` | 未声明 / 未声明 | 非计价主数据 | `id`→[typesafe-models](../SOURCES.md#typesafe-models) | [typesafe-models](../SOURCES.md#typesafe-models)、[typesafe-system-one](../SOURCES.md#typesafe-system-one) | partial | `d5b8da3251d3c6f64a8153b3bc2e347d4eec06ee833cc4e12de96c01ce7c7558` |

### compute/providers/typesafe.json

[查看配置](../../../../../compute/providers/typesafe.json) · [接入面说明](../access/providers--typesafe.md)

<!-- source-details: {"config":"compute/providers/typesafe.json","id":"jev-1.16.0"} -->
```json
{
  "serviceType": [
    "decision"
  ],
  "capabilities": [
    "decision"
  ],
  "description": "TypeSafe LTSafe 固定版本决策模型，适用于 Choice、Score 与 Noul。",
  "inputPrice": 0.042,
  "outputPrice": 0,
  "extra.pricingNotes": "标准价为美元/百万输入 tokens 0.042；截至 2026-12-31 UTC 的首发优惠为 0.021，输出免费。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/typesafe.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `jev-1.16.0` | 未声明 / 未声明 | USD：0.042 / 0 | `modelName`→[typesafe-models](../SOURCES.md#typesafe-models)、`inputPrice`→[typesafe-models](../SOURCES.md#typesafe-models)、`outputPrice`→[typesafe-models](../SOURCES.md#typesafe-models) | [typesafe-models](../SOURCES.md#typesafe-models)、[typesafe-system-one](../SOURCES.md#typesafe-system-one) | partial | `2df15c9f4f04a55072e4153d9788ab7e41ec5e33a3e42a4cedadb6398c0aa235` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "typesafe",
  "checkedAt": "2026-12-18",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
