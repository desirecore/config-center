# gpt-6-luna：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-6-luna`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-28 原厂按量价格复核

补充直连 API 短、长上下文和 Fast 的报价。272000 Token 的分界包含缓存输入。套餐和第三方托管接入另行计价。 [openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228)、[openai-luna-chat-20261228](../SOURCES.md#openai-luna-chat-20261228)

## 2026-12-26 批次 151 核查

**Codex 订阅**　官方 Codex 固定版本清单列默认窗口 272000，默认推理 medium。仅开放客户端能表达的 low 至 max 交集，128000 是本仓输出预算，未核实账号硬上限。 [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151)

## 2026-12-26 批次 150 核查

原厂 API 窗口 1050000，最大输出 128000。Standard 基础价每百万 token 输入 0.1 美元、输出 0.5 美元、缓存读 0.01 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)

## 适用接入面

- [compute/providers/openai-codex.json](../access/providers--openai-codex.md)
- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-6-luna"} -->
```json
{
  "contextWindow": 272000,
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
    "fast"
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
  "description": "GPT-6 Luna，Codex 默认窗口 272000，订阅额度与实际可用性取决于账号"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6-luna` | 272000 / 128000 | USD：未声明 / 未声明 | `modelName`→[o-git-v151](../SOURCES.md#o-git-v151)、`contextWindow`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.defaultEffort`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151) | [openai-models](../SOURCES.md#openai-models)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `b4497c7cd2ae6294ea468442470a688da0d5b41ae9fb3c745832804850af2288` |

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-6-luna"} -->
```json
{
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "fast",
    "responses"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "ultra_long_context",
    "tool_use",
    "fast"
  ],
  "inputPrice": 0.1,
  "outputPrice": 0.5,
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "medium"
  },
  "extra.cachedInputPrice": 0.01,
  "extra.pricingNotes": "美元每百万 Token。标准档输入 0.10，输出 0.50，缓存读取 0.01，写入 30 分钟 0.125、12 小时 0.25。输入超过 272000 Token 时整次请求的输入和缓存单价翻倍，输出单价乘 1.5。Fast 按对应档的 2 倍计费。Chat Completions 调用工具时须设置 reasoning_effort=none。",
  "description": "面向明确任务和高吞吐场景的 GPT-6 轻量模型；1.05M 上下文"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6-luna` | 1050000 / 128000 | USD：0.1 / 0.5 | `modelName`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`contextWindow`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`maxOutputTokens`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`inputPrice`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`outputPrice`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`extra.cachedInputPrice`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[o-price-v157](../SOURCES.md#o-price-v157)、`extra.reasoning.supportedEfforts`→[openai-o-gpt-6-luna-v158](../SOURCES.md#openai-o-gpt-6-luna-v158)、`extra.reasoning.defaultEffort`→[openai-o-gpt-6-luna-v158](../SOURCES.md#openai-o-gpt-6-luna-v158)、`extra.pricingNotes`→[openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228)、`extra.pricingNotes`→[openai-luna-chat-20261228](../SOURCES.md#openai-luna-chat-20261228) | [openai-models](../SOURCES.md#openai-models)、[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、[o-price-v157](../SOURCES.md#o-price-v157)、[openai-o-gpt-6-luna-v158](../SOURCES.md#openai-o-gpt-6-luna-v158)、[openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158)、[openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228)、[openai-luna-chat-20261228](../SOURCES.md#openai-luna-chat-20261228) | partial | `27f973aa3816df760983f10f44151cdc2e425f6ad5a59b22ac42a21d3931bc2b` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6-luna"} -->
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
    "fast"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "lightweight",
  "routing.routingPriority": 5,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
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
| `gpt-6-luna` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`spec.contextWindow`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`spec.maxOutputTokens`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)、`spec.supportsReasoning`→[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150) | partial | `b8ce7f595090e2796e58aa69420c878b072d8b104f8efe5c61a08623ebca7452` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/openai-codex.json`。固定提交 Codex 表列默认窗口 272000、可选大窗口 872000、默认档 medium。当前只登记客户端可表达的档位。表未列固定输出，现有输出为兼容预算。 [o-git-v151](../SOURCES.md#o-git-v151) · [openai-models](../SOURCES.md#openai-models)
- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。Responses 版 Web Search 每千次 10 美元，搜索内容 token 另计。 [o-price-v157](../SOURCES.md#o-price-v157) · [openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [openai-gpt-6-luna-v150](../SOURCES.md#openai-gpt-6-luna-v150)

## 2026-12-26 批次 158 复核

- `compute/providers/openai.json`。原厂卡列 none、low、medium、high、xhigh、max，默认 medium；工具调用按请求协议限定。 [openai-o-gpt-6-luna-v158](../SOURCES.md#openai-o-gpt-6-luna-v158) · [openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158)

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
