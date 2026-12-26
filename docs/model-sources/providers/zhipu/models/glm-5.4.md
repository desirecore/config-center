# glm-5.4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

国内原厂支持文本、图像、视频和文件输入，输出文本，提供函数调用和结构化输出。官网的 1M/128K 按十进制保守记为 1000000/128000。独立最大输入待核。国内 Anthropic Messages 按量 API 有精确型号示例，计价为人民币每百万 token 输入 8、输出 28、缓存命中 2，缓存存储限时免费。

国内 Chat Completions 强制开启思考，支持 low、high、max，默认 max，temperature=1.0、top_p=0.95，保留历史思考默认开启。Anthropic 接入通过现有 adaptive 形态和 output_config.effort 控档。按量 API 的 Anthropic 采样、强制工具选择及完整 thinking 回放合同待验。[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212) [glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)

Z.AI 国际套餐使用 api.z.ai，Lite、Pro、Max 的官方目录都列出该型号。Claude Code 的 `[1m]` 和压缩窗口是工具配置，本仓保留上游裸 ID。512000 窗口和 128000 输出均为本仓保守预算，单账号套餐限额待核。套餐额度按账户结算。[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)

## 2026-12-26 批次 159 复核

**compute/model-specs/zhipu.json** 国内标准参数表按精确型号列最大输出 131072。V2 模型事实记精确整数，V1 兼容投影维持旧同步预算 128000。国内和国际 Coding Plan 都记录 Claude Code 的 adaptive 兼容转换。这属于 Anthropic Messages 协议画像，普通按量 Key 的具体映射仍需实测。 [glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-messages-map-v159](../SOURCES.md#glm-cn-messages-map-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159)

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。原厂上线公告明确该型号与国内 Messages 接口以及 1M 模型上下文，保守客户端窗口 1000000。国内套餐示例解释 adaptive 与 effort 转换，普通按量 Key 的完整思考参数待核。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-launch-v159](../SOURCES.md#glm-cn-launch-v159)、[glm-cn-messages-map-v159](../SOURCES.md#glm-cn-messages-map-v159)

**compute/coding-plans/zhipu-coding.json** 国际 Coding Plan 公开精确型号及积分系数：输入 / 缓存输入 / 输出 4.6 / 1.1 / 16。积分按加权 token 除 10000，非高峰按标准积分一半。保留 512000 / 128000 客户端预算；普通短名在该兼容端点的单次硬限未公开。官方 1M 工具示例注明 [1m]，兼容端点采用裸 ID。 [glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159)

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
| `glm-5.4` | 1000000 / 128000 | 非计价主数据 | `id`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.contextWindow`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.maxOutputTokens`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.capabilities`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.supportsReasoning`→[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、`spec.extra.thinkingOnly`→[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212)、`spec.extra.adaptiveThinking`→[glm-cn-messages-map-v159](../SOURCES.md#glm-cn-messages-map-v159) | [glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)、[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-messages-map-v159](../SOURCES.md#glm-cn-messages-map-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159) | partial | `d61e203efeab81f502681c392ad52275d5018ee414ab5eb059e073daf91f19bc` |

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
| `glm-5.4` | 1000000 / 128000 | CNY：8 / 28 | `modelName`→[glm54-cn-anthropic-20261212](../SOURCES.md#glm54-cn-anthropic-20261212)、`inputPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、`outputPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、`extra.cacheHitPrice`→[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、`contextWindow`→[glm-cn-launch-v159](../SOURCES.md#glm-cn-launch-v159) | [glm54-cn-anthropic-20261212](../SOURCES.md#glm54-cn-anthropic-20261212)、[glm54-cn-pricing-20261212](../SOURCES.md#glm54-cn-pricing-20261212)、[glm54-cn-20261212](../SOURCES.md#glm54-cn-20261212)、[glm54-cn-migration-20261212](../SOURCES.md#glm54-cn-migration-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-launch-v159](../SOURCES.md#glm-cn-launch-v159)、[glm-cn-messages-map-v159](../SOURCES.md#glm-cn-messages-map-v159) | partial | `b1b7f3967558972e8e5f79238b061774b390dfd16a8bb235143375884b0d9d9c` |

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
    "thinkingOnly": true,
    "pricingNotes": "国际 Coding Plan 按输入、缓存输入、输出 token 加权后除以 10000 扣积分。发布的标准倍率为 4.6 / 1.1 / 16。非高峰模型用量按标准积分的 50% 抵扣，峰时为工作日 14:00–18:00（UTC+8）。"
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/zhipu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.4` | 512000 / 128000 | 套餐：未声明 / 未声明 | `modelName`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.adaptiveThinking`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.reasoning.defaultEffort`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.reasoning.supportedEfforts`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.thinkingOnly`→[glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、`extra.pricingNotes`→[glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159) | [glm54-intl-plan-20261212](../SOURCES.md#glm54-intl-plan-20261212)、[glm54-cn-plan-20261212](../SOURCES.md#glm54-cn-plan-20261212)、[glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159) | partial | `ac403414037a00b52f3c7d1cb2f97115deb174d5928a1c82673fa68300fac9a8` |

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
