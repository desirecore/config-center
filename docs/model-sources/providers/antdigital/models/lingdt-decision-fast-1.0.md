# 蚂蚁数科 DTMaaS · `lingdt-decision-fast-1.0`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 批次 167 文本决策

蚂蚁数科快速结构化决策模型，支持是非、单选、评分、多选和信息抽取。本接入仅支持文本是非、单选和评分。每百万输入 token 标准价 0.20 元，核验时模型卡显示折后 0 元，未声明优惠结束时间。 [lingdt-api-fast](../SOURCES.md#lingdt-api-fast)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/model-specs/antdigital.json

[查看配置](../../../../../compute/model-specs/antdigital.json) · [接入面说明](../access/model-specs--antdigital.md)

<!-- source-details: {"config":"compute/model-specs/antdigital.json","id":"lingdt-decision-fast-1.0"} -->
```json
{
  "spec": {
    "capabilities": [
      "decision"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "蚂蚁数科快速结构化决策模型，支持是非、单选、评分、多选和信息抽取。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-fast-1.0` | 未声明 / 未声明 | 非计价主数据 | `id`→[lingdt-api-fast](../SOURCES.md#lingdt-api-fast)、`spec.description`→[lingdt-api-fast](../SOURCES.md#lingdt-api-fast) | [lingdt-api-fast](../SOURCES.md#lingdt-api-fast) | partial | `ace9327992aec3eb007f9c73c911de5988d72c8c99dbef512c0c2ebf1d36d466` |

### compute/providers/antdigital.json

[查看配置](../../../../../compute/providers/antdigital.json) · [接入面说明](../access/providers--antdigital.md)

<!-- source-details: {"config":"compute/providers/antdigital.json","id":"lingdt-decision-fast-1.0"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "蚂蚁数科快速结构化决策模型，支持是非、单选、评分、多选和信息抽取。本接入仅支持文本是非、单选和评分。",
  "inputPrice": 0.2,
  "outputPrice": 0,
  "extra": {
    "pricingNotes": "每百万输入 token 标准价 0.20 元，核验时模型卡显示折后 0 元，未声明优惠结束时间。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/antdigital.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lingdt-decision-fast-1.0` | 未声明 / 未声明 | CNY：0.2 / 0 | `modelName`→[lingdt-api-fast](../SOURCES.md#lingdt-api-fast)、`inputPrice`→[lingdt-api-fast](../SOURCES.md#lingdt-api-fast)、`outputPrice`→[lingdt-api-fast](../SOURCES.md#lingdt-api-fast) | [lingdt-api-fast](../SOURCES.md#lingdt-api-fast) | partial | `bdcbf4d487a590485a38760181a1c27fa9c85dff2bb34c78885ffea38135c745` |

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
