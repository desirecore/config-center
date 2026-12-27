# 蚂蚁数科 DTMaaS · `lingdt-decision-vl-1.0-4b`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 批次 167 文本决策

蚂蚁数科多模态结构化决策模型，支持文本与图片的单选判断。本接入仅核实文本单选。每百万输入 token 标准价 0.20 元，2027-01-01 10:00（北京时间）前优惠价 0.10 元。 [lingdt-api-vl](../SOURCES.md#lingdt-api-vl) [lingdt-price](../SOURCES.md#lingdt-price)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/model-specs/antdigital.json

[查看配置](../../../../../compute/model-specs/antdigital.json) · [接入面说明](../access/model-specs--antdigital.md)

<!-- source-details: {"config":"compute/model-specs/antdigital.json","id":"lingdt-decision-vl-1.0-4b"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "蚂蚁数科多模态结构化决策模型，支持文本与图片的单选判断。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-vl-1.0-4b` | 未声明 / 未声明 | 非计价主数据 | `id`→[lingdt-api-vl](../SOURCES.md#lingdt-api-vl)、`spec.description`→[lingdt-api-vl](../SOURCES.md#lingdt-api-vl) | [lingdt-api-vl](../SOURCES.md#lingdt-api-vl)、[lingdt-price](../SOURCES.md#lingdt-price) | partial | `74ad8ddfd36c804fad725504bba4c4387f2c7d8f6f3c4297d526c4d759bdd8b6` |

### compute/providers/antdigital.json

[查看配置](../../../../../compute/providers/antdigital.json) · [接入面说明](../access/providers--antdigital.md)

<!-- source-details: {"config":"compute/providers/antdigital.json","id":"lingdt-decision-vl-1.0-4b"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "蚂蚁数科多模态结构化决策模型，支持文本与图片的单选判断。本接入仅核实文本单选。",
  "inputPrice": 0.2,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "每百万输入 token 标准价 0.20 元，2027-01-01 10:00（北京时间）前优惠价 0.10 元。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-vl-1.0-4b` | 未声明 / 未声明 | CNY：0.2 / 0 | `modelName`→[lingdt-api-vl](../SOURCES.md#lingdt-api-vl)、`inputPrice`→[lingdt-price](../SOURCES.md#lingdt-price)、`outputPrice`→[lingdt-api-vl](../SOURCES.md#lingdt-api-vl) | [lingdt-api-vl](../SOURCES.md#lingdt-api-vl)、[lingdt-price](../SOURCES.md#lingdt-price) | partial | `eb8f2550aad8d3540f2fd927c34a473ded43857adf615124741b12ac3b5d6c7c` |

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
