# gpt-5.5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.5`。
- 核验日期：2026-10-03；本轮增量核验下列字段；未列字段及其他接入面的状态保持独立。

## 2026-12-26 批次 150 核查

原厂 API 窗口 1050000，最大输出 128000。Standard 基础价每百万 token 输入 5 美元、输出 30 美元、缓存读 0.5 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)

## 适用接入面

- [ChatGPT 登录的 Codex（已退役）](../access/providers--openai-codex.md)
- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

OpenAI 已于 2026-10-14 停止通过 ChatGPT 登录的 Codex 提供此模型。下方是退役前配置快照，参数仍属当时待核实范围。参见[订阅模型退役记录](../SOURCES.md#openai-codex-retirements-20261130)。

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
    "long_context",
    "tool_use",
    "agent"
  ]
}
```

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-5.5"} -->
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
  "inputPrice": 5,
  "outputPrice": 30,
  "extra.cachedInputPrice": 0.5,
  "extra.pricingNotes": "Prices are per 1M tokens; long-context requests may use higher-tier pricing per OpenAI pricing page.",
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "high",
      "xhigh"
    ],
    "defaultEffort": "medium"
  },
  "description": "OpenAI GPT-5.5 前沿模型，面向复杂推理、编码和专业工作流，1M 上下文，128K 最大输出"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.5` | 1050000 / 128000 | USD：5 / 30 | `modelName`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`contextWindow`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`maxOutputTokens`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`inputPrice`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`outputPrice`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`extra.reasoning.supportedEfforts`→[gpt-5-5-api](../SOURCES.md#gpt-5-5-api)、`extra.reasoning.defaultEffort`→[gpt-5-5-api](../SOURCES.md#gpt-5-5-api)、`extra.cachedInputPrice`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[o-price-v157](../SOURCES.md#o-price-v157) | [gpt-5-5-api](../SOURCES.md#gpt-5-5-api)、[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、[o-price-v157](../SOURCES.md#o-price-v157) | partial | `d81d0f737806bf9f659256f032d8158f6c5fbf91327945f04136f57773964370` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.5"} -->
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
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 60,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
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

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.5` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`spec.contextWindow`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`spec.maxOutputTokens`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、`spec.supportsReasoning`→[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150) | [gpt-5-5-api](../SOURCES.md#gpt-5-5-api)、[openai-gpt-5-5-v150](../SOURCES.md#openai-gpt-5-5-v150)、[openai-o-gpt-5.5-v158](../SOURCES.md#openai-o-gpt-5.5-v158)、[openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158)、[openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158) | partial | `aae9550a463b3de64beefc665c01f6531875a5c49db34ed947fb0a8a71005fd1` |

本轮读取该模型官方明文规格页，确认原厂直连窗口、输出、标准价格与推理合同。Pro 仅限 Responses；GPT-5.4 Pro 官方默认 medium，修正旧 high。none 在产品层映射 off，schema 不接受将 none 写成 defaultEffort，故未伪造其他显式默认档。

共享规格只复核内在窗口和输出；Provider 推理矩阵不复制到共享规格。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。Responses 版 Web Search 每千次 10 美元，搜索内容 token 另计。 [o-price-v157](../SOURCES.md#o-price-v157) · [gpt-5-5-api](../SOURCES.md#gpt-5-5-api)
- `compute/model-specs/openai.json`。有对应精确标识的供应商文档可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [gpt-5-5-api](../SOURCES.md#gpt-5-5-api)

## 2026-12-26 批次 158 复核

- `compute/model-specs/openai.json`。Responses 通用采样参数的支持取决于型号和思考状态。移除未能按精确型号与完整协议核实的固定共享 temperature。 [openai-o-gpt-5.5-v158](../SOURCES.md#openai-o-gpt-5.5-v158) · [openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158) · [openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158)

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
