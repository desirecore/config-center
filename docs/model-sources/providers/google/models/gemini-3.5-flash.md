# gemini-3.5-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.5-flash`。
- 首次核验于 2026-10-03，2026-12-26 仅复核下文列出的变更。

## 2026-12-26 批次 150 核查

已单列转发目标 [`gemini-3.6-flash`](gemini-3.6-flash.md) 的预设和费率。本 ID 的价格字段仅为历史快照，已在配置中标明。[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)

## 适用接入面

- [compute/providers/google.json](../access/providers--google.md)
- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-3.5-flash"} -->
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
  "extra.pricingNotes": "Google API 已转发至 gemini-3.6-flash。移除历史快照价格，转发后的结算以渠道账单为准。",
  "extra.reasoning": {
    "supportedEfforts": [
      "minimal",
      "low",
      "medium",
      "high"
    ],
    "defaultEffort": "medium"
  },
  "extra.thinkingOnly": true,
  "extra.samplingParametersDeprecated": true,
  "description": "Gemini 3.5 Flash 兼容标识，Google API 自动转发至 gemini-3.6-flash"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.5-flash` | 1048576 / 65536 | USD：未声明 / 未声明 | `modelName`→[google-models](../SOURCES.md#google-models)、`maxOutputTokens`→[gemini-3-5-flash-limits](../SOURCES.md#gemini-3-5-flash-limits)、`extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`extra.reasoning.defaultEffort`→[google-flash35-guide-20261226](../SOURCES.md#google-flash35-guide-20261226)、`extra.reasoning.supportedEfforts`→[google-flash35-guide-20261226](../SOURCES.md#google-flash35-guide-20261226)、`contextWindow`→[g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157) | [google-models](../SOURCES.md#google-models)、[gemini-3-5-flash-limits](../SOURCES.md#gemini-3-5-flash-limits)、[google-flash35-20261226](../SOURCES.md#google-flash35-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[google-flash35-guide-20261226](../SOURCES.md#google-flash35-guide-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)、[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)、[g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157)、[g-lifecycle-v157](../SOURCES.md#g-lifecycle-v157) | partial | `62f68b5a93345f6890d20cc3b41ed536efe73f9041fd27e3261abe736c685326` |

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.5-flash"} -->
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
  "spec.extra": {
    "thinkingOnly": true,
    "samplingParametersDeprecated": true
  },
  "spec.description": "Gemini 3.5 Flash 兼容标识，Google API 自动转发至 gemini-3.6-flash"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.5-flash` | 1048576 / 65536 | 非计价主数据 | `id`→[google-models](../SOURCES.md#google-models)、`spec.maxOutputTokens`→[gemini-3-5-flash-limits](../SOURCES.md#gemini-3-5-flash-limits)、`spec.extra.thinkingOnly`→[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、`spec.extra.samplingParametersDeprecated`→[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、`spec.contextWindow`→[g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157)、`spec.supportsReasoning`→[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | [google-models](../SOURCES.md#google-models)、[gemini-3-5-flash-limits](../SOURCES.md#gemini-3-5-flash-limits)、[google-flash35-20261226](../SOURCES.md#google-flash35-20261226)、[google-thinking-20261226](../SOURCES.md#google-thinking-20261226)、[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)、[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)、[g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157)、[g-lifecycle-v157](../SOURCES.md#g-lifecycle-v157)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)、[google-g-life-v158](../SOURCES.md#google-g-life-v158) | partial | `cf0074cb547f1998c80ebf0713b196a3a67ad924c091e5ef14cfada0e2b136a3` |

## 本轮补充核验

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 本轮补充核验

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 2026-12-26 复核

Google 于 2026-10-08 公告弃用此 ID，现有 API 仍会将请求转发到 `gemini-3.6-flash`。保留原 ID 供兼容使用，当前转发的实际结算价格未单列。原价格和缓存费率仅保留为历史快照，未作为现价核实。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) [google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226) [google-flash35-20261226](../SOURCES.md#google-flash35-20261226)

Google 已弃用 temperature、top_p 和 top_k。直连与共享规格移除采样默认值并声明弃用约束。思考档位为 minimal、low、medium、high，默认 medium，不提供关闭选项。[google-flash-params-20261226](../SOURCES.md#google-flash-params-20261226) [google-thinking-20261226](../SOURCES.md#google-thinking-20261226) [google-flash35-guide-20261226](../SOURCES.md#google-flash35-guide-20261226)

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。旧 API ID 仍转发到 gemini-3.6-flash。移除历史价格，原本每百万 token 输入 1.5、输出 9、缓存读 0.75 美元只供回看。 [g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157) · [g-lifecycle-v157](../SOURCES.md#g-lifecycle-v157) · [google-flash35-20261226](../SOURCES.md#google-flash35-20261226)
- `compute/model-specs/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。Google 确认旧 API ID 仍转发到 gemini-3.6-flash。 [g-limit-gemini-3-5-flash-v157](../SOURCES.md#g-limit-gemini-3-5-flash-v157) · [g-lifecycle-v157](../SOURCES.md#g-lifecycle-v157) · [google-flash35-20261226](../SOURCES.md#google-flash35-20261226)

## 2026-12-26 批次 158 复核

- `compute/model-specs/google.json`。按原厂思考档位核对该版本或实际转发目标的推理能力。采样默认由型号记录决定。 [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) · [google-g-life-v158](../SOURCES.md#google-g-life-v158)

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
