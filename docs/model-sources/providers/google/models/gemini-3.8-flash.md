# gemini-3.8-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.8-flash`。
- 首次核验于 2026-10-03，2026-12-26 仅复核下文列出的变更。

## 2026-12-26 批次 150 核查

本次直连预设补入 2027-01-01 生效的 Standard 具体费率提醒。当前仍用 2026-12-31 前的优惠价。[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)

## 适用接入面

- [compute/providers/google.json](../access/providers--google.md)
- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-3.8-flash"} -->
```json
{
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "ultra_long_context",
    "tool_use",
    "fast"
  ],
  "inputPrice": 0.75,
  "outputPrice": 3.75,
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high"
    ],
    "defaultEffort": "medium"
  },
  "extra.cachePricing": {
    "inputCacheRead": 0.075
  },
  "extra.pricingNotes": "Google Standard 每百万 token 输入、输出和缓存读分别为 0.75、3.75、0.075 美元。2027-01-01 起分别为 1.50、7.50、0.15 美元。缓存存储每百万 token 每小时由 0.50 调至 1.00 美元。",
  "extra.thinkingOnly": true,
  "extra.samplingParametersDeprecated": true,
  "description": "Google 最新稳定版 Flash，面向长程编程和智能体任务，1M 上下文"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.8-flash` | 1048576 / 65536 | USD：0.75 / 3.75 | `modelName`→[google-models](../SOURCES.md#google-models)、`maxOutputTokens`→[gemini-3-8-flash-limits](../SOURCES.md#gemini-3-8-flash-limits)、`extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`extra.reasoning.defaultEffort`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.reasoning.supportedEfforts`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`inputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`outputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.cachePricing.inputCacheRead`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`contextWindow`→[g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157) | [google-models](../SOURCES.md#google-models)、[gemini-3-8-flash-limits](../SOURCES.md#gemini-3-8-flash-limits)、[google-flash38-20261226](../SOURCES.md#google-flash38-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、[g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157)、[g-price-v157](../SOURCES.md#g-price-v157) | partial | `709c37cb8fd2926c1a7b8ff56d9298fe021257c97e6e864fbc9b3ab5f3c057f2` |

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.8-flash"} -->
```json
{
  "spec.contextWindow": 1048576,
  "spec.maxOutputTokens": 65536,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "video_understanding",
    "audio_understanding",
    "ultra_long_context",
    "tool_use",
    "fast"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 10,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "low",
      "medium",
      "high"
    ],
    "defaultMode": "medium"
  },
  "spec.extra": {
    "thinkingOnly": true,
    "samplingParametersDeprecated": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.8-flash` | 1048576 / 65536 | 非计价主数据 | `id`→[google-models](../SOURCES.md#google-models)、`spec.maxOutputTokens`→[gemini-3-8-flash-limits](../SOURCES.md#gemini-3-8-flash-limits)、`spec.extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`spec.extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`spec.contextWindow`→[g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157)、`spec.supportsReasoning`→[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | [google-models](../SOURCES.md#google-models)、[gemini-3-8-flash-limits](../SOURCES.md#gemini-3-8-flash-limits)、[google-flash38-20261226](../SOURCES.md#google-flash38-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | partial | `4a47e1fa5e18e6482ec759400a5297187c0c125d69ce75cb9db6f77e54b2d62b` |

## 早期输出上限核查

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 2026-12-26 复核

Google Standard 每百万 token 的输入、输出及缓存读为 0.75、3.75、0.075 美元。2027-01-01 起分别为 1.50、7.50、0.15 美元，尚未采用新费率。[google-flash38-20261226](../SOURCES.md#google-flash38-20261226)

Google 已弃用 temperature、top_p 和 top_k。直连与共享规格移除采样默认值并声明弃用约束。思考档位为 low、medium、high，默认 medium，不提供关闭选项。[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226) [google-thinking-20261226](../SOURCES.md#google-thinking-20261226)

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。Standard 文本输入、输出、缓存读为 0.75 / 3.75 / 0.075 美元/百万 token，缓存存储按百万 token 小时为 0.5 美元。音频与阶梯另计。2027-01-01 起输入、输出、缓存读为 1.50 / 7.50 / 0.15 美元，按生效日复查。 [g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157) · [g-price-v157](../SOURCES.md#g-price-v157) · [google-flash38-20261226](../SOURCES.md#google-flash38-20261226)
- `compute/model-specs/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。 [g-limit-gemini-3-8-flash-v157](../SOURCES.md#g-limit-gemini-3-8-flash-v157) · [google-flash38-20261226](../SOURCES.md#google-flash38-20261226)

## 2026-12-26 批次 158 复核

- `compute/model-specs/google.json`。按原厂思考档位核对该版本或实际转发目标的推理能力。采样默认由型号记录决定。 [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
