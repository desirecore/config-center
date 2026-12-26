# qwen3.6-plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.6-plus`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 81920。 [ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)

旧 Coding Plan 的专属上下文为 1000000。套餐 FAQ 中的思维链长度不作为单次输出上限。 [ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)

Token Plan 团队版表列出该 ID 和推理模型、视觉理解、文本生成。个人版同名权限待核。套餐独立限额未从按量接口推定。 [ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)

## 适用接入面

- [compute/coding-plans/dashscope-coding.json](../access/coding-plans--dashscope-coding.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-coding.json** 旧 Coding Plan 公开枚举包含该精确 ID；同入口 Qwen Code 预设公开窗口，另有 OpenCode Anthropic 配置供对照。保留 65536 token 客户端输出预算，Chat 套餐硬限待核。 [ali-coding-retain-v159](../SOURCES.md#ali-coding-retain-v159)、[ali-qc-coding-openai-v159](../SOURCES.md#ali-qc-coding-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

**compute/coding-plans/dashscope-token-plan.json** 北京 Token Plan OpenAI 兼容的 Qwen Code 官方客户端配置 1000000 token 窗口。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 65536 token 的客户端预算。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/dashscope-coding.json

[查看配置](../../../../../compute/coding-plans/dashscope-coding.json) · [接入面说明](../access/coding-plans--dashscope-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-coding.json","id":"qwen3.6-plus"} -->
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
| `qwen3.6-plus` | 1000000 / 65536 | 套餐：未声明 / 未声明 | `modelName`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、`contextWindow`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、[ali-coding-retain-v159](../SOURCES.md#ali-coding-retain-v159)、[ali-qc-coding-openai-v159](../SOURCES.md#ali-qc-coding-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `d76cc30dcc6f33aa4e09ff2bcdf03dcb4cb95ff3df07ec8d0c1b94cde4afba9c` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen3.6-plus"} -->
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
| `qwen3.6-plus` | 1000000 / 65536 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)、`serviceType`→[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)、`contextWindow`→[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `5c9f5313bfc5c72ef2c9c88a440bf850b9f1425909b2ac7a7be52eba3c01e4c4` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.6-plus"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 65536,
  "spec.serviceType": [
    "chat",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "agent",
    "vision"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.6-plus` | 1000000 / 65536 | 非计价主数据 | `id`→[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)、`spec.contextWindow`→[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)、`spec.maxOutputTokens`→[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)、`spec.supportsReasoning`→[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-6-plus-20261226](../SOURCES.md#ali-qwen3-6-plus-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `21ae7b26db9bb780017dd69e9330e5dad084c5112300be2fbb42658af5d6497d` |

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
