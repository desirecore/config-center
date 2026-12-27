# gpt-6.1-terra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-6.1-terra`。
- 核验日期：2026-10-28；仅下表列出的字段取得官网证明，未进行收费 API 或订阅账号调用。

## 2026-12-28 原厂按量价格复核

补充直连 API 短、长上下文和 Fast 的报价。272000 Token 的分界包含缓存输入。套餐和第三方托管接入另行计价。 [openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228)

## 2026-12-26 批次 151 核查

**Codex 订阅**　官方 Codex 固定版本清单列默认窗口 500000，默认推理 low。仅开放客户端能表达的 low 至 max 交集，128000 是本仓输出预算，未核实账号硬上限。 [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151)

## 2026-12-26 批次 150 核查

原厂 API 窗口 1050000，最大输出 128000。Standard 基础价每百万 token 输入 1 美元、输出 5 美元、缓存读 0.05 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)

## 接入合同与核验边界

Terra 原厂 API 明确窗口 1050000、最大输入 922000、最大输出 128000。最大输入保存在 V2 facts.maxInputTokens，冻结 V1 契约没有新增键。原厂启用已有 responsesOnly；Codex 不声明 none 档，保留原订阅协议，不把 CLI 0.159.0 写成 DesireCore 版本门槛。长上下文倍率、缓存写入与不同服务层级记录在计价说明。

新型号的 tier、routingPriority、eligibleForAgent=false 与 defaultReference=false 是本仓策略；保持手动选择，未扩大默认自动路由。

## 字段级来源记录

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6.1-terra"} -->
```json
{
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "GPT-6.1 Terra，视觉推理、电脑操作与写作；工具调用使用 Responses API，支持关闭推理"
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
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
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-terra` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`spec.contextWindow`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`spec.maxOutputTokens`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`spec.capabilities`→[openai-terra61](../SOURCES.md#openai-terra61)、`spec.supportsReasoning`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150) | [openai-terra61](../SOURCES.md#openai-terra61)、[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150) | partial | `600e44770d85c43d0c540133f6b151d7e2baf53c4a17715388c9ac66d6ad50ae` |

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-6.1-terra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.1 Terra，Codex 默认窗口 500000，订阅额度与实际可用性取决于账号",
  "contextWindow": 500000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultEffort": "low"
    }
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-terra` | 500000 / 128000 | USD：未声明 / 未声明 | `modelName`→[o-git-v151](../SOURCES.md#o-git-v151)、`contextWindow`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.defaultEffort`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151) | [openai-terra61-codex](../SOURCES.md#openai-terra61-codex)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `ea3beced0f82920447e1b81bd7f6ca4cf2e8ec24d335acc9bd4d6e0fd8e75c43` |

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-6.1-terra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.1 Terra，视觉推理、电脑操作与写作；工具调用使用 Responses API，支持关闭推理",
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 1,
  "outputPrice": 5,
  "extra": {
    "responsesOnly": true,
    "reasoning": {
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
    "cachedInputPrice": 0.05,
    "pricingNotes": "美元每百万 Token。标准档输入 1，输出 5，缓存读取 0.05，写入 30 分钟 1.25、12 小时 2.50。输入超过 272000 Token 时整次请求的输入和缓存单价翻倍，输出单价乘 1.5。Fast 按对应档的 2 倍计费。Batch、Flex 和地域费率另计。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.1-terra` | 1050000 / 128000 | USD：1 / 5 | `modelName`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`contextWindow`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`maxOutputTokens`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`capabilities`→[openai-terra61](../SOURCES.md#openai-terra61)、`extra.reasoning`→[openai-terra61](../SOURCES.md#openai-terra61)、`inputPrice`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`outputPrice`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`extra.responsesOnly`→[openai-terra61](../SOURCES.md#openai-terra61)、`extra.cachedInputPrice`→[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、`extra.pricingNotes`→[openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228) | [openai-terra61](../SOURCES.md#openai-terra61)、[openai-gpt-6-1-terra-v150](../SOURCES.md#openai-gpt-6-1-terra-v150)、[o-price-v157](../SOURCES.md#o-price-v157)、[openai-api-fees-20261228](../SOURCES.md#openai-api-fees-20261228) | partial | `e1e6c1470d1e9ba0d0a171e09a8143341476a771d0d29059f9870375cf872b57` |

## 待核实项

- 未列入字段来源的参数维持待核实；本地 Schema、编译与 resolver 对照不能替代账号调用。
- 原厂、订阅、聚合平台分别复核；不能从模型名称、目录存在或 HTTP 200 推导全部协议能力。

## 2026-12-26 批次 157 复核

- `compute/providers/openai-codex.json`。固定提交 Codex 表列默认窗口 500000、可选大窗口 872000、默认档 low。当前只登记客户端可表达的档位。表未列固定输出，现有输出为兼容预算。 [o-git-v151](../SOURCES.md#o-git-v151) · [openai-terra61-codex](../SOURCES.md#openai-terra61-codex)
- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。 [o-price-v157](../SOURCES.md#o-price-v157) · [openai-terra61](../SOURCES.md#openai-terra61)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [openai-terra61](../SOURCES.md#openai-terra61)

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
