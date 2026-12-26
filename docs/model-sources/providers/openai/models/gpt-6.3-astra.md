# gpt-6.3-astra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

原厂窗口 1050000，独立输入上限 922000，最大输出 128000。接收文本、图像与音频，输出文本。视频理解由 Responses 的视频工具提供。API 预设将对话和工具调用统一发到 Responses；音频上传界面、视频工具、Persistent、服务层级和缓存选项待客户端验收。固定推理档为 low、medium、high、xhigh、max；未查到单一默认固定档。兼容约束沿用 6.2 的保守采样策略。

原厂 Standard 短输入按每百万 token 计价，USD 输入 8、输出 40、缓存读 0.40、30 分钟写 10、12 小时写 20。输入超过 272000 时使用整请求长输入价。Fast 和 Batch 独立，GPT-6.3 Astra 的 Responses 不支持 Pro 或 Ultrafast。[openai-astra63-migration-20261212](../SOURCES.md#openai-astra63-migration-20261212)

Codex 使用官方默认 272000 窗口。独立输入和输出限额待核，128000 仅为本仓预算上限。保留独立套餐，不写 API 价格。官网使用 `/model` 说明账户可用性条件，具体默认档可能随计划与工作区变化。[openai-codex63-20261212](../SOURCES.md#openai-codex63-20261212)

## 字段级来源记录

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6.3-astra"} -->
```json
{
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "audio_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "GPT-6.3 Astra，支持视觉和音频理解的长程推理模型",
    "extra": {
      "thinkingOnly": true,
      "samplingParametersDeprecated": true
    }
  },
  "routing": {
    "tier": "flagship",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultMode": "auto"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.3-astra` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.contextWindow`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.maxOutputTokens`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.capabilities`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.supportsReasoning`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.extra.thinkingOnly`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`spec.extra.samplingParametersDeprecated`→[o-deploy-v159](../SOURCES.md#o-deploy-v159) | [openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、[openai-astra63-migration-20261212](../SOURCES.md#openai-astra63-migration-20261212)、[o-astra63-v159](../SOURCES.md#o-astra63-v159)、[o-deploy-v159](../SOURCES.md#o-deploy-v159) | partial | `8644b06b618dbe2fe9e208c6b8e7c450384e45fbb7e69ffe8eb8a9e80927fd8a` |

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-6.3-astra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.3 Astra，支持视觉和音频理解的长程推理模型",
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "audio_understanding"
  ],
  "inputPrice": 8,
  "outputPrice": 40,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ]
    },
    "responsesOnly": true,
    "apiFormatOverride": "openai-responses",
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.4,
    "pricingNotes": "OpenAI Standard USD/百万 tokens。输入≤272000：8/40、缓存读0.40、30分钟写10、12小时写20；超过272000时整次请求输入16、输出60、缓存读0.80、30分钟写20、12小时写40。Batch为Standard的0.5倍，Fast为2倍。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.3-astra` | 1050000 / 128000 | USD：8 / 40 | `modelName`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`contextWindow`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`maxOutputTokens`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`capabilities`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`extra.apiFormatOverride`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`extra.reasoning.supportedEfforts`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`inputPrice`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`outputPrice`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`extra.cachedInputPrice`→[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、`extra.samplingParametersDeprecated`→[o-deploy-v159](../SOURCES.md#o-deploy-v159)、`extra.thinkingOnly`→[o-astra63-v159](../SOURCES.md#o-astra63-v159) | [openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、[openai-astra63-migration-20261212](../SOURCES.md#openai-astra63-migration-20261212)、[o-price-v157](../SOURCES.md#o-price-v157)、[o-astra63-v159](../SOURCES.md#o-astra63-v159)、[o-deploy-v159](../SOURCES.md#o-deploy-v159) | partial | `20aadfbe6645a07dff2bcf6746da05b4d19ad5170bc5523d45ec9b2f5bb0cde5` |

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-6.3-astra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.3 Astra，ChatGPT 登录的 Codex 接入",
  "contextWindow": 272000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "audio_understanding"
  ],
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ]
    },
    "thinkingOnly": true
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.3-astra` | 272000 / 128000 | USD：未声明 / 未声明 | `modelName`→[openai-codex63-20261212](../SOURCES.md#openai-codex63-20261212)、`contextWindow`→[openai-codex63-20261212](../SOURCES.md#openai-codex63-20261212)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.thinkingOnly`→[codex-models-v159](../SOURCES.md#codex-models-v159) | [openai-codex63-20261212](../SOURCES.md#openai-codex63-20261212)、[openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)、[o-git-v151](../SOURCES.md#o-git-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `559baa3f0ee98f6e0d771089f72b3fa171451d89389277e740aa6c86d11ff806` |

## 2026-12-26 批次 157 复核

- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。官方页列出固定推理档 low、medium、high、xhigh、max，持久推理另走独立合同。 [o-price-v157](../SOURCES.md#o-price-v157) · [openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)
- `compute/providers/openai-codex.json`。固定提交 Codex 表列默认窗口 272000、可选大窗口 872000、默认档 low。当前只登记客户端可表达的档位。表未列固定输出，现有输出为兼容预算。 [o-git-v151](../SOURCES.md#o-git-v151) · [openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [openai-astra63-20261212](../SOURCES.md#openai-astra63-20261212)

## 2026-12-26 批次 159 复核

- `compute/model-specs/openai.json`。原厂 Responses 的固定档位仅列 low、medium、high、xhigh、max。部署清单要求推理开启时省略采样参数。Persistent 工作流由调用方省略固定 effort。 [o-astra63-v159](../SOURCES.md#o-astra63-v159) · [o-deploy-v159](../SOURCES.md#o-deploy-v159)
- `compute/providers/openai.json`。原厂 Responses 的固定档位仅列 low、medium、high、xhigh、max。部署清单要求推理开启时省略采样参数。Persistent 工作流由调用方省略固定 effort。 [o-astra63-v159](../SOURCES.md#o-astra63-v159) · [o-deploy-v159](../SOURCES.md#o-deploy-v159)
- `compute/providers/openai-codex.json`。固定提交的模型目录与协议结构公开上下文、可配置上限和截断策略。Codex ResponsesApiRequest 字段未列独立 max_output_tokens。128000 继续作为本仓请求规划值，订阅上限和额度依账号与实际路由。此 Codex 型号目录仅列开启推理的档位。本仓保留已支持的固定档位集合。 [codex-models-v159](../SOURCES.md#codex-models-v159) · [codex-request-v159](../SOURCES.md#codex-request-v159) · [codex-model-info-v159](../SOURCES.md#codex-model-info-v159) · [o-codex-v159](../SOURCES.md#o-codex-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-12",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
