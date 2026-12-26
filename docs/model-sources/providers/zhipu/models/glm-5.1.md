# glm-5.1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5.1`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

**按量接口** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。国内每百万 token 的输入、输出、缓存命中价（元）依次为低于 32K 为 6/24/1.3，达到后为 8/28/2。缓存存储仅限时免费。Anthropic 协议的 131072 仅保留为既有预算。 [zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)

**共享规格** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。共享输出按十进制记 128000。 [zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

**compute/model-specs/zhipu.json** 原厂平台允许按协议迁移请求。共享规格删除无法确证适用于不同入口的固定采样值；模型卡中的调用实例和建议不当作兼容 API 默认。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。输入、输出和缓存读费率依当前价表，缓存存储的 0 系限时活动，改用限时免费说明。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-5.1"} -->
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
    "math",
    "tool_use",
    "agent"
  ],
  "inputPrice": 6,
  "outputPrice": 24,
  "extra.cacheHitPrice": 1.3,
  "extra.pricingTiers": [
    {
      "condition": "input_length_k_tokens: [0, 32)",
      "inputPrice": 6,
      "outputPrice": 24,
      "cacheHitPrice": 1.3
    },
    {
      "condition": "input_length_k_tokens: [32+)",
      "inputPrice": 8,
      "outputPrice": 28,
      "cacheHitPrice": 2
    }
  ],
  "extra.pricingNotes": "智谱国内按量 API，输入、输出与缓存命中为元/百万 token。缓存存储当前限时免费，常规费率待公布。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.1` | 200000 / 128000 | CNY：6 / 24 | `modelName`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`contextWindow`→[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、`inputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`outputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.cacheHitPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.pricingTiers`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.pricingNotes`→[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | partial | `4877e0b277383c1e1a841a763dd4f73d86abe278b2a477831ab59d48fe70ed94` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-5.1"} -->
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
    "math",
    "tool_use",
    "agent"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 65,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
      "minimal",
      "low",
      "medium",
      "high",
      "xhigh"
    ],
    "defaultMode": "medium"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.1` | 200000 / 128000 | 非计价主数据 | `id`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`spec.contextWindow`→[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、`spec.maxOutputTokens`→[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、`spec.supportsReasoning`→[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-5-1-review-20261226](../SOURCES.md#zhipu-glm-5-1-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226) | partial | `a14643139cff7bc573456af7193457910eb345212b1d58cda371a03c5fdf5c8b` |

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
