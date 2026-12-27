# qwen3.8-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.8-flash`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-28 原厂按量价格复核

以北京单模型报价核对隐式命中、显式命中和创建缓存费用。套餐折扣不影响按量价格。 [ali-flash-fees-20261228](../SOURCES.md#ali-flash-fees-20261228)

## 2026-12-26 复核

总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 0.8 元，输出 2.7 元。 [ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)

Token Plan 个人版表列出该 ID 和推理模型、视觉理解、文本生成。套餐独立限额未从按量接口推定。 [ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 北京兼容 API 公开档位映射与默认值。客户端提供不同实际思考力度 none、low、medium、xhigh，默认 xhigh。兼容拼写不另列为档位。采样随模式和模态，移除固定温度与 top_p。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

**compute/coding-plans/dashscope-token-plan.json** 官方同套餐 OpenClaw 模板走 Anthropic 兼容端点，按 exact ID 的本地窗口和输出是示例。现行 OpenAI 兼容入口的服务器硬限及思考值未由此确定，既有保守预算独立保留。费用按订阅额度核对。统一固定采样值已去除。 官方示例的窗口 / 输出预算 1000000 / 131072 token。现行配置为 1000000 / 131072 token。 [ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-token-plan.json** 北京 Token Plan OpenAI 兼容的 Qwen Code 官方客户端配置 1000000 token 窗口。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 131072 token 的客户端预算。 套餐 FAQ 与兼容接口文档核对推理档位 none、low、medium、xhigh，按对应默认力度 xhigh。 个人版公开夜间活动的适用时段以当前规则为准，团队和按量费率各自独立。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3.8-flash"} -->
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
    "vision",
    "video_understanding"
  ],
  "inputPrice": 0.8,
  "outputPrice": 2.7,
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "xhigh"
    ],
    "defaultEffort": "xhigh"
  },
  "extra.cachedInputPrice": 0.1,
  "extra.pricingNotes": "北京每百万 Token 输入 0.8 元，输出 2.7 元。隐式和显式缓存命中均为 0.1 元，显式创建为 1.25 元。思考与非思考同价。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-flash` | 1000000 / 131072 | CNY：0.8 / 2.7 | `modelName`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`contextWindow`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`maxOutputTokens`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`inputPrice`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`outputPrice`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`extra.cachedInputPrice`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`extra.reasoning.supportedEfforts`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、`extra.reasoning.defaultEffort`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、`extra.pricingNotes`→[ali-flash-fees-20261228](../SOURCES.md#ali-flash-fees-20261228) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)、[ali-flash-fees-20261228](../SOURCES.md#ali-flash-fees-20261228) | partial | `26abd62557cf53f4714dc2a65c20a252eed34d2362b7fe47bfa083997ccb387d` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen3.8-flash"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context",
    "fast"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "xhigh"
    ],
    "defaultEffort": "xhigh"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-flash` | 1000000 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`serviceType`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`contextWindow`→[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、`extra.reasoning.supportedEfforts`→[ali-chat-effort-v159](../SOURCES.md#ali-chat-effort-v159)、`extra.reasoning.defaultEffort`→[ali-chat-effort-v159](../SOURCES.md#ali-chat-effort-v159) | [qwen-models](../SOURCES.md#qwen-models)、[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、[ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)、[ali-token-effort-v159](../SOURCES.md#ali-token-effort-v159)、[ali-chat-effort-v159](../SOURCES.md#ali-chat-effort-v159) | partial | `b1f4d2970dd4ca10ebc8be2278d6d6912fdfc89f4357a240dcebd4014c8f26a2` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.8-flash"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 131072,
  "spec.serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "multilingual",
    "tool_use",
    "long_context",
    "agent",
    "vision",
    "video_understanding",
    "fast"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-08-26",
  "routing.tier": "lightweight",
  "routing.routingPriority": 40,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
      "minimal",
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultMode": "xhigh"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-flash` | 1000000 / 131072 | 非计价主数据 | `id`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`spec.contextWindow`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`spec.maxOutputTokens`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、`spec.supportsReasoning`→[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen3-8-flash-20261226](../SOURCES.md#ali-qwen3-8-flash-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `70b733d3d2f10446de76e78cb9e4e197e0da091f25ca0e4e57a2cca0a1bf21e7` |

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
