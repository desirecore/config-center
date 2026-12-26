# qwen/qwen4-35b-a3b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

端点窗口最低 262144、输出上限最低 32768，预设采用两项保守共同值。平台独立最大输入待核。USD 0.024/0.144/0.0012 为当日挂牌价，托管商和量化选择会影响报价。部分端点不接受强制工具。 本页费率均为每百万 token。平台动态选路与实际账单待验。使用对应 slug 与原厂精确绑定，权限、默认参数和价格均以 OpenRouter 合同为准。

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。当前报价对应 Venice FP8，未单列缓存读，其他端点价格不混用。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 20 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-qwen-qwen4-35b-a3b](../SOURCES.md#or-v157-qwen-qwen4-35b-a3b)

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
  "inputPrice": 0.02,
  "outputPrice": 0.15,
  "extra": {
    "forcedToolChoiceUnsupported": true,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。当前报价对应 Venice FP8，未单列缓存读，其他端点价格不混用。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen/qwen4-35b-a3b` | 262144 / 32768 | USD：0.02 / 0.15 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-qwen-qwen4-35b-a3b](../SOURCES.md#or-v157-qwen-qwen4-35b-a3b)、`maxOutputTokens`→[or-v157-qwen-qwen4-35b-a3b](../SOURCES.md#or-v157-qwen-qwen4-35b-a3b)、`extra.forcedToolChoiceUnsupported`→[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212) | [or-models-20261212](../SOURCES.md#or-models-20261212)、[or-qwen-a3b-endpoints-20261212](../SOURCES.md#or-qwen-a3b-endpoints-20261212)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-qwen-qwen4-35b-a3b-20261226](../SOURCES.md#or-qwen-qwen4-35b-a3b-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-qwen-qwen4-35b-a3b](../SOURCES.md#or-v157-qwen-qwen4-35b-a3b) | partial | `7b0bf32dc84dd899979d79a4a97084d4104cbebd0293f75f09df220e9fd0c98c` |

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
