# qwen3.7-max：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.7-max`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 12 元，输出 36 元。 [ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)

Token Plan 个人版表列出该 ID 和推理模型、文本生成。套餐独立限额未从按量接口推定。 [ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3.7-max"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "agent"
  ],
  "inputPrice": 12,
  "outputPrice": 36,
  "extra.cacheHitPrice": 2.4
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-max` | 1000000 / 131072 | CNY：12 / 36 | `contextWindow`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`extra.cacheHitPrice`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`inputPrice`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`maxOutputTokens`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`modelName`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`outputPrice`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[qwen37-max](../SOURCES.md#qwen37-max)、[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226) | partial | `e03a11664b2169cf994bc6d025ca4e9266cc621c5e0675cee5f21468eb1a53d6` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen3.7-max"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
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
| `qwen3.7-max` | 1000000 / 131072 | 套餐：未声明 / 未声明 | `contextWindow`→[qwen37-max](../SOURCES.md#qwen37-max)、`maxOutputTokens`→[qwen37-max](../SOURCES.md#qwen37-max)、`modelName`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`serviceType`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing), [qwen37-max](../SOURCES.md#qwen37-max)、[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226) | partial | `0b9278497ce60aac05088e34b4b4f32494973d170fd1daa3040960dbe876b1ef` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.7-max"} -->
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
    "multilingual",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-max` | 1000000 / 131072 | 非计价主数据 | `id`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`spec.contextWindow`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`spec.maxOutputTokens`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、`spec.supportsReasoning`→[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[qwen37-max](../SOURCES.md#qwen37-max)、[ali-qwen3-7-max-20261226](../SOURCES.md#ali-qwen3-7-max-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `91359d53480d1633e981e42a66f7e0a1b7a316f04426e80b27522b94e49cd804` |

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
