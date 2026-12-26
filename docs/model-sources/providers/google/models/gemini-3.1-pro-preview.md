# gemini-3.1-pro-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.1-pro-preview`。
- 核验日期：2026-10-03；本轮增量复核仅覆盖明确列出的字段，其余接入面和参数保持各自状态。

## 2026-12-26 批次 151 核查

**共享规格**　收窄 3.1 Pro Preview 的 family，保留精确型号匹配，防止为 Flash-Lite 误填 Pro 参数。型号页列输入上限 1048576 和输出上限 65536。 [g-31pro-v151](../SOURCES.md#g-31pro-v151)

## 适用接入面

- [compute/providers/google.json](../access/providers--google.md)
- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/google.json

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/google.json","id":"gemini-3.1-pro-preview"} -->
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
    "tool_use"
  ],
  "inputPrice": 2,
  "outputPrice": 12,
  "extra.cachePricing": {
    "inputCacheRead": 0.2,
    "inputCacheReadOver200k": 0.4,
    "storagePerMillionTokensPerHour": 4.5
  },
  "extra.pricingNotes": "Standard paid tier text/image/video price for prompts <= 200K tokens; prompts > 200K are $4 input and $18 output per 1M tokens."
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-pro-preview` | 1048576 / 65536 | USD：2 / 12 | `modelName`→[google-models](../SOURCES.md#google-models)、`maxOutputTokens`→[gemini-3-1-pro-preview-limits](../SOURCES.md#gemini-3-1-pro-preview-limits)、`contextWindow`→[g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157)、`inputPrice`→[g-price-v157](../SOURCES.md#g-price-v157)、`outputPrice`→[g-price-v157](../SOURCES.md#g-price-v157)、`extra.cachePricing.inputCacheRead`→[g-price-v157](../SOURCES.md#g-price-v157)、`extra.cachePricing.storagePerMillionTokensPerHour`→[g-price-v157](../SOURCES.md#g-price-v157)、`extra.cachePricing.inputCacheReadOver200k`→[g-price-v157](../SOURCES.md#g-price-v157) | [google-models](../SOURCES.md#google-models)、[gemini-3-1-pro-preview-limits](../SOURCES.md#gemini-3-1-pro-preview-limits)、[g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157)、[g-price-v157](../SOURCES.md#g-price-v157)、[google-g-schema-v158](../SOURCES.md#google-g-schema-v158)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)、[google-g-life-v158](../SOURCES.md#google-g-life-v158) | partial | `90f9763de9e4af4b20d4e7f3d319b99fbfaccfe3b5891f150b66b39e3f2621c3` |

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.1-pro-preview"} -->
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
    "ultra_long_context",
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "match": {
    "exact": [
      "gemini-3.1-pro-preview"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-pro-preview` | 1048576 / 65536 | 非计价主数据 | `id`→[g-31pro-v151](../SOURCES.md#g-31pro-v151)、`spec.maxOutputTokens`→[g-31pro-v151](../SOURCES.md#g-31pro-v151)、`spec.contextWindow`→[g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157)、`spec.supportsReasoning`→[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) | [google-models](../SOURCES.md#google-models)、[gemini-3-1-pro-preview-limits](../SOURCES.md#gemini-3-1-pro-preview-limits)、[g-31pro-v151](../SOURCES.md#g-31pro-v151)、[g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157)、[google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158)、[google-g-schema-v158](../SOURCES.md#google-g-schema-v158) | partial | `2fcb771e6f163f67c3b8732a5728a342006110c775c48116002d1d45953935c9` |

## 本轮补充核验

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 本轮补充核验

实际读取该模型页：Input token limit 1048576、Output token limit 65536。仅将输出字段标为已核；contextWindow 是既有窗口配置，本轮不将 input limit 误当 input+output 总窗口证明。价格、effort、采样与账号权限仍独立待核。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。Standard 文本输入、输出、缓存读为 2 / 12 / 0.2 美元/百万 token，缓存存储按百万 token 小时为 4.5 美元。音频与阶梯另计。 [g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157) · [g-price-v157](../SOURCES.md#g-price-v157) · [google-models](../SOURCES.md#google-models)
- `compute/model-specs/google.json`。型号表输入上限 1048576、输出上限 65536，现有窗口字段按输入预算使用。 [g-limit-gemini-3-1-pro-preview-v157](../SOURCES.md#g-limit-gemini-3-1-pro-preview-v157) · [g-31pro-v151](../SOURCES.md#g-31pro-v151)

## 2026-12-26 批次 158 复核

- `compute/providers/google.json`。原生 GenerateContent 的 temperature 与 topP 默认由具体模型返回，取消固定采样值。 [google-g-schema-v158](../SOURCES.md#google-g-schema-v158) · [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) · [google-g-life-v158](../SOURCES.md#google-g-life-v158)
- `compute/model-specs/google.json`。按原厂思考档位核对该版本或实际转发目标的推理能力。采样默认由型号记录决定。 [google-g-thinking-v158](../SOURCES.md#google-g-thinking-v158) · [google-g-schema-v158](../SOURCES.md#google-g-schema-v158)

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
