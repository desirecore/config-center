# qwen/qwen4-35b-a3b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

端点窗口最低 262144、输出上限最低 32768，预设采用两项保守共同值。平台独立最大输入待核。USD 0.024/0.144/0.0012 为当日挂牌价，托管商和量化选择会影响报价。部分端点不接受强制工具。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"qwen/qwen4-35b-a3b"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Qwen4-35B-A3B，支持文本、图像和视频输入的通义千问开源模型",
  "contextWindow": 262144,
  "maxOutputTokens": 32768,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 0.024,
  "outputPrice": 0.144,
  "extra": {
    "forcedToolChoiceUnsupported": true,
    "cachedInputPrice": 0.0012,
    "pricingNotes": "OpenRouter Models 挂牌价，USD/百万 tokens；价格随端点和量化选择变化。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen/qwen4-35b-a3b` | 262144 / 32768 | USD：0.024 / 0.144 | `modelName`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`inputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`outputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`extra.cachedInputPrice`→[or-models-20261212](../SOURCES.md#or-models-20261212)、`contextWindow`→[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212)、`maxOutputTokens`→[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212)、`extra.forcedToolChoiceUnsupported`→[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212) | partial | `1d74a951792fc419330deccb05b8abf64dd60d2e912411dc187ca4bda0e0052f` |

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
