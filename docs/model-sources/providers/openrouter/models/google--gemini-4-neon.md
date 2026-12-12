# google/gemini-4-neon：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

平台窗口 1048576，AI Studio Standard 单次输出上限 65536，Vertex 与部分服务档列出 943718，本仓按 65536 设置。Standard 挂牌价 USD 3/15、缓存读 0.15，Flex 与 Priority 分开计。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"google/gemini-4-neon"} -->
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
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.15,
    "pricingNotes": "OpenRouter Models 挂牌价，USD/百万 tokens。按普通端点的65536输出预算配置，Flex、Priority和托管长输出各按实际端点。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `google/gemini-4-neon` | 1048576 / 65536 | USD：3 / 15 | `modelName`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`inputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`outputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`extra.cachedInputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`contextWindow`→[or-neon-endpoints-20261212](../SOURCES.md#or-neon-endpoints-20261212)、`maxOutputTokens`→[or-neon-endpoints-20261212](../SOURCES.md#or-neon-endpoints-20261212) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-neon-endpoints-20261212](../SOURCES.md#or-neon-endpoints-20261212) | partial | `f61356ddd50f4e4a370ceafdfd7b89545cfbeb0206323f223be91c5e60279772` |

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
