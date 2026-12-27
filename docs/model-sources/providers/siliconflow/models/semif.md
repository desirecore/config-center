# 硅基流动 · `SemIf`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 批次 167 文本决策

硅基流动国内站 System One 文本决策，支持是非、单选和评分。Alpha 接口可能调整或停用。国内托管型号仅在该接入面有效，不据此声明原厂规格。国内 Alpha 测试期间暂免费，正式计费另行公告。 [siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn) [siliconflow-key-upgrade](../SOURCES.md#siliconflow-key-upgrade)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/providers/siliconflow.json

[查看配置](../../../../../compute/providers/siliconflow.json) · [接入面说明](../access/providers--siliconflow.md)

<!-- source-details: {"config":"compute/providers/siliconflow.json","id":"SemIf"} -->
```json
{
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "硅基流动国内站 System One 文本决策，支持是非、单选和评分。Alpha 接口可能调整或停用。",
  "inputPrice": 0,
  "outputPrice": 0,
  "extra": {
    "apiFormatOverride": "system-one",
    "pricingNotes": "国内 Alpha 测试期间暂免费，正式计费另行公告。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/siliconflow.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `SemIf` | 未声明 / 未声明 | CNY：0 / 0 | `modelName`→[siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn)、`inputPrice`→[siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn)、`outputPrice`→[siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn) | [siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn)、[siliconflow-key-upgrade](../SOURCES.md#siliconflow-key-upgrade) | partial | `fb1e320b45bf4a5bae2137df2a4320dad8d44ab0099d2ab16177302b2aef2ff8` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "siliconflow",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
