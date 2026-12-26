# google/gemini-4-neon：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

平台窗口 1048576，AI Studio Standard 单次输出上限 65536，Vertex 与部分服务档列出 943718，本仓按 65536 设置。Standard 挂牌价 USD 3/15、缓存读 0.15，Flex 与 Priority 分开计。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-4-neon](../SOURCES.md#or-v157-google-gemini-4-neon)

## 批次 158 复核

**`compute/providers/openrouter.json`** 公开 5 条路由中分别有 5 条和 5 条列出 temperature、top_p。实际执行随上游与推理模式变化，保留现有客户端兼容省略策略，不标作托管平台统一禁用。 [or-route-v158-google-gemini-4-neon](../SOURCES.md#or-route-v158-google-gemini-4-neon)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)

## 2026-12-26 批次 159 复核

**实际接入** 路由公布 temperature 与 top_p 请求字段。兼容名单仅描述入参，未证明后端在思考模式下实际采纳。 [or-neon-route-v159](../SOURCES.md#or-neon-route-v159)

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
| `google/gemini-4-neon` | 1048576 / 65536 | USD：3 / 15 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-google-gemini-4-neon](../SOURCES.md#or-v157-google-gemini-4-neon)、`maxOutputTokens`→[or-v157-google-gemini-4-neon](../SOURCES.md#or-v157-google-gemini-4-neon)、`extra.thinkingOnly`→[or-catalog-v157](../SOURCES.md#or-catalog-v157) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-neon-endpoints-20261212](../SOURCES.md#or-neon-endpoints-20261212)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-google-gemini-4-neon](../SOURCES.md#or-v157-google-gemini-4-neon)、[or-route-v158-google-gemini-4-neon](../SOURCES.md#or-route-v158-google-gemini-4-neon)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)、[or-optional-fields-v158](../SOURCES.md#or-optional-fields-v158)、[or-sampling-boundary-v158](../SOURCES.md#or-sampling-boundary-v158)、[or-neon-route-v159](../SOURCES.md#or-neon-route-v159) | partial | `f61356ddd50f4e4a370ceafdfd7b89545cfbeb0206323f223be91c5e60279772` |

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
