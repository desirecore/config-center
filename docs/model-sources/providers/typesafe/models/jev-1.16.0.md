# jev-1.16.0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期：2026-12-18。原厂文档列出此固定版本，未实际验证账号调用。此版本具备原厂 24 个月长期支持，2026-12-16 上线；2026-12-31 UTC 前有首发输入价优惠。

默认上下文分别为每请求 64k、每问题 32k，未公开单独输出上限。能力标签 decision 为本仓接入分类，当前提供方作为通用决策模型供结构化选择、判断和评分等消费；不进入聊天自动路由。

## 2026-12-26 批次 151 复核

**共享规格**　默认 state 加全部问题限 64k，state 加单个问题限 32k。支持 Box。双重预算仅写入规格说明，不能用单一窗口或输出数值代替。客户端支持的题型仍需按协议单独验收。 [jev-contract-v151](../SOURCES.md#jev-contract-v151) [jev-api-v151](../SOURCES.md#jev-api-v151)

**接入**　调用范围按客户端当前支持的结构化问题类型收窄，不将原厂可选长上下文当作默认。按全球标准价登记，2026-12-31 UTC 前的首发优惠仅适用于 1.16。 [jev-contract-v151](../SOURCES.md#jev-contract-v151) [jev-api-v151](../SOURCES.md#jev-api-v151)

### compute/model-specs/typesafe.json

[查看配置](../../../../../compute/model-specs/typesafe.json) · [接入面说明](../access/model-specs--typesafe.md)

<!-- source-details: {"config":"compute/model-specs/typesafe.json","id":"jev-1.16.0"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "TypeSafe Jev，默认每请求 64k、每问题 32k，支持 Choice、Score、Noul 与 Box。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/typesafe.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `jev-1.16.0` | 未声明 / 未声明 | 非计价主数据 | `id`→[jev-contract-v151](../SOURCES.md#jev-contract-v151)、`spec.description`→[jev-contract-v151](../SOURCES.md#jev-contract-v151) | [typesafe-models](../SOURCES.md#typesafe-models)、[typesafe-system-one](../SOURCES.md#typesafe-system-one)、[jev-contract-v151](../SOURCES.md#jev-contract-v151)、[jev-api-v151](../SOURCES.md#jev-api-v151) | partial | `b926eac46c603ac31ffe797dda83ff5e98f042cfed50adac63d72b7b0139f641` |

### compute/providers/typesafe.json

[查看配置](../../../../../compute/providers/typesafe.json) · [接入面说明](../access/providers--typesafe.md)

<!-- source-details: {"config":"compute/providers/typesafe.json","id":"jev-1.16.0"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "TypeSafe 结构化决策，客户端用于 Choice、Score 与 Noul。默认每请求 64k、每问题 32k。",
  "inputPrice": 0.042,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "标准价为美元/百万输入 tokens 0.042；截至 2026-12-31 UTC 的首发优惠为 0.021，输出免费。",
    "pricingSchedule": {
      "timeZone": "Asia/Shanghai",
      "promotionEndsAt": "2027-01-01T00:00:00Z",
      "tiers": {
        "idle": {
          "inputPrice": 0.021,
          "outputPrice": 0
        }
      },
      "regularTiers": {
        "idle": {
          "inputPrice": 0.042,
          "outputPrice": 0
        }
      }
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/typesafe.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `jev-1.16.0` | 未声明 / 未声明 | USD：0.042 / 0 | `modelName`→[jev-contract-v151](../SOURCES.md#jev-contract-v151)、`inputPrice`→[jev-contract-v151](../SOURCES.md#jev-contract-v151)、`outputPrice`→[jev-contract-v151](../SOURCES.md#jev-contract-v151)、`extra.pricingSchedule`→[jev-contract-v151](../SOURCES.md#jev-contract-v151) | [typesafe-models](../SOURCES.md#typesafe-models)、[typesafe-system-one](../SOURCES.md#typesafe-system-one)、[jev-contract-v151](../SOURCES.md#jev-contract-v151)、[jev-api-v151](../SOURCES.md#jev-api-v151) | partial | `a71edb2cdf9efa9b4e028df469a1da382b9a272e960a8b7d999c498c64f215cc` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "typesafe",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
