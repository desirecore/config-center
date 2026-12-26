# gpt-6.1-sol：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-6.1-sol`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 151 核查

**Codex 订阅**　同一批核查覆盖 Codex 6.1 Sol。默认窗口按订阅清单收窄为 500000，默认 low。未把公开 API 的窗口或独立最大输入当作订阅上限，128000 是保守规划输出。 [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151)

## 2026-12-26 批次 150 核查

原厂 API 窗口 1050000，最大输出 128000。Standard 基础价每百万 token 输入 2 美元、输出 10 美元、缓存读 0.1 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)

## 适用接入面

- [compute/providers/openai-codex.json](../access/providers--openai-codex.md)
- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-6.1-sol"} -->
```json
{
  "contextWindow": 500000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "ultra_long_context",
    "tool_use",
    "agent"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "low"
  },
  "description": "GPT-6.1 Sol，Codex 默认窗口 500000，订阅额度与实际可用性取决于账号"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-sol` | 500000 / 128000 | USD：未声明 / 未声明 | `contextWindow`→[o-git-v151](../SOURCES.md#o-git-v151)、`modelName`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.defaultEffort`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-sol61](../SOURCES.md#openai-sol61)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `08c31dde37df697d52c5dd684bbec5c5840470a0624816d37a5ab04e485dc3df` |

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-6.1-sol"} -->
```json
{
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "responses"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "ultra_long_context",
    "tool_use",
    "agent"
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
    "defaultEffort": "medium"
  },
  "extra.responsesOnly": true,
  "extra.cachedInputPrice": 0.1,
  "extra.pricingNotes": "Prices are per 1M tokens. Cache writes $2.50/M. Above 272K input tokens, input and cache rates are 2x and output rates are 1.5x for the full request. Fast mode is 2x; Batch and Flex are 50% lower. Tool calling requires Responses API; none/minimal reasoning are unsupported.",
  "description": "GPT-6.1 Sol，面向复杂编程、电脑使用和专业工作，1.05M 上下文；工具调用使用 Responses API"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-sol` | 1050000 / 128000 | USD：2 / 10 | `contextWindow`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`extra.cachedInputPrice`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`extra.reasoning.defaultEffort`→[openai-sol61](../SOURCES.md#openai-sol61)、`extra.reasoning.supportedEfforts`→[openai-sol61](../SOURCES.md#openai-sol61)、`extra.responsesOnly`→[openai-sol61](../SOURCES.md#openai-sol61)、`inputPrice`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`maxOutputTokens`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`modelName`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`outputPrice`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[o-price-v157](../SOURCES.md#o-price-v157) | [openai-models](../SOURCES.md#openai-models)、[openai-sol61](../SOURCES.md#openai-sol61)、[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、[o-price-v157](../SOURCES.md#o-price-v157) | partial | `9d807c32156ff0d5b59b60701799e935b8cbe6927ff968efefb8c7d22cf48e0a` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6.1-sol"} -->
```json
{
  "spec.contextWindow": 1050000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "long_context",
    "tool_use",
    "agent"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 4,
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
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-sol` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`spec.contextWindow`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`spec.maxOutputTokens`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150)、`spec.supportsReasoning`→[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-sol61](../SOURCES.md#openai-sol61)、[openai-gpt-6-1-sol-v150](../SOURCES.md#openai-gpt-6-1-sol-v150) | partial | `0f555c292b6c9b8bea4093c2f9afb12aa7ed58874b63c5c0e1063c7943a2f4e7` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/openai-codex.json`。固定提交 Codex 表列默认窗口 500000、可选大窗口 872000、默认档 low。当前只登记客户端可表达的档位。表未列固定输出，现有输出为兼容预算。 [o-git-v151](../SOURCES.md#o-git-v151) · [openai-sol61](../SOURCES.md#openai-sol61)
- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。Responses 版 Web Search 每千次 10 美元，搜索内容 token 另计。 [o-price-v157](../SOURCES.md#o-price-v157) · [openai-sol61](../SOURCES.md#openai-sol61)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [openai-sol61](../SOURCES.md#openai-sol61)

## 2026-12-26 批次 159 复核

- `compute/providers/openai-codex.json`。固定提交的模型目录与协议结构公开上下文、可配置上限和截断策略。Codex ResponsesApiRequest 字段未列独立 max_output_tokens。128000 继续作为本仓请求规划值，订阅上限和额度依账号与实际路由。 [codex-models-v159](../SOURCES.md#codex-models-v159) · [codex-request-v159](../SOURCES.md#codex-request-v159) · [codex-model-info-v159](../SOURCES.md#codex-model-info-v159) · [o-codex-v159](../SOURCES.md#o-codex-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
