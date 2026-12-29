# 博查 AI · 决策 · `bocha-jev-v1`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 文本决策

博查结构化文本决策，支持是非、单选和评分。每请求最多 32 题，每题上限 32,768 tokens。单题限制不代表整次请求的总窗口。官方当前仅统计 token，不执行扣费。后续以平台公告为准。 [bocha-jev-api](../SOURCES.md#bocha-jev-api)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/model-specs/bocha-jev.json

[博查 Jev 规格投影](../../../../../compute/model-specs/bocha-jev.json) · [接入面说明](../access/model-specs--bocha-jev.md)

<!-- source-details: {"config":"compute/model-specs/bocha-jev.json","id":"bocha-jev-v1"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "博查结构化文本决策，支持是非、单选和评分。每请求最多 32 题，每题上限 32,768 tokens。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/bocha-jev.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `bocha-jev-v1` | 未声明 / 未声明 | 非计价主数据 | `id`→[bocha-jev-api](../SOURCES.md#bocha-jev-api)、`spec.description`→[bocha-jev-api](../SOURCES.md#bocha-jev-api) | [bocha-jev-api](../SOURCES.md#bocha-jev-api) | partial | `9cf8a52a78585bc7b1aee0d6f9c753ef83dc448ad4dffa1cdc1747d5e96305b2` |

### compute/providers/bocha-jev.json

[博查 Jev 接入投影](../../../../../compute/providers/bocha-jev.json) · [接入面说明](../access/providers--bocha-jev.md)

<!-- source-details: {"config":"compute/providers/bocha-jev.json","id":"bocha-jev-v1"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "博查结构化文本决策，支持是非、单选和评分。每请求最多 32 题，每题上限 32,768 tokens。",
  "inputPrice": 0,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "官方当前仅统计 token，不执行扣费。后续以平台公告为准。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/bocha-jev.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `bocha-jev-v1` | 未声明 / 未声明 | CNY：0 / 0 | `modelName`→[bocha-jev-api](../SOURCES.md#bocha-jev-api)、`inputPrice`→[bocha-jev-api](../SOURCES.md#bocha-jev-api)、`outputPrice`→[bocha-jev-api](../SOURCES.md#bocha-jev-api) | [bocha-jev-api](../SOURCES.md#bocha-jev-api) | partial | `4f926ef5670f1471237bda5d8b268dfb466a0b1207727a45a68cf17d4dc416de` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "bocha",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
