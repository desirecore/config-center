# desirecore-flash 模型来源

## 2026-12-26 批次 156

已移除本仓的精确匹配、推理选项和借用的预算。[云端模型列表](../SOURCES.md#dc-model-selection-v155)仍由账号服务独立下发，本批不控制服务器的模型可见性。以下旧参数与证据指纹仅作历史记录。

[共享规格配置](../../../../../compute/model-specs/desirecore.json) · [官网证据](../SOURCES.md)

旧目录参数复制自 [GPT-6.2 Sol 共享规格](../../openai/models/gpt-6.2-sol.md#computemodel-specsopenaijson)。云端实际限额、推理档位和账号可用性待核实。

## 2026-12-26 批次 155 核查

**共享规格**　公开算力概念、模型选择和支持列表均未提供此云端 ID 的独立参数。模型目录随账号同步，继续保留既有精确匹配和本地预算，不把其他型号的上限或思考档记为已核。 [dc-concept-v155](../SOURCES.md#dc-concept-v155)、[dc-model-selection-v155](../SOURCES.md#dc-model-selection-v155)、[dc-supported-v155](../SOURCES.md#dc-supported-v155)、[dc-proxy-list-v154](../SOURCES.md#dc-proxy-list-v154)

## 2026-12-26 批次 154 核查

[原始预设变更](https://github.com/desirecore/config-center/pull/136)明确以精确 ID 选取模型。取消该短名的家族前缀匹配，避免把未证实的预算推给同前缀的其他型号。保留原有精确键，客户端仍按自身规则归一化名称。

**共享规格**　模型代理列表汇总启用的供应商，无法证明当前令牌权限。未取得独立模型卡，保留已有手动规划值，不将借用的限制或思考档计为已核。 [dc-proxy-list-v154](../SOURCES.md#dc-proxy-list-v154) [dc-scopes-v154](../SOURCES.md#dc-scopes-v154) [dc-router-v152](../SOURCES.md#dc-router-v152)

## 2026-12-26 批次 152 核查

**共享规格**　官方文档和公开网关按登录账号、分组与令牌筛选模型。未找到该云端 ID 的公开上限、思考档或采样约束。保留 #136 的手动规划配置，不能据此推定上游实际型号。 [dc-selection-v152](../SOURCES.md#dc-selection-v152) [dc-proxy-v152](../SOURCES.md#dc-proxy-v152) [dc-router-v152](../SOURCES.md#dc-router-v152)

上游账号的模型列表、模型参数和可用状态分别验证。仓库原记录仅说明这些值按 GPT-6.2 Sol 建模，尚未获得该云端标识专属的独立模型卡或实际路由证明。

## 2026-12-26 批次 151 复核

**共享规格**　已查算力配置与账号指南，没有公开此云端 ID 的独立窗口、输出及推理合同。保留原有本仓规划值与手动边界，不能按同名或其他厂商的模型推定接入保证。 [dc-compute-v151](../SOURCES.md#dc-compute-v151) [dc-setup-v151](../SOURCES.md#dc-setup-v151)

<!-- historical-source-details: {"config":"compute/model-specs/desirecore.json","id":"desirecore-flash"} -->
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
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/model-specs/desirecore.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `desirecore-flash` | 1050000 / 128000 | 非计价主数据 | 待核实 | [desirecore-compute](../SOURCES.md#desirecore-compute)、[dc-compute-v151](../SOURCES.md#dc-compute-v151)、[dc-setup-v151](../SOURCES.md#dc-setup-v151)、[dc-selection-v152](../SOURCES.md#dc-selection-v152)、[dc-proxy-v152](../SOURCES.md#dc-proxy-v152)、[dc-router-v152](../SOURCES.md#dc-router-v152)、[dc-proxy-list-v154](../SOURCES.md#dc-proxy-list-v154)、[dc-scopes-v154](../SOURCES.md#dc-scopes-v154)、[dc-concept-v155](../SOURCES.md#dc-concept-v155)、[dc-model-selection-v155](../SOURCES.md#dc-model-selection-v155)、[dc-supported-v155](../SOURCES.md#dc-supported-v155) | pending | `9cce1988d6d0fd72680397b5185bdb3eb5b09165961118c2118bbcd6406037b9` |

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
