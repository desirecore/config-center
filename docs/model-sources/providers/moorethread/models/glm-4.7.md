# GLM-4.7 模型来源与接入记录

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-26 批次 152 复核

**套餐**　夸娥云 OpenCode 配置明确使用此大写 ID。套餐页列出代码和工具调用能力。保留独立平台合同，不套用智谱的输入输出上限、推理默认值或按量费率。 [mt-svc-v152](../SOURCES.md#mt-svc-v152) [mt-plan-v152](../SOURCES.md#mt-plan-v152) [mt-guide-v152](../SOURCES.md#mt-guide-v152) [mt-new-public-models-v152](../SOURCES.md#mt-new-public-models-v152)

### compute/coding-plans/moorethread-kuae-coding.json

[查看配置](../../../../../compute/coding-plans/moorethread-kuae-coding.json) · [接入面](../access/coding-plans--moorethread-kuae-coding.md)

<!-- source-details: {"config":"compute/coding-plans/moorethread-kuae-coding.json","id":"GLM-4.7"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "夸娥云 Coding Plan，使用独立套餐密钥。实际可用性和额度取决于订阅。",
  "capabilities": [
    "chat",
    "code",
    "tool_use"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/moorethread-kuae-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `GLM-4.7` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[mt-svc-v152](../SOURCES.md#mt-svc-v152)、`capabilities.1`→[mt-plan-v152](../SOURCES.md#mt-plan-v152)、`capabilities.2`→[mt-plan-v152](../SOURCES.md#mt-plan-v152) | [mt-svc-v152](../SOURCES.md#mt-svc-v152)、[mt-plan-v152](../SOURCES.md#mt-plan-v152)、[mt-guide-v152](../SOURCES.md#mt-guide-v152)、[mt-new-public-models-v152](../SOURCES.md#mt-new-public-models-v152) | partial | `9a38a932294595fe3744a386b84eb11ccf3e9fde7edf3898136ac24bf60a5b89` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moorethread",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
