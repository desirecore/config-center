# minimax/minimax-m4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

MiniMax 端点为 1000000 窗口、524288 最大输出，独立最大输入未列出。公共目录明确不接受 required/指定函数选项。挂牌价 USD 0.8/3.1/0.05，当前单一端点。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 3 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-minimax-minimax-m4](../SOURCES.md#or-v157-minimax-minimax-m4)

## 批次 158 复核

**`compute/providers/openrouter.json`** OpenRouter 此精确 ID 的 reasoning.mandatory 为 true，档位 max、xhigh、high、medium、low。托管推理约束和 MiniMax 订阅套餐分别验证。 [or-route-v158-minimax-minimax-m4](../SOURCES.md#or-route-v158-minimax-minimax-m4)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"minimax/minimax-m4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "MiniMax M4，支持视觉理解和长上下文的旗舰推理模型",
  "contextWindow": 1000000,
  "maxOutputTokens": 524288,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 0.8,
  "outputPrice": 3.1,
  "extra": {
    "thinkingOnly": true,
    "forcedToolChoiceUnsupported": true,
    "cachedInputPrice": 0.05,
    "pricingNotes": "OpenRouter MiniMax 端点挂牌价，USD/百万 tokens。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `minimax/minimax-m4` | 1000000 / 524288 | USD：0.8 / 3.1 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-minimax-minimax-m4](../SOURCES.md#or-v157-minimax-minimax-m4)、`maxOutputTokens`→[or-v157-minimax-minimax-m4](../SOURCES.md#or-v157-minimax-minimax-m4)、`extra.forcedToolChoiceUnsupported`→[or-m4-endpoints-20261212](../SOURCES.md#or-m4-endpoints-20261212)、`extra.thinkingOnly`→[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-m4-endpoints-20261212](../SOURCES.md#or-m4-endpoints-20261212)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-minimax-minimax-m4](../SOURCES.md#or-v157-minimax-minimax-m4)、[or-route-v158-minimax-minimax-m4](../SOURCES.md#or-route-v158-minimax-minimax-m4)、[or-metadata-effort-v158](../SOURCES.md#or-metadata-effort-v158) | partial | `8d47059e903cfb82213a1853a02b258adb029935c73fe6fa3ae810aa7ab4e37b` |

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
