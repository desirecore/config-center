# 蚂蚁数科 DTMaaS · `lingdt-decision-1.1-27b`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 文本决策

蚂蚁数科结构化决策，支持是非、单选、评分及多选。单次最多 32 题，总预算 64K、单题 32K。本接入仅支持文本是非、单选和评分。每百万输入 token 标准价 0.40 元，2027-01-01 10:00（北京时间）前优惠价 0.20 元。 [lingdt-api-27b](../SOURCES.md#lingdt-api-27b) [lingdt-price](../SOURCES.md#lingdt-price) [lingdt-api-guide](../SOURCES.md#lingdt-api-guide)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/model-specs/antdigital.json

[蚂蚁数科规格投影](../../../../../compute/model-specs/antdigital.json) · [接入面说明](../access/model-specs--antdigital.md)

<!-- source-details: {"config":"compute/model-specs/antdigital.json","id":"lingdt-decision-1.1-27b"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "蚂蚁数科结构化决策，支持是非、单选、评分及多选。单次最多 32 题，总预算 64K、单题 32K。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-1.1-27b` | 未声明 / 未声明 | 非计价主数据 | `id`→[lingdt-api-27b](../SOURCES.md#lingdt-api-27b)、`spec.description`→[lingdt-api-27b](../SOURCES.md#lingdt-api-27b) | [lingdt-api-27b](../SOURCES.md#lingdt-api-27b)、[lingdt-price](../SOURCES.md#lingdt-price)、[lingdt-api-guide](../SOURCES.md#lingdt-api-guide) | partial | `84a7a980a55d0381acf34f7b4c7093129175042bbb4c7b3d1dfe35672e9eb56e` |

### compute/providers/antdigital.json

[蚂蚁数科接入投影](../../../../../compute/providers/antdigital.json) · [接入面说明](../access/providers--antdigital.md)

<!-- source-details: {"config":"compute/providers/antdigital.json","id":"lingdt-decision-1.1-27b"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "蚂蚁数科结构化决策，支持是非、单选、评分及多选。单次最多 32 题，总预算 64K、单题 32K。本接入仅支持文本是非、单选和评分。",
  "inputPrice": 0.4,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "每百万输入 token 标准价 0.40 元，2027-01-01 10:00（北京时间）前优惠价 0.20 元。",
    "pricingSchedule": {
      "timeZone": "Asia/Shanghai",
      "promotionEndsAt": "2027-01-01T10:00:00+08:00",
      "tiers": {
        "idle": {
          "inputPrice": 0.2,
          "outputPrice": 0
        }
      },
      "regularTiers": {
        "idle": {
          "inputPrice": 0.4,
          "outputPrice": 0
        }
      }
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-1.1-27b` | 未声明 / 未声明 | CNY：0.4 / 0 | `modelName`→[lingdt-api-27b](../SOURCES.md#lingdt-api-27b)、`inputPrice`→[lingdt-price](../SOURCES.md#lingdt-price)、`outputPrice`→[lingdt-api-27b](../SOURCES.md#lingdt-api-27b)、`extra.pricingSchedule`→[lingdt-price](../SOURCES.md#lingdt-price) | [lingdt-api-27b](../SOURCES.md#lingdt-api-27b)、[lingdt-price](../SOURCES.md#lingdt-price)、[lingdt-api-guide](../SOURCES.md#lingdt-api-guide) | partial | `6906912695a1f77f59c18a53dea06c28fc2a4b6be9463c0015f3196f48db10a4` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "antdigital",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
