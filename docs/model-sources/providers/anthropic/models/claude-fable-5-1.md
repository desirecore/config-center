# claude-fable-5-1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-fable-5-1`。
- 核验日期：2026-10-03；本轮复核仅限下表已核字段，其余仍待核实。

## 2026-12-26 批次 151 核查

**Claude Code 订阅**　Claude Code 默认 1M 窗口按十进制取 1000000，采用自适应思考，支持 low、medium、high、xhigh、max，默认 high。Fable 5.1 始终思考，保存的型号可能自动迁移到 Fable 别名。128000 是沿用原厂上限的规划值，订阅独立输出上限和账号权限待验。 [a-code-models-v151](../SOURCES.md#a-code-models-v151) [a-fable-5-1-v151](../SOURCES.md#a-fable-5-1-v151)

## 适用接入面

- [compute/providers/anthropic-claude.json](../access/providers--anthropic-claude.md)
- [compute/providers/anthropic.json](../access/providers--anthropic.md)
- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/anthropic-claude.json

[查看配置](../../../../../compute/providers/anthropic-claude.json) · [接入面说明](../access/providers--anthropic-claude.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic-claude.json","id":"claude-fable-5-1"} -->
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
    "defaultEffort": "high"
  },
  "extra.thinkingOnly": true,
  "extra.adaptiveThinking": true,
  "modelName": "claude-fable-5-1"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/anthropic-claude.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-fable-5-1` | 1000000 / 128000 | USD：未声明 / 未声明 | `modelName`→[claude-fable51](../SOURCES.md#claude-fable51)、`contextWindow`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.adaptiveThinking`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.reasoning.defaultEffort`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.reasoning.supportedEfforts`→[a-code-models-v151](../SOURCES.md#a-code-models-v151)、`extra.thinkingOnly`→[a-fable-5-1-v151](../SOURCES.md#a-fable-5-1-v151)、`maxOutputTokens`→[a-env-v159](../SOURCES.md#a-env-v159) | [claude-models](../SOURCES.md#claude-models)、[claude-fable51](../SOURCES.md#claude-fable51)、[a-code-models-v151](../SOURCES.md#a-code-models-v151)、[a-fable-5-1-v151](../SOURCES.md#a-fable-5-1-v151)、[claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226)、[a-env-v159](../SOURCES.md#a-env-v159)、[a-limits-v159](../SOURCES.md#a-limits-v159)、[a-fable51-v159](../SOURCES.md#a-fable51-v159)、[a-life-v159](../SOURCES.md#a-life-v159) | partial | `8676a78498c4b22fa8d9a383970c53c8a20da7a335a507290c4e5513c29d0e99` |

### compute/providers/anthropic.json

[查看配置](../../../../../compute/providers/anthropic.json) · [接入面说明](../access/providers--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/anthropic.json","id":"claude-fable-5-1"} -->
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
  "inputPrice": 10,
  "outputPrice": 50,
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
  "extra.thinkingOnly": true,
  "extra.adaptiveThinking": true,
  "extra.samplingParametersDeprecated": true,
  "extra.forcedToolChoiceUnsupported": true,
  "extra.cachePricing": {
    "write5m": 12.5,
    "write1h": 20,
    "read": 0.25
  },
  "extra.pricingNotes": "Prices are per 1M tokens. Full 1M context is billed at standard pricing.",
  "modelName": "claude-fable-5-1",
  "extra.reasoning.defaultEffort": "high",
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
| `claude-fable-5-1` | 1000000 / 128000 | USD：10 / 50 | `modelName`→[claude-fable51](../SOURCES.md#claude-fable51)、`contextWindow`→[claude-fable51](../SOURCES.md#claude-fable51)、`maxOutputTokens`→[claude-fable51](../SOURCES.md#claude-fable51)、`inputPrice`→[claude-fable51](../SOURCES.md#claude-fable51)、`outputPrice`→[claude-fable51](../SOURCES.md#claude-fable51)、`extra.reasoning.defaultEffort`→[claude-fable51](../SOURCES.md#claude-fable51)、`extra.reasoning.supportedEfforts`→[claude-effort](../SOURCES.md#claude-effort)、`extra.adaptiveThinking`→[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、`extra.thinkingOnly`→[claude-fable51](../SOURCES.md#claude-fable51)、`extra.cachePricing.write5m`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.write1h`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.cachePricing.read`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[a-price-v157](../SOURCES.md#a-price-v157)、`extra.samplingParametersDeprecated`→[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)、`extra.forcedToolChoiceUnsupported`→[anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158) | [claude-models](../SOURCES.md#claude-models)、[claude-fable51](../SOURCES.md#claude-fable51)、[claude-effort](../SOURCES.md#claude-effort)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、[a-price-v157](../SOURCES.md#a-price-v157)、[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)、[anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158) | partial | `0c277612edfecf40cf814529cde3510488e8690ec2dc483d61ebd4fb354c352a` |

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-fable-5-1"} -->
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
    "deep_thinking",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.extra.thinkingOnly": true,
  "spec.extra.adaptiveThinking": true,
  "spec.extra.samplingParametersDeprecated": true,
  "spec.extra.forcedToolChoiceUnsupported": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 20,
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
  "id": "claude-fable-5-1"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-fable-5-1` | 1000000 / 128000 | 非计价主数据 | `id`→[claude-fable51](../SOURCES.md#claude-fable51)、`spec.contextWindow`→[claude-fable51](../SOURCES.md#claude-fable51)、`spec.maxOutputTokens`→[claude-fable51](../SOURCES.md#claude-fable51)、`spec.extra.adaptiveThinking`→[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、`spec.supportsReasoning`→[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、`spec.extra.thinkingOnly`→[claude-fable51](../SOURCES.md#claude-fable51)、`spec.extra.samplingParametersDeprecated`→[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)、`spec.extra.forcedToolChoiceUnsupported`→[anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158) | [claude-models](../SOURCES.md#claude-models)、[claude-fable51](../SOURCES.md#claude-fable51)、[a-adaptive-v157](../SOURCES.md#a-adaptive-v157)、[anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158)、[anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158) | partial | `fc72b0d7c506d81052e9545c27713e6a0283730973b7df96bf64755a054c0b23` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/anthropic-claude.json`。官方 Claude Code 模型配置描述订阅渠道可配置名称，原厂 Messages 独立合同不能证明桥接套餐输出上限与费用。 [claude-code-model-20261226](../SOURCES.md#claude-code-model-20261226) · [claude-fable51](../SOURCES.md#claude-fable51)
- `compute/providers/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。原厂计价表核对标准或首档输入 10、输出 50 美元/百万 token，以及 5 分钟、1 小时缓存写入与命中。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-fable51](../SOURCES.md#claude-fable51) · [a-price-v157](../SOURCES.md#a-price-v157)
- `compute/model-specs/anthropic.json`。现行型号表支持自适应思考，批量 Beta 扩展输出单独计。 [a-adaptive-v157](../SOURCES.md#a-adaptive-v157) · [claude-fable51](../SOURCES.md#claude-fable51)

## 2026-12-26 批次 158 复核

- `compute/providers/anthropic.json`。Messages 2026-10-21 不接受 temperature、top_p、top_k。较早版本只允许窄范围中性值且不能同时传前两者。预设省略采样。原厂对 any 或 tool 强制调用返回 400。 [anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) · [anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158)
- `compute/model-specs/anthropic.json`。Messages 2026-10-21 不接受 temperature、top_p、top_k。较早版本只允许窄范围中性值且不能同时传前两者。预设省略采样。原厂对 any 或 tool 强制调用返回 400。 [anthropic-a-thinking-v158](../SOURCES.md#anthropic-a-thinking-v158) · [anthropic-a-tools-v158](../SOURCES.md#anthropic-a-tools-v158)

## 2026-12-26 批次 159 复核

- `compute/providers/anthropic-claude.json`。Claude Code 环境变量说明将请求的输出上限封顶到对应模型上限，并链接 Messages 模型表。该型号同步表为 128K，本仓采用十进制 128000 作为客户端请求上限。账号是否可用及订阅额度按授权。 [a-env-v159](../SOURCES.md#a-env-v159) · [a-limits-v159](../SOURCES.md#a-limits-v159) · [a-fable51-v159](../SOURCES.md#a-fable51-v159) · [a-life-v159](../SOURCES.md#a-life-v159)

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
