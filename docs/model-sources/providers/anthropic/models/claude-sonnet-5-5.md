# claude-sonnet-5-5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-sonnet-5-5`。
- 核验日期：2026-10-03；本轮复核仅限下表已核字段，其余仍待核实。

2026-12-26 按 [Claude API 费率表](../SOURCES.md#claude-pricing-20261226) 核对每百万 token 的标准价格。输入、输出分别仍为 2、10 美元，5 分钟和 1 小时缓存写分别为 2.50、4 美元，缓存读从 0.20 更正为 0.10 美元。订阅预置不写按量价。

## 2026-12-26 批次 151 核查

**Claude Code 订阅**　Claude Code 对 Sonnet 5.5 的默认推理档为 medium，修正原来的 high。组织策略与用户选择可能覆盖，原厂 API 记录单独保留。 [a-code-models-v151](../SOURCES.md#a-code-models-v151)

## 适用接入面

- [compute/providers/anthropic-claude.json](../access/providers--anthropic-claude.md)
- [compute/providers/anthropic.json](../access/providers--anthropic.md)
- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/anthropic-claude.json

[查看配置](../../../../../compute/providers/anthropic-claude.json) · [接入面说明](../access/providers--anthropic-claude.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic-claude.json","id":"claude-sonnet-5-5"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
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
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "medium"
  },
  "extra.adaptiveThinking": true,
  "extra.samplingParametersDeprecated": true,
  "extra.forcedToolChoiceUnsupported": true,
  "extra.reasoning.defaultEffort": "medium",
  "modelName": "claude-sonnet-5-5",
  "description": "Claude Sonnet 5.5，Claude Code 默认 medium，组织策略和个人设置可能覆盖"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/anthropic-claude.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-5` | 1000000 / 128000 | USD：未声明 / 未声明 | `contextWindow`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.adaptiveThinking`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.forcedToolChoiceUnsupported`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.reasoning.defaultEffort`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`maxOutputTokens`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`modelName`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.reasoning.supportedEfforts`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.samplingParametersDeprecated`→[a-limits-v159](../SOURCES.md#a-limits-v159) | [claude-models](../SOURCES.md#claude-models)、[claude-sonnet55](../SOURCES.md#claude-sonnet55)、[a-code-models-v151](../SOURCES.md#a-code-models-v151)、[claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226)、[a-limits-v159](../SOURCES.md#a-limits-v159)、[a-life-v159](../SOURCES.md#a-life-v159) | partial | `8fdf4d7eb8d8738e6cbd8a59fe66fc4cfdb59462452884a4df077a0bd8a19904` |

### compute/providers/anthropic.json

[查看配置](../../../../../compute/providers/anthropic.json) · [接入面说明](../access/providers--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic.json","id":"claude-sonnet-5-5"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "computer_use"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "computer_use",
    "agent",
    "long_context"
  ],
  "inputPrice": 2,
  "outputPrice": 10,
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "high"
  },
  "extra.adaptiveThinking": true,
  "extra.samplingParametersDeprecated": true,
  "extra.forcedToolChoiceUnsupported": true,
  "extra.cachePricing": {
    "write5m": 2.5,
    "write1h": 4,
    "read": 0.1
  },
  "extra.reasoning.defaultEffort": "high",
  "modelName": "claude-sonnet-5-5",
  "extra.reasoning.supportedEfforts": [
    "low",
    "medium",
    "high",
    "xhigh",
    "max"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-5` | 1000000 / 128000 | USD：2 / 10 | `contextWindow`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.adaptiveThinking`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.forcedToolChoiceUnsupported`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.reasoning.defaultEffort`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`inputPrice`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`maxOutputTokens`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`modelName`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`outputPrice`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.reasoning.supportedEfforts`→[claude-effort](../SOURCES.md#claude-effort)、`extra.cachePricing`→[claude-pricing-20261226](../SOURCES.md#claude-pricing-20261226)、`extra.samplingParametersDeprecated`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`extra.cachePricing.write5m`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.write1h`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.read`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[a-price-v157](../SOURCES.md#a-price-v157) | [claude-models](../SOURCES.md#claude-models)、[claude-sonnet55](../SOURCES.md#claude-sonnet55)、[claude-effort](../SOURCES.md#claude-effort)、[claude-pricing-20261226](../SOURCES.md#claude-pricing-20261226)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、[a-price-v157](../SOURCES.md#a-price-v157) | partial | `6c4b54b7117f67710f8f6dd4ed7d15b121980e96e81e2b30ad08defacdde1a62` |

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-sonnet-5-5"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "computer_use",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-09-28",
  "spec.extra.adaptiveThinking": true,
  "spec.extra.samplingParametersDeprecated": true,
  "spec.extra.forcedToolChoiceUnsupported": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 18,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultMode": "high"
  },
  "id": "claude-sonnet-5-5"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-5` | 1000000 / 128000 | 非计价主数据 | `id`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.contextWindow`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.extra.adaptiveThinking`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.extra.forcedToolChoiceUnsupported`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.maxOutputTokens`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.releasedAt`→[claude-sonnet55](../SOURCES.md#claude-sonnet55)、`spec.supportsReasoning`→[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、`spec.extra.samplingParametersDeprecated`→[claude-sonnet55](../SOURCES.md#claude-sonnet55) | [claude-models](../SOURCES.md#claude-models)、[claude-sonnet55](../SOURCES.md#claude-sonnet55)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157) | partial | `721b450117510321de0f49c3b45ec80e2b35091c8d4fa38ceeb99b958deea141` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/anthropic-claude.json`。官方 Claude Code 模型配置描述订阅渠道可配置名称，原厂 Messages 独立合同不能证明桥接套餐输出上限与费用。 [claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226) · [claude-sonnet55](../SOURCES.md#claude-sonnet55)
- `compute/providers/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。型号文档要求省略采样参数。原厂计价表核对标准或首档输入 2、输出 10 美元/百万 token，以及 5 分钟、1 小时缓存写入与命中。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-sonnet55](../SOURCES.md#claude-sonnet55) · [a-price-v157](../SOURCES.md#a-price-v157)
- `compute/model-specs/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。型号文档要求省略采样参数。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-sonnet55](../SOURCES.md#claude-sonnet55)

## 2026-12-26 批次 159 复核

- `compute/providers/anthropic-claude.json`。Messages 2026-10-21 移除 temperature、top_p 和 top_k。2023-06-01 对该代只兼容 temperature=1 或 top_p=0.99。预设使用去采样约束。 [a-limits-v159](../SOURCES.md#a-limits-v159) · [a-life-v159](../SOURCES.md#a-life-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "anthropic",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
