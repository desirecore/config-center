# gemini-3.1-flash-lite：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.1-flash-lite`。
- 核验日期：2026-10-03；本轮增量复核仅覆盖明确列出的字段，其余接入面和参数保持各自状态。

## 2026-12-26 批次 150 核查

Google API 公告将于 2027-05-07 关闭稳定版 `gemini-3.1-flash-lite`，建议迁移到 [Gemini 3.5 Flash-Lite](gemini-3.5-flash-lite.md)。此前下线的 Preview 是另一个 ID。[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)

Standard 每百万 token 文本、图片和视频输入 0.25 美元，音频输入 0.50 美元，输出 1.50 美元。两类输入的缓存读分别为 0.025 和 0.05 美元，缓存存储每百万 token 每小时 1 美元。此前的缓存读数值 0.125 和 0.25 对应 Batch 未命中缓存的输入费率，本批已更正。[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)

## 适用接入面

- [compute/providers/google.json](../access/providers--google.md)

## 字段级来源记录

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
    "code",
    "vision",
    "ultra_long_context",
    "tool_use",
    "fast"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 0.95,
  "inputPrice": 0.25,
  "outputPrice": 1.5,
  "extra.audioInputPrice": 0.5,
  "extra.cachePricing": {
    "inputCacheRead": 0.025,
    "audioInputCacheRead": 0.05,
    "storagePerMillionTokensPerHour": 1
  },
  "description": "Google Gemini 3.1 Flash-Lite 稳定版，低成本高吞吐多模态模型，替代已关闭的 Preview 版本。Google API 将于 2027-05-07 停服，建议改用 Gemini 3.5 Flash-Lite"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-flash-lite` | 1048576 / 65536 | USD：0.25 / 1.5 | `modelName`→[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)、`maxOutputTokens`→[gemini-3-1-flash-lite-limits](../SOURCES.md#gemini-3-1-flash-lite-limits)、`inputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`outputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.audioInputPrice`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226)、`extra.cachePricing`→[google-pricing-20261226](../SOURCES.md#google-pricing-20261226) | [google-models](../SOURCES.md#google-models)、[gemini-3-1-flash-lite-limits](../SOURCES.md#gemini-3-1-flash-lite-limits)、[google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)、[google-pricing-20261226](../SOURCES.md#google-pricing-20261226) | partial | `45c05b6cc1af2d01dc87ae36bedb87b5e7bfbb941f802b6eaf5fb3c7bb1c8258` |

## 早期输出上限核查

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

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
