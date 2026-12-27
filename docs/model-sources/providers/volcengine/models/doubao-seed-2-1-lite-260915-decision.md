# 火山引擎 · `doubao-seed-2-1-lite-260915-decision`

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-28 批次 167 文本决策

火山方舟结构化决策评估（Beta），文本是非、单选和评分。本地标识与聊天用途分开，实际请求使用 doubao-seed-2-1-lite-260915。未确认决策专价，不套用聊天价格。 [ark-decision-beta](../SOURCES.md#ark-decision-beta)

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2-1-lite-260915-decision"} -->
```json
{
  "apiModelId": "doubao-seed-2-1-lite-260915",
  "capabilities": [
    "decision"
  ],
  "serviceType": [
    "decision"
  ],
  "description": "火山方舟结构化决策评估（Beta），文本是非、单选和评分。",
  "extra": {
    "apiFormatOverride": "system-one"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2-1-lite-260915-decision` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `apiModelId`→[ark-decision-beta](../SOURCES.md#ark-decision-beta) | [ark-decision-beta](../SOURCES.md#ark-decision-beta) | partial | `87bfdfaf8688abca592d58c6dfeccd430cb3eadad9b45bb94db8f327c3673803` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
