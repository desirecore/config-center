# gemini-helium 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google 官方文档，未进行账号调用。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)

2026-12-18 发布稳定版。Google GenerateContent 接收文本、图片、视频、音频和文档，返回文本。原厂支持函数调用、结构化输出、代码执行和 Google Search。统一窗口 1048576 由输入、思考和输出共用。单次流式及非流式上限均为 65536，超出时需要续传。当前预设使用单次预算。[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226) [google-long-decode-20261226](../SOURCES.md#google-long-decode-20261226)

原生思考为 minimal、low、medium、high（默认）、xhigh。minimal 仍有思考，不支持关闭。Google 建议移除 temperature、top_p、top_k 和 candidate_count。多轮对话须原样保留思考签名。[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)

DesireCore v10.0.218 的 pi-session-builder.ts 和 v10.0.229 的 pi-governed-stream.ts 会为显式思考档位注入预算。两版锁定的 pi-ai 1.7.0 和 1.10.0 中，google-shared.js 对无数字代际的 Helium 使用 thinkingBudget，Google 将其映射到最近档位并返回警告。xhigh 使用与 high 相同的预算，直连仅预置 minimal 至 high。档位映射、工具回放、视频处理和文件上传仍待实测。共享规格保留五档，自动路由及默认参考均关闭。托管限制见 [OpenRouter](../../openrouter/models/google--gemini-helium.md)。

Standard 付费层每百万 token 为输入 1.50、输出 7.50（含思考）、隐式缓存读 0.075 美元，另有免费层。显式缓存不可用。工具费用另计。2027-01-12 的缓存写入变更尚未生效。[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-helium"} -->
```json
{
  "spec": {
    "contextWindow": 1048576,
    "maxOutputTokens": 65536,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "video_understanding",
      "audio_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Gemini Helium，支持多模态输入、编程和工具调用，输入、思考与输出共享 1048576 token 窗口",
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
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultMode": "high"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-helium` | 1048576 / 65536 | 非计价主数据 | `id`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`spec.contextWindow`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`spec.maxOutputTokens`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`spec.capabilities`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`spec.supportsReasoning`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`spec.extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`spec.extra.samplingParametersDeprecated`→[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226) | [google-helium-20261226](../SOURCES.md#google-helium-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) | partial | `13867d3d6fc163ae84d6b697b14f4db3fa5acdee126f332da2b7c980b8d4d62f` |

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-helium"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini Helium，支持多模态输入、编程和工具调用，输入、思考与输出共享 1048576 token 窗口",
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding",
    "audio_understanding"
  ],
  "inputPrice": 1.5,
  "outputPrice": 7.5,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "minimal",
        "low",
        "medium",
        "high"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.075,
    "pricingNotes": "Gemini API Standard 付费层，美元/百万 token。输出包含思考，仅支持隐式缓存。单次输出上限 65536，续传长输出另需适配。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-helium` | 1048576 / 65536 | USD：1.5 / 7.5 | `modelName`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`contextWindow`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`maxOutputTokens`→[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226)、`capabilities`→[google-helium-20261226](../SOURCES.md#google-helium-20261226)、`extra.reasoning.defaultEffort`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.samplingParametersDeprecated`→[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226)、`inputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`outputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.cachedInputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.reasoning.supportedEfforts`→[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | [google-helium-20261226](../SOURCES.md#google-helium-20261226)、[google-helium-guide-20261226](../SOURCES.md#google-helium-guide-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、[google-long-decode-20261226](../SOURCES.md#google-long-decode-20261226)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | partial | `946c9acdfe0e1d9b6f61e4a15bc5859400db8db5ee3f6080abf02589c565df4d` |

## 2026-12-26 批次 158 复核

- `compute/providers/google.json`。公开档位表包含 xhigh，当前接入保留客户端原有显式子集。默认 high，长输出按接入协议适配。 [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
