# gemini-3.1-flash-lite：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.1-flash-lite`。
- 核验日期：2026-10-03；本轮增量复核仅覆盖明确列出的字段，其余接入面和参数保持各自状态。

## 2026-12-26 批次 151 核查

**原厂接入**　原厂正式版与 Preview、Image 具有不同的精确 ID。窗口字段暂用 1048576 规划，正式版最大输出 65536，推理可选 minimal、low、medium、high，默认 minimal。官方表的 2027-05-07 为最早可能停服日。 [g-31lite-v151](../SOURCES.md#g-31lite-v151) [g-31think-v151](../SOURCES.md#g-31think-v151) [g-deprecations-v151](../SOURCES.md#g-deprecations-v151)

**共享规格**　正式版单列且无 family 兜底，避免命中已退役预览和图像型号。仅 V2 保留独立输入上限 1048576，单次输出 65536，未声明总窗口，不加入自动路由。 [g-31lite-v151](../SOURCES.md#g-31lite-v151) [g-31think-v151](../SOURCES.md#g-31think-v151)

## 2026-12-26 批次 150 核查

旧记录曾将 2027-05-07 记作 `gemini-3.1-flash-lite` 稳定版停服日，并记录建议替代型号 [Gemini 3.5 Flash-Lite](gemini-3.5-flash-lite.md)。此前下线的 Preview 是另一个 ID。[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)

Standard 每百万 token 文本、图片和视频输入 0.25 美元，音频输入 0.50 美元，输出 1.50 美元。两类输入的缓存读分别为 0.025 和 0.05 美元，缓存存储每百万 token 每小时 1 美元。此前的缓存读数值 0.125 和 0.25 对应 Batch 未命中缓存的输入费率，本批已更正。[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)

## 适用接入面

- [compute/model-specs/google.json](../access/model-specs--google.md)

- [compute/providers/google.json](../access/providers--google.md)

## 2026-12-26 批次 160

Gemini API 生命周期表中的 2027-05-07 为最早可能停服日。保留稳定版预设，并登记 2027-03-07 复核确切公告。 [官方依据](../SOURCES.md#g-earliest-v160)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.1-flash-lite"} -->
```json
{
  "spec": {
    "maxOutputTokens": 65536,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "video_understanding",
      "audio_understanding",
      "code",
      "tool_use",
      "long_context",
      "fast"
    ],
    "serviceType": [
      "fast"
    ],
    "supportsReasoning": true,
    "description": "Gemini 3.1 Flash-Lite 正式版，支持多模态输入、结构化输出和工具调用，默认 minimal 思考。Google API 最早可能停服日期为 2027-05-07，确切日期以公告为准。",
    "extra": {
      "thinkingOnly": true
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-flash-lite` | 未声明 / 65536 | 非计价主数据 | `id`→[g-31lite-v151](../SOURCES.md#g-31lite-v151)、`spec.maxOutputTokens`→[g-31lite-v151](../SOURCES.md#g-31lite-v151)、`spec.supportsReasoning`→[g-31lite-v151](../SOURCES.md#g-31lite-v151)、`spec.extra.thinkingOnly`→[g-31think-v151](../SOURCES.md#g-31think-v151) | [g-31lite-v151](../SOURCES.md#g-31lite-v151)、[g-31think-v151](../SOURCES.md#g-31think-v151)、[g-limit-gemini-3-1-flash-lite-v157](../SOURCES.md#g-limit-gemini-3-1-flash-lite-v157) | partial | `bfe41954f3bf334adef6f1e6cf4b1ecbf7b6348759e419d10ddb3ebf95452eb3` |



各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-3.1-flash-lite"} -->
```json
{
  "contextWindow": 1048576,
  "maxOutputTokens": 65536,
  "serviceType": [
    "fast"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "video_understanding",
    "audio_understanding",
    "code",
    "tool_use",
    "long_context",
    "fast"
  ],
  "inputPrice": 0.25,
  "outputPrice": 1.5,
  "extra.audioInputPrice": 0.5,
  "extra.cachePricing": {
    "inputCacheRead": 0.025,
    "audioInputCacheRead": 0.05,
    "storagePerMillionTokensPerHour": 1
  },
  "description": "Google Gemini 3.1 Flash-Lite 稳定版，低成本高吞吐多模态模型，替代已关闭的 Preview 版本。Google API 最早可能于 2027-05-07 停服，确切日期以公告为准",
  "extra.reasoning": {
    "supportedEfforts": [
      "minimal",
      "low",
      "medium",
      "high"
    ],
    "defaultEffort": "minimal"
  },
  "extra.thinkingOnly": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-flash-lite` | 1048576 / 65536 | USD：0.25 / 1.5 | `modelName`→[g-31lite-v151](../SOURCES.md#g-31lite-v151)、`maxOutputTokens`→[g-31lite-v151](../SOURCES.md#g-31lite-v151)、`inputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`outputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.audioInputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.cachePricing`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.reasoning`→[g-31think-v151](../SOURCES.md#g-31think-v151)、`extra.thinkingOnly`→[g-31think-v151](../SOURCES.md#g-31think-v151)、`contextWindow`→[g-limit-gemini-3-1-flash-lite-v157](../SOURCES.md#g-limit-gemini-3-1-flash-lite-v157)、`extra.cachePricing.inputCacheRead`→[g-price-v157](../SOURCES.md#g-price-v157)、`extra.cachePricing.storagePerMillionTokensPerHour`→[g-price-v157](../SOURCES.md#g-price-v157)、`extra.cachePricing.audioInputCacheRead`→[g-price-v157](../SOURCES.md#g-price-v157) | [google-models](../SOURCES.md#google-models)、[gemini-3-1-flash-lite-limits](../SOURCES.md#gemini-3-1-flash-lite-limits)、[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)、[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、[g-31lite-v151](../SOURCES.md#g-31lite-v151)、[g-31think-v151](../SOURCES.md#g-31think-v151)、[g-deprecations-v151](../SOURCES.md#g-deprecations-v151)、[g-limit-gemini-3-1-flash-lite-v157](../SOURCES.md#g-limit-gemini-3-1-flash-lite-v157)、[g-price-v157](../SOURCES.md#g-price-v157)、[google-g-schema-v158](../SOURCES.md#google-g-schema-v158)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)、[google-g-life-v158](../SOURCES.md#google-g-life-v158)、[g-earliest-v160](../SOURCES.md#g-earliest-v160) | partial | `a032445fe1a608e665d4a3057e1e62a7a7e0bf09bc1da68cd91fe00390c4cbac` |

## 早期输出上限核查

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。Standard 文本输入、输出、缓存读为 0.25 / 1.5 / 0.025 美元/百万 token，缓存存储按百万 token 小时为 1 美元。音频与阶梯另计。 [g-limit-gemini-3-1-flash-lite-v157](../SOURCES.md#g-limit-gemini-3-1-flash-lite-v157) · [g-price-v157](../SOURCES.md#g-price-v157) · [g-31lite-v151](../SOURCES.md#g-31lite-v151)
- `compute/model-specs/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。 [g-limit-gemini-3-1-flash-lite-v157](../SOURCES.md#g-limit-gemini-3-1-flash-lite-v157) · [g-31lite-v151](../SOURCES.md#g-31lite-v151)

## 2026-12-26 批次 158 复核

- `compute/providers/google.json`。原生 GenerateContent 的 temperature 与 topP 默认由具体模型返回，取消固定采样值。 [google-g-schema-v158](../SOURCES.md#google-g-schema-v158) · [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) · [google-g-life-v158](../SOURCES.md#google-g-life-v158)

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
