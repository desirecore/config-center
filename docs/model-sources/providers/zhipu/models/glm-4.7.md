# glm-4.7：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-4.7`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

ZCode 规范表承认普通 GLM-4.7，国际套餐模板未把它列为内置选项。公开 FAQ 没有确认本型号的当前权限，两个目录都要求认证。保留兼容入口，客户端预算不作套餐硬上限。 [v152-glm-builtin](../SOURCES.md#v152-glm-builtin)、[v152-glm-faq](../SOURCES.md#v152-glm-faq)、[v152-z-anthropic](../SOURCES.md#v152-z-anthropic)、[v152-z-plan-list](../SOURCES.md#v152-z-plan-list)、[v152-glm-official](../SOURCES.md#v152-glm-official)

## 2026-12-26 首轮核查（批次 151）

**按量接口** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。国内每百万 token 的输入、输出、缓存命中价（元）依次为输入低于 32K 时再按输出 0.2K 分档，为 2/8/0.4 或 3/14/0.6。输入达到 32K 时为 4/16/0.8。缓存存储仅限时免费。Anthropic 协议的 131072 仅保留为既有预算。 [zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)

**订阅接入** Z.AI 国际 Coding Plan 当前公开支持名单列 5.4、5.3 和 5.3 Flash。未取得该旧型号在套餐中的权限、独立上下文与输出证明，保留历史预算，不沿用官方在售描述。 [zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)、[zhipu-context-review-20261226](../SOURCES.md#zhipu-context-review-20261226)、[zhipu-plan-review-20261226](../SOURCES.md#zhipu-plan-review-20261226)

**共享规格** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。共享输出按十进制记 128000。 [zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- 历史接入 [compute/coding-plans/zhipu-coding.json](../access/coding-plans--zhipu-coding.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 154 复核

**套餐接入** 官方 ZCode 的 Anthropic Messages 规则单列该型号的思考开关。保留 200000 和 131072 作为客户端预算，不套用其他套餐。仅登记推理适配能力，未证明套餐上限或账号权益。 [v152-glm-builtin](../SOURCES.md#v152-glm-builtin)、[zcode-maintenance-v154](../SOURCES.md#zcode-maintenance-v154)、[zai-switch-v154](../SOURCES.md#zai-switch-v154)、[zai-keys-v154](../SOURCES.md#zai-keys-v154)

## 2026-12-26 批次 157 国际套餐核查

国际 Coding Plan FAQ 将 `https://api.z.ai/api/anthropic` 用于 Claude Code 与 Goose，并明确套餐只支持 GLM-5.4、GLM-5.3 与 GLM-5.3-Flash。撤下本入口的 `glm-4.7`，保留国内按量与其他渠道。[国际套餐 FAQ](../SOURCES.md#zhipu-context-review-20261226) · [套餐权益](../SOURCES.md#zhipu-coding-review-20261226)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

**compute/model-specs/zhipu.json** 原厂平台允许按协议迁移请求。共享规格删除无法确证适用于不同入口的固定采样值；模型卡中的调用实例和建议不当作兼容 API 默认。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。输入、输出和缓存读费率依当前价表，缓存存储的 0 系限时活动，改用限时免费说明。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-4.7"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "deep_thinking",
    "long_context",
    "tool_use",
    "agent"
  ],
  "inputPrice": 2,
  "outputPrice": 8,
  "extra.cacheHitPrice": 0.4,
  "extra.pricingTiers": [
    {
      "condition": "input_length_k_tokens: [0, 32); output_length_k_tokens: [0, 0.2)",
      "inputPrice": 2,
      "outputPrice": 8,
      "cacheHitPrice": 0.4
    },
    {
      "condition": "input_length_k_tokens: [0, 32); output_length_k_tokens: [0.2+)",
      "inputPrice": 3,
      "outputPrice": 14,
      "cacheHitPrice": 0.6
    },
    {
      "condition": "input_length_k_tokens: [32, 200)",
      "inputPrice": 4,
      "outputPrice": 16,
      "cacheHitPrice": 0.8
    }
  ],
  "extra.pricingNotes": "智谱国内按量 API，输入、输出与缓存命中为元/百万 token。缓存存储当前限时免费，常规费率待公布。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.7` | 200000 / 128000 | CNY：2 / 8 | `modelName`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`contextWindow`→[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、`inputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`outputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.cacheHitPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.pricingTiers`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.pricingNotes`→[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | partial | `d1505888c45a4bba4430faf2893ab1b7e783c78d805557d56f748fbd9fb6c8fa` |

### 历史接入 compute/coding-plans/zhipu-coding.json

[查看配置](../../../../../compute/coding-plans/zhipu-coding.json) · [接入面说明](../access/coding-plans--zhipu-coding.md)

历史配置快照，仅用于回查。

<!-- historical-source-details: {"config":"compute/coding-plans/zhipu-coding.json","id":"glm-4.7"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "deep_thinking",
    "long_context",
    "tool_use",
    "agent",
    "multilingual"
  ],
  "description": "GLM-4.7 (Coding)，国际 Coding Plan 历史配置，当前可用性以账号为准"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/zhipu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `glm-4.7` | 200000 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[glm-pricing](../SOURCES.md#glm-pricing)、`capabilities.1`→[v152-glm-builtin](../SOURCES.md#v152-glm-builtin) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)、[zhipu-context-review-20261226](../SOURCES.md#zhipu-context-review-20261226)、[zhipu-plan-review-20261226](../SOURCES.md#zhipu-plan-review-20261226)、[v152-glm-builtin](../SOURCES.md#v152-glm-builtin)、[v152-glm-faq](../SOURCES.md#v152-glm-faq)、[v152-z-anthropic](../SOURCES.md#v152-z-anthropic)、[v152-z-plan-list](../SOURCES.md#v152-z-plan-list)、[v152-glm-official](../SOURCES.md#v152-glm-official)、[zcode-maintenance-v154](../SOURCES.md#zcode-maintenance-v154)、[zai-switch-v154](../SOURCES.md#zai-switch-v154)、[zai-keys-v154](../SOURCES.md#zai-keys-v154) | partial | `63466ef62f412c98a96696c5e8bf777821ddcfc0bea43a78206ea2d1d474ae99` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-4.7"} -->
```json
{
  "spec.contextWindow": 200000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "deep_thinking",
    "long_context",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.7` | 200000 / 128000 | 非计价主数据 | `id`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`spec.contextWindow`→[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、`spec.maxOutputTokens`→[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、`spec.supportsReasoning`→[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226) | partial | `f82988ae9976f789992b266d2088c1e3a4c2e22a58e20b8f461649a4c433c47d` |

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
  "supplier": "zhipu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
