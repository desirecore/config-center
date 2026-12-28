# deepseek-v4-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v4-pro`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 适用接入面

- [compute/providers/deepseek.json](../access/providers--deepseek.md)
- [compute/model-specs/deepseek.json](../access/model-specs--deepseek.md)

## 2026-12-26 增量核查

原厂直连当前版本 DeepSeek-V4-Pro-0813 仅支持文本输入。空闲和高峰输入、输出及缓存命中价分别为 4.5/13.5/0.15 与 9/27/0.30 元每百万 token，替换原来的 3.132/6.264/0.0261 费率。

基础价格采用空闲时段。北京时间周一至周五 09:00–12:00 和 14:00–18:00 为高峰，周末与中国法定节假日全天空闲。1M 和 384K 延续十进制保守换算。Chat Completions 默认 high，可用 thinking.type 关闭思考。思考模式忽略温度，top_p 处理依型号而异，已有采样值不代表上游始终采用。工具回放和实际计费待验。

## 批次 157 复核

**`compute/providers/deepseek.json`** Pro 思考阶段按工具选择固定 0.95 或 1，非思考可调。删除本仓固定采样默认字段，让服务端按当前模式决定。 原厂人民币价按时段单列。 [ds-thinking-v157](../SOURCES.md#ds-thinking-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

**`compute/model-specs/deepseek.json`** Pro 思考阶段按工具选择固定 0.95 或 1，非思考可调。删除本仓固定采样默认字段，让服务端按当前模式决定。 原厂人民币价按时段单列。 [ds-thinking-v157](../SOURCES.md#ds-thinking-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/deepseek.json

[查看配置](../../../../../compute/providers/deepseek.json) · [接入面说明](../access/providers--deepseek.md)

<!-- source-details: {"config":"compute/providers/deepseek.json","id":"deepseek-v4-pro"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "DeepSeek-V4-Pro-0813，文本推理，1M 上下文，最大输出 384K，并发上限 500",
  "contextWindow": 1000000,
  "maxOutputTokens": 384000,
  "capabilities": [
    "chat",
    "code",
    "reasoning",
    "deep_thinking",
    "long_context",
    "multilingual",
    "tool_use",
    "math"
  ],
  "inputPrice": 4.5,
  "outputPrice": 13.5,
  "extra": {
    "cacheHitPrice": 0.15,
    "concurrencyLimit": 500,
    "supportsThinking": true,
    "thinkingDefault": true,
    "features": {
      "jsonOutput": true,
      "toolCalls": true,
      "chatPrefixCompletion": "beta",
      "fimCompletion": "non-thinking-only"
    },
    "reasoning": {
      "supportedEfforts": [
        "low",
        "high",
        "max"
      ],
      "defaultEffort": "high"
    },
    "pricingTiers": [
      {
        "condition": "idle",
        "inputPrice": 4.5,
        "outputPrice": 13.5,
        "cacheHitPrice": 0.15
      },
      {
        "condition": "peak",
        "inputPrice": 9,
        "outputPrice": 27,
        "cacheHitPrice": 0.3
      }
    ],
    "pricingNotes": "人民币每百万 token，基础价取空闲时段。北京时间周一至周五 09:00–12:00、14:00–18:00 为高峰，周末及中国法定节假日全天按空闲价。",
    "pricingSchedule": {
      "timeZone": "Asia/Shanghai",
      "peakWindows": [
        [
          "09:00",
          "12:00"
        ],
        [
          "14:00",
          "18:00"
        ]
      ],
      "holidays": [
        "2026-01-01",
        "2026-01-02",
        "2026-01-03",
        "2026-02-15",
        "2026-02-16",
        "2026-02-17",
        "2026-02-18",
        "2026-02-19",
        "2026-02-20",
        "2026-02-21",
        "2026-02-22",
        "2026-02-23",
        "2026-04-04",
        "2026-04-05",
        "2026-04-06",
        "2026-05-01",
        "2026-05-02",
        "2026-05-03",
        "2026-05-04",
        "2026-05-05",
        "2026-06-19",
        "2026-06-20",
        "2026-06-21",
        "2026-09-25",
        "2026-09-26",
        "2026-09-27",
        "2026-10-01",
        "2026-10-02",
        "2026-10-03",
        "2026-10-04",
        "2026-10-05",
        "2026-10-06",
        "2026-10-07",
        "2027-01-01",
        "2027-01-02",
        "2027-01-03",
        "2027-02-05",
        "2027-02-06",
        "2027-02-07",
        "2027-02-08",
        "2027-02-09",
        "2027-02-10",
        "2027-02-11",
        "2027-02-12",
        "2027-02-13",
        "2027-04-03",
        "2027-04-04",
        "2027-04-05",
        "2027-05-01",
        "2027-05-02",
        "2027-05-03",
        "2027-05-04",
        "2027-05-05",
        "2027-06-09",
        "2027-09-15",
        "2027-10-01",
        "2027-10-02",
        "2027-10-03",
        "2027-10-04",
        "2027-10-05",
        "2027-10-06",
        "2027-10-07"
      ],
      "validFrom": "2026-01-01",
      "validUntil": "2028-01-01",
      "tiers": {
        "idle": {
          "inputPrice": 4.5,
          "outputPrice": 13.5,
          "cacheHitPrice": 0.15
        },
        "peak": {
          "inputPrice": 9,
          "outputPrice": 27,
          "cacheHitPrice": 0.3
        }
      }
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-pro` | 1000000 / 384000 | CNY：4.5 / 13.5 | `modelName`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`contextWindow`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`maxOutputTokens`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`inputPrice`→[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、`outputPrice`→[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、`extra.cacheHitPrice`→[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、`extra.pricingTiers`→[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、`extra.concurrencyLimit`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`extra.features.toolCalls`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`extra.features.jsonOutput`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、`extra.reasoning.defaultEffort`→[deepseek-cn-thinking-20261226](../SOURCES.md#deepseek-cn-thinking-20261226)、`extra.reasoning.supportedEfforts`→[deepseek-cn-thinking-20261226](../SOURCES.md#deepseek-cn-thinking-20261226)、`extra.pricingSchedule`→[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226) | [deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)、[deepseek-cn-thinking-20261226](../SOURCES.md#deepseek-cn-thinking-20261226)、[ds-thinking-v157](../SOURCES.md#ds-thinking-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157) | partial | `aa53e55ee107b854fe0048616392b843e8d0682730fbd6c2f2ba25702ed48768` |

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-v4-pro"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 384000,
  "spec.serviceType": [
    "chat",
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "math",
    "science",
    "multilingual",
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 30,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "low",
      "high",
      "max"
    ],
    "defaultMode": "high"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-pro` | 1000000 / 384000 | 非计价主数据 | `id`→[deepseek-pricing](../SOURCES.md#deepseek-pricing)、`spec.contextWindow`→[deepseek-pricing](../SOURCES.md#deepseek-pricing)、`spec.maxOutputTokens`→[deepseek-pricing](../SOURCES.md#deepseek-pricing)、`spec.supportsReasoning`→[ds-pricing-v157](../SOURCES.md#ds-pricing-v157) | [deepseek-pricing](../SOURCES.md#deepseek-pricing)、[ds-thinking-v157](../SOURCES.md#ds-thinking-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157) | partial | `42a0249c05ef32ef7c546356c1722288e1650abc18f4ffdcb6b102cdb6778068` |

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
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
