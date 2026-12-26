# claude-opus-5-5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-opus-5-5`。
- 核验日期：2026-10-03；本轮复核仅限下表已核字段，其余仍待核实。

## 适用接入面

- [compute/providers/anthropic-claude.json](../access/providers--anthropic-claude.md)
- [compute/providers/anthropic.json](../access/providers--anthropic.md)
- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/anthropic-claude.json

[查看配置](../../../../../compute/providers/anthropic-claude.json) · [接入面说明](../access/providers--anthropic-claude.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic-claude.json","id":"claude-opus-5-5"} -->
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
  "extra.thinkingOnly": true,
  "extra.adaptiveThinking": true,
  "extra.reasoning.defaultEffort": "medium",
  "modelName": "claude-opus-5-5"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/anthropic-claude.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-opus-5-5` | 1000000 / 128000 | USD：未声明 / 未声明 | `contextWindow`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.adaptiveThinking`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.reasoning.defaultEffort`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.thinkingOnly`→[claude-opus55](../SOURCES.md#claude-opus55)、`maxOutputTokens`→[claude-opus55](../SOURCES.md#claude-opus55)、`modelName`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.reasoning.supportedEfforts`→[anthropic-a-cli-v158](../SOURCES.md#anthropic-a-cli-v158) | [claude-models](../SOURCES.md#claude-models)、[claude-opus55](../SOURCES.md#claude-opus55)、[claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226)、[anthropic-a-cli-v158](../SOURCES.md#anthropic-a-cli-v158) | partial | `0b8cbd3d1097c7d7474a32bcdab30bb2c24d433e810e9cf6ec34d0eb1c853d25` |

### compute/providers/anthropic.json

[查看配置](../../../../../compute/providers/anthropic.json) · [接入面说明](../access/providers--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic.json","id":"claude-opus-5-5"} -->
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
  "inputPrice": 4,
  "outputPrice": 20,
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
  "extra.thinkingOnly": true,
  "extra.adaptiveThinking": true,
  "extra.samplingParametersDeprecated": true,
  "extra.forcedToolChoiceUnsupported": true,
  "extra.cachePricing": {
    "write5m": 5,
    "write1h": 8,
    "read": 0.2
  },
  "extra.pricingNotes": "Prices are per 1M tokens. Full 1M context is billed at standard pricing.",
  "extra.reasoning.defaultEffort": "medium",
  "modelName": "claude-opus-5-5",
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
| `claude-opus-5-5` | 1000000 / 128000 | USD：4 / 20 | `contextWindow`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.adaptiveThinking`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.forcedToolChoiceUnsupported`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.reasoning.defaultEffort`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.thinkingOnly`→[claude-opus55](../SOURCES.md#claude-opus55)、`inputPrice`→[claude-opus55](../SOURCES.md#claude-opus55)、`maxOutputTokens`→[claude-opus55](../SOURCES.md#claude-opus55)、`modelName`→[claude-opus55](../SOURCES.md#claude-opus55)、`outputPrice`→[claude-opus55](../SOURCES.md#claude-opus55)、`extra.reasoning.supportedEfforts`→[claude-effort](../SOURCES.md#claude-effort)、`extra.cachePricing.write5m`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.write1h`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.read`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.samplingParametersDeprecated`→[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) | [claude-models](../SOURCES.md#claude-models)、[claude-opus55](../SOURCES.md#claude-opus55)、[claude-effort](../SOURCES.md#claude-effort)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、[a-price-v157](../SOURCES.md#a-price-v157)、[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) | partial | `4104980fbc4161efe7f38cb45343ec308be4f5893d13733ebac51c0562ef1413` |

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-opus-5-5"} -->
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
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-09-22",
  "spec.extra.thinkingOnly": true,
  "spec.extra.adaptiveThinking": true,
  "spec.extra.samplingParametersDeprecated": true,
  "spec.extra.forcedToolChoiceUnsupported": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 22,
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
    "defaultMode": "medium"
  },
  "id": "claude-opus-5-5"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-opus-5-5` | 1000000 / 128000 | 非计价主数据 | `id`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.contextWindow`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.extra.adaptiveThinking`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.extra.forcedToolChoiceUnsupported`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.extra.thinkingOnly`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.maxOutputTokens`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.releasedAt`→[claude-opus55](../SOURCES.md#claude-opus55)、`spec.supportsReasoning`→[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、`spec.extra.samplingParametersDeprecated`→[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) | [claude-models](../SOURCES.md#claude-models)、[claude-opus55](../SOURCES.md#claude-opus55)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) | partial | `221e150e5cd55620f88f614fc65d95620a39463bbc27b387525254d4bc9bc143` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/anthropic-claude.json`。官方 Claude Code 模型配置描述订阅渠道可配置名称，原厂 Messages 独立合同不能证明桥接套餐输出上限与费用。 [claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226) · [claude-opus55](../SOURCES.md#claude-opus55)
- `compute/providers/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。原厂计价表核对标准或首档输入 4、输出 20 美元/百万 token，以及 5 分钟、1 小时缓存写入与命中。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-opus55](../SOURCES.md#claude-opus55) · [a-price-v157](../SOURCES.md#a-price-v157)
- `compute/model-specs/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-opus55](../SOURCES.md#claude-opus55)

## 2026-12-26 批次 158 复核

- `compute/providers/anthropic-claude.json`。Claude Code 明示 Opus 4.7 及更新型号支持 low、medium、high、xhigh、max；组织或账号设置可以收窄档位。 [anthropic-a-cli-v158](../SOURCES.md#anthropic-a-cli-v158)
- `compute/providers/anthropic.json`。Messages 2026-10-21 不接受 temperature、top_p、top_k。较早版本只允许窄范围中性值且不能同时传前两者。预设省略采样。 [anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)
- `compute/model-specs/anthropic.json`。Messages 2026-10-21 不接受 temperature、top_p、top_k。较早版本只允许窄范围中性值且不能同时传前两者。预设省略采样。 [anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "anthropic",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
