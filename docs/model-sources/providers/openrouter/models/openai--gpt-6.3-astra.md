# openai/gpt-6.3-astra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

各公开端点为 1050000 窗口、922000 最大输入及 128000 最大输出。模型列表的 Standard 价按每百万 token 为 USD 8/40，缓存读 0.40、写 10。长输入阶及 Fast 各自收费。平台不公开默认固定 effort，预设使用常规对话接口。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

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
    "pricingNotes": "OpenRouter Standard USD/百万 tokens。缓存写10；长输入阶从目录 min_prompt_tokens=272000 记录，输入16、输出60、缓存读0.80、缓存写20；Fast 使用独立端点费率。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `openai/gpt-6.3-astra` | 1050000 / 128000 | USD：8 / 40 | `modelName`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`inputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`outputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`extra.cachedInputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`contextWindow`→[or-astra-endpoints-20261212](../SOURCES.md#or-astra-endpoints-20261212)、`maxOutputTokens`→[or-astra-endpoints-20261212](../SOURCES.md#or-astra-endpoints-20261212) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-astra-endpoints-20261212](../SOURCES.md#or-astra-endpoints-20261212) | partial | `d8a1817af95e03ab2f47c7d0fcd2e872714f4744d0f604e358097bb0f7a61527` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-12-12",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
