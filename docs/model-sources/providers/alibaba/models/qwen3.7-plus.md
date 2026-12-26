# qwen3.7-plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.7-plus`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。共享规格和北京按量输出从 65536 上调，保留两种套餐的既有 65536 规划预算。北京按量基础价每百万 token 输入 2 元，输出 8 元。超过 256000 输入后为 6/24 元。两档隐式缓存命中分别为 0.4、1.2 元，不与显式缓存合并。 [ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) [ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)

旧 Coding Plan 的专属上下文为 1000000。套餐 FAQ 中的思维链长度不作为单次输出上限。 [ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)

Token Plan 个人版表列出该 ID 和推理模型、视觉理解、文本生成。套餐独立限额未从按量接口推定。 [ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/coding-plans/dashscope-coding.json](../access/coding-plans--dashscope-coding.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

**compute/coding-plans/dashscope-coding.json** 旧 Coding Plan 的官方 OpenClaw FAQ 示例给出客户端最大输出预算 65536，重新登记其来源和预算语义。套餐服务端硬限和可用额度需要独立核实。 同套餐另一协议示例窗口 / 输出预算 1000000 / 65536 token，本入口现行客户端预算 1000000 / 65536 token。 [ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、[ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-coding-list-v158](../SOURCES.md#ali-coding-list-v158)、[v152-ali-c-list](../SOURCES.md#v152-ali-c-list)

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-token-plan.json** 北京 Token Plan OpenAI 兼容的 Qwen Code 官方客户端配置 1000000 token 窗口。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 65536 token 的客户端预算。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3.7-plus"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat",
    "vision"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "agent",
    "vision"
  ],
  "inputPrice": 2,
  "outputPrice": 8,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 256000,
      "inputPrice": 2,
      "outputPrice": 8,
      "thinkingOutputPrice": 8,
      "cacheReadPrice": 0.4
    },
    {
      "maxInputTokens": 1000000,
      "inputPrice": 6,
      "outputPrice": 24,
      "thinkingOutputPrice": 24,
      "cacheReadPrice": 1.2
    }
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-plus` | 1000000 / 131072 | CNY：2 / 8 | `modelName`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`contextWindow`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`maxOutputTokens`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`inputPrice`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`outputPrice`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`extra.pricingTiers`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226) | partial | `793a3545c0f75bd54d801e0a7dd7cf750750bb6aea4bcd3735a8ad3b1e84a0f2` |

### compute/coding-plans/dashscope-coding.json

[查看配置](../../../../../compute/coding-plans/dashscope-coding.json) · [接入面说明](../access/coding-plans--dashscope-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-coding.json","id":"qwen3.7-plus"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 65536,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-plus` | 1000000 / 65536 | 套餐：未声明 / 未声明 | `modelName`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、`contextWindow`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、`maxOutputTokens`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、[ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-coding-list-v158](../SOURCES.md#ali-coding-list-v158)、[v152-ali-c-list](../SOURCES.md#v152-ali-c-list)、[ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226) | partial | `bc66cfd4f155eb82ee4e772a05a81223d6cafaaea5c2887643bedc52611ebe6b` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen3.7-plus"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 65536,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-plus` | 1000000 / 65536 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`serviceType`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`contextWindow`→[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159) | [qwen-models](../SOURCES.md#qwen-models)、[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `9ed28aa74d6214b89b428431e5556e67ccc516a041598dfa2b2857892d0a3b94` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.7-plus"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 131072,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "multilingual",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 35,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
      "minimal",
      "low",
      "medium",
      "high",
      "xhigh"
    ],
    "defaultMode": "medium"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-plus` | 1000000 / 131072 | 非计价主数据 | `id`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`spec.contextWindow`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`spec.maxOutputTokens`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、`spec.supportsReasoning`→[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen3-7-plus-20261226](../SOURCES.md#ali-qwen3-7-plus-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `17b37e30ff09b7087375b65dfc1f06c136941d429ba93950b9f09aff772b71cb` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
