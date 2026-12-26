# desirecore-flash 模型来源

[共享规格配置](../../../../../compute/model-specs/desirecore.json) · [官网证据](../SOURCES.md)

目录参数复制自 [GPT-6.2 Sol 共享规格](../../openai/models/gpt-6.2-sol.md#computemodel-specsopenaijson)。云端实际限额、推理档位和账号可用性待核实。

## 2026-12-26 批次 151 复核

**共享规格**　已查算力配置与账号指南，没有公开此云端 ID 的独立窗口、输出及推理合同。保留原有本仓规划值与手动边界，不能按同名或其他厂商的模型推定接入保证。 [dc-compute-v151](../SOURCES.md#dc-compute-v151) [dc-setup-v151](../SOURCES.md#dc-setup-v151)

<!-- source-details: {"config":"compute/model-specs/desirecore.json","id":"desirecore-flash"} -->
```json
{
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "desirecore-flash，面向日常编程、写作与智能体任务的多模态推理模型",
    "extra": {
      "thinkingOnly": true,
      "samplingParametersDeprecated": true
    }
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultMode": "auto"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/desirecore.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `desirecore-flash` | 1050000 / 128000 | 非计价主数据 | 待核实 | [desirecore-compute](../SOURCES.md#desirecore-compute)、[dc-compute-v151](../SOURCES.md#dc-compute-v151)、[dc-setup-v151](../SOURCES.md#dc-setup-v151) | pending | `8a33f5c0854cdd09305de983c9e7626017ddaa1b27f3a152e34d0de90bf709ab` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "desirecore",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
