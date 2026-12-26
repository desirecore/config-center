# z-ai/glm-5.4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

平台窗口 1048576。公开路由的输出上限介于 131072 和 943718，本仓以共同可用的 131072 为预算。部分端点不接受强制工具，按共同子集配置。USD 1.4/4.4/0.26 是列表挂牌价，PrimeIntellect 及部分区域端点另有价格。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 25 个公开端点。目录未标到期。 contextWindow 1048576 → 262144。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-4](../SOURCES.md#or-v157-z-ai-glm-5-4)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"z-ai/glm-5.4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GLM-5.4，支持图像和视频理解的旗舰推理模型",
  "contextWindow": 262144,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 1.4,
  "outputPrice": 4.4,
  "extra": {
    "thinkingOnly": true,
    "forcedToolChoiceUnsupported": true,
    "cachedInputPrice": 0.26,
    "pricingNotes": "OpenRouter Models 挂牌价，USD/百万 tokens；端点费率和上限可异。"
  },
  "modelName": "z-ai/glm-5.4"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `z-ai/glm-5.4` | 262144 / 131072 | USD：1.4 / 4.4 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`maxOutputTokens`→[or-v157-z-ai-glm-5-4](../SOURCES.md#or-v157-z-ai-glm-5-4)、`extra.forcedToolChoiceUnsupported`→[or-glm54-endpoints-20261212](../SOURCES.md#or-glm54-endpoints-20261212)、`contextWindow`→[or-v157-z-ai-glm-5-4](../SOURCES.md#or-v157-z-ai-glm-5-4)、`extra.thinkingOnly`→[or-catalog-v157](../SOURCES.md#or-catalog-v157) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-glm54-endpoints-20261212](../SOURCES.md#or-glm54-endpoints-20261212)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-4](../SOURCES.md#or-v157-z-ai-glm-5-4) | partial | `f9ada613221ae1d60e798d1ca373b67f295b66dd41e7cfff9ba9875b7a596225` |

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
