# glm-5.4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

国内原厂支持文本、图像、视频和文件输入，输出文本，提供函数调用和结构化输出。官网的 1M/128K 按十进制保守记为 1000000/128000。独立最大输入待核。国内 Anthropic Messages 按量 API 有精确型号示例，计价为人民币每百万 token 输入 8、输出 28、缓存命中 2，缓存存储限时免费。

国内 Chat Completions 强制开启思考，支持 low、high、max，默认 max，temperature=1.0、top_p=0.95，保留历史思考默认开启。Anthropic 接入通过现有 adaptive 形态和 output_config.effort 控档。按量 API 的 Anthropic 采样、强制工具选择及完整 thinking 回放合同待验。[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212) [glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)

Z.AI 国际套餐使用 api.z.ai，Lite、Pro、Max 的官方目录都列出该型号。Claude Code 的 `[1m]` 和压缩窗口是工具配置，本仓保留上游裸 ID。512000 窗口和 128000 输出均为本仓保守预算，单账号套餐限额待核。套餐额度按账户结算。[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)

## 字段级来源记录

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-5.4"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "video_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "GLM-5.4，支持图像和视频理解的旗舰推理模型",
    "extra": {
      "adaptiveThinking": true,
      "thinkingOnly": true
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
        "high",
        "max"
      ],
      "defaultMode": "max"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.4` | 1000000 / 128000 | 非计价主数据 | `id`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.contextWindow`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.maxOutputTokens`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.capabilities`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.supportsReasoning`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.extra.thinkingOnly`→[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212) | [glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)、[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212) | partial | `d61e203efeab81f502681c392ad52275d5018ee414ab5eb059e073daf91f19bc` |

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-5.4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GLM-5.4，支持图像和视频理解的旗舰推理模型",
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 8,
  "outputPrice": 28,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "high",
        "max"
      ],
      "defaultEffort": "max"
    },
    "adaptiveThinking": true,
    "thinkingOnly": true,
    "cacheHitPrice": 2,
    "pricingNotes": "智谱国内 API，CNY/百万 tokens；缓存存储限时免费。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.4` | 1000000 / 128000 | CNY：8 / 28 | `modelName`→[glm54-cn-anthropic-20261212](../SOURCES.md#glm54-cn-anthropic-20261212)、`inputPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、`outputPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、`extra.cacheHitPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212) | [glm54-cn-anthropic-20261212](../SOURCES.md#glm54-cn-anthropic-20261212)、[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212) | partial | `b1b7f3967558972e8e5f79238b061774b390dfd16a8bb235143375884b0d9d9c` |

### compute/coding-plans/zhipu-coding.json

[查看配置](../../../../../compute/coding-plans/zhipu-coding.json) · [接入面说明](../access/coding-plans--zhipu-coding.md)

<!-- source-details: {"config":"compute/coding-plans/zhipu-coding.json","id":"glm-5.4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GLM-5.4，Z.AI 国际 GLM Coding Plan 接入",
  "contextWindow": 512000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "high",
        "max"
      ],
      "defaultEffort": "max"
    },
    "adaptiveThinking": true,
    "thinkingOnly": true
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/zhipu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.4` | 512000 / 128000 | 套餐：未声明 / 未声明 | `modelName`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.adaptiveThinking`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.reasoning.defaultEffort`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.reasoning.supportedEfforts`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.thinkingOnly`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212) | [glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212) | partial | `1cb4a5ebab3e1465ddddfdfaa3647008253ddca19dfb6568e3087812d2278dd7` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "zhipu",
  "checkedAt": "2026-12-12",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
