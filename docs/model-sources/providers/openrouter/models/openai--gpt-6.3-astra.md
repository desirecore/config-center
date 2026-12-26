# openai/gpt-6.3-astra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

各公开端点为 1050000 窗口、922000 最大输入及 128000 最大输出。模型列表的 Standard 价按每百万 token 为 USD 8/40，缓存读 0.40、写 10。长输入阶及 Fast 各自收费。平台不公开默认固定 effort，预设使用常规对话接口。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。长上下文分界 min_prompt_tokens=272000，输入/输出/缓存读/写为 16/60/0.8/20。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-openai-gpt-6-3-astra](../SOURCES.md#or-v157-openai-gpt-6-3-astra)

## 批次 158 复核

**`compute/providers/openrouter.json`** 模型目录及 5 条公开端点均未列 temperature 和 top_p。本仓在此接入省略这两项，让路由遵循上游默认值；后续新增端点需再核。 [or-route-v158-openai-gpt-6-3-astra](../SOURCES.md#or-route-v158-openai-gpt-6-3-astra)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"openai/gpt-6.3-astra"} -->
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
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.4,
    "cacheWritePrice": 10,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。长上下文分界 min_prompt_tokens=272000，输入/输出/缓存读/写为 16/60/0.8/20。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `openai/gpt-6.3-astra` | 1050000 / 128000 | USD：8 / 40 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-openai-gpt-6-3-astra](../SOURCES.md#or-v157-openai-gpt-6-3-astra)、`maxOutputTokens`→[or-v157-openai-gpt-6-3-astra](../SOURCES.md#or-v157-openai-gpt-6-3-astra)、`extra.cacheWritePrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.thinkingOnly`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.reasoning.supportedEfforts`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.samplingParametersDeprecated`→[or-route-v158-openai-gpt-6-3-astra](../SOURCES.md#or-route-v158-openai-gpt-6-3-astra) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-astra-endpoints-20261212](../SOURCES.md#or-astra-endpoints-20261212)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-openai-gpt-6-3-astra](../SOURCES.md#or-v157-openai-gpt-6-3-astra)、[or-route-v158-openai-gpt-6-3-astra](../SOURCES.md#or-route-v158-openai-gpt-6-3-astra)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158) | partial | `4ceef1f88c337684e48a83e91bc0c4c0ce2bc78de5bce9a2c4ccd1d23794a4e4` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
