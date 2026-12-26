# coze-2-2-turbo-261215 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

使用官网明列的完整日期 ID，未推断其他日期或短别名。Chat API 支持 low、high、max，默认 high，none 关闭思考。temperature 固定 1，top_p 固定 0.95，预置不发送采样默认值。支持结构化输出和函数调用。

官网给出 1024K 上下文、1024K 最大输入、256K 最大思维链和 256K 最大输出。官网明确 256K 为 262144，默认输出同为 262144，回答和思维链共用额度。 窗口和最大输入按 1048576 登记，最大输出为 262144。

火山方舟北京按量接口使用常规在线推理价，人民币每百万 token 非音频输入 3、缓存命中 0.15，音频输入 45、缓存命中 2.25，输出 15。缓存存储每百万 token 每小时 0.017 元。音视频输入转换、工具回放和实际账单待验。

## 2026-12-26 批次 154 复核

**北京按量** 本仓精简按量预设。当前按量目录仍有对应版本，不表示上游停服。移出按量预设，仅在此入口登记清退。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v154](../SOURCES.md#ark-eos-v154)

## 字段级来源记录

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"coze-2-2-turbo-261215"} -->
```json
{
  "spec": {
    "contextWindow": 1048576,
    "maxOutputTokens": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "agent",
      "long_context",
      "video_understanding",
      "audio_understanding"
    ],
    "serviceType": [
      "chat",
      "reasoning",
      "vision"
    ],
    "supportsReasoning": true,
    "description": "Coze 2.2 Turbo，火山方舟多模态推理与工具调用模型，支持图像、视频和音频输入"
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "off",
        "low",
        "high",
        "max"
      ],
      "defaultMode": "high"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `coze-2-2-turbo-261215` | 1048576 / 262144 | 非计价主数据 | `id`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`spec.contextWindow`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`spec.maxOutputTokens`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`spec.capabilities`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`spec.supportsReasoning`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226) | [volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226) | partial | `2279321886862d43dda82bb7a483dc997161be441370f7250cf3a2ca6bbc3b34` |

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"coze-2-2-turbo-261215"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "Coze 2.2 Turbo，火山方舟多模态推理与工具调用模型，支持图像、视频和音频输入",
  "contextWindow": 1048576,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context",
    "video_understanding",
    "audio_understanding"
  ],
  "inputPrice": 3,
  "outputPrice": 15,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "none",
        "low",
        "high",
        "max"
      ],
      "defaultEffort": "high"
    },
    "samplingParametersDeprecated": true,
    "cacheHitPrice": 0.15,
    "audioInputPrice": 45,
    "audioCachedInputPrice": 2.25,
    "cacheStoragePricePerMillionTokenHour": 0.017,
    "pricingNotes": "火山方舟在线推理常规价，人民币每百万 token，缓存存储另按每百万 token 每小时计费。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `coze-2-2-turbo-261215` | 1048576 / 262144 | CNY：3 / 15 | `modelName`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`contextWindow`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`maxOutputTokens`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`capabilities`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`extra.reasoning.defaultEffort`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`extra.reasoning.supportedEfforts`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`extra.samplingParametersDeprecated`→[volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、`inputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`outputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.cacheHitPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.audioInputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.audioCachedInputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.cacheStoragePricePerMillionTokenHour`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226) | [volcengine-turbo-20261226](../SOURCES.md#volcengine-turbo-20261226)、[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226) | partial | `bd890cf91a276b46e70e18ddb59ebfa18ed0168b16e1e1332c0d6e7891458ef4` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
