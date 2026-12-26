# gemini-4-neon：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

Google GenerateContent 接收文本、图像、视频、音频和文档，输出文本。统一窗口 1048576，普通同步和流式单次输出 65536；长解码使用续传，当前预设使用单次预算。长解码的上限为 1048576，不用该值代替单次输出。

官方支持 low、medium、high（默认）、xhigh。原生接入只启用现有客户端已验证方向的 low/medium/high。已弃用自定义采样，服务器忽略范围内的 temperature/top_p/top_k，越界值可报错。官方支持函数调用、结构化输出和思考摘要，账号与文件上传仍待验。

Standard 付费美元每百万 token 输入 3、输出 15、隐式缓存读 0.15。无免费层。Google 公告从 2027-01-12 调整 Gemini 4 缓存策略，本批使用现行费率。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 2027-01-12 缓存变更预告

2026-12-26 复核 Google API 的 [Gemini 4 缓存写入公告](../SOURCES.md#google-cache-writes-v150)。2027-01-12 起，新写入缓存的 token 按服务档基础输入价的 1.25 倍计，缓存读维持 0.05 倍。自动缓存默认开启，读折扣资格默认至少 5 分钟。可逐次关闭新写入。该变更不涉及 Batch，未提前调整现行配置，也不推及 OpenRouter。

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-4-neon"} -->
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
    "description": "Gemini 4 Neon，支持多模态输入及长程推理",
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
| `gemini-4-neon` | 1048576 / 65536 | 非计价主数据 | `id`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`spec.contextWindow`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`spec.maxOutputTokens`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`spec.capabilities`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`spec.supportsReasoning`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`spec.extra.thinkingOnly`→[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、`spec.extra.samplingParametersDeprecated`→[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212) | [google-neon-20261212](../SOURCES.md#google-neon-20261212)、[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、[google-long-decode-20261212](../SOURCES.md#google-long-decode-20261212) | partial | `e4ef66e99d03de3fe636156f317205b87c2248a66a92d4ef6f283539410beb77` |

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-4-neon"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Gemini 4 Neon，支持多模态输入及长程推理",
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
  "inputPrice": 3,
  "outputPrice": 15,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.15,
    "pricingNotes": "Gemini API Standard USD/百万 tokens。无免费层；当前仅隐式缓存。普通单次输出65536，不启用 long decode。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-4-neon` | 1048576 / 65536 | USD：3 / 15 | `modelName`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`contextWindow`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`maxOutputTokens`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`capabilities`→[google-neon-20261212](../SOURCES.md#google-neon-20261212)、`extra.reasoning.defaultEffort`→[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、`extra.thinkingOnly`→[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、`extra.samplingParametersDeprecated`→[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、`inputPrice`→[google-pricing-20261212](../SOURCES.md#google-pricing-20261212)、`outputPrice`→[google-pricing-20261212](../SOURCES.md#google-pricing-20261212)、`extra.cachedInputPrice`→[google-pricing-20261212](../SOURCES.md#google-pricing-20261212)、`extra.reasoning.supportedEfforts`→[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | [google-neon-20261212](../SOURCES.md#google-neon-20261212)、[google-neon-guide-20261212](../SOURCES.md#google-neon-guide-20261212)、[google-pricing-20261212](../SOURCES.md#google-pricing-20261212)、[google-long-decode-20261212](../SOURCES.md#google-long-decode-20261212)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | partial | `765ca3d52a761b02c2c30f25fcb500bbf0cf3fa657da0fc2cde83e0e12cb7ac0` |

## 2026-12-26 批次 158 复核

- `compute/providers/google.json`。公开档位表包含 xhigh，当前接入保留客户端原有显式子集。默认 high，长输出按接入协议适配。 [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-12",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
