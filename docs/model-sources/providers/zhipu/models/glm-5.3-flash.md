# glm-5.3-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5.3-flash`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。
- 2026-10-05 补核：Anthropic 协议的思考强度控制（`thinking.type` 与 `output_config.effort`），见官网证据目录「已知边界与核验说明」；其余字段未重新核验。

## 2026-12-28 原厂按量价格复核

国内标准价表未列出 Flash 优惠。去掉原有促销提示，保留标准输入、输出和缓存命中单价。 [glm-cn-fees-20261228](../SOURCES.md#glm-cn-fees-20261228)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- [compute/coding-plans/zhipu-coding.json](../access/coding-plans--zhipu-coding.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[glm53-flash](../SOURCES.md#glm53-flash)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

**compute/coding-plans/zhipu-coding.json** 在 Claude Code 指南和国际 FAQ 中核对价阶与可用名。普通名称没有公布独立上限，glm-5.4[1m] 是文档列出的独立长窗口选项。删除普通兼容入口未确认的固定采样默认值。 [glm54-coding-model-switch-v158](../SOURCES.md#glm54-coding-model-switch-v158)、[zhipu-context-review-20261226](../SOURCES.md#zhipu-context-review-20261226)、[zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)

**compute/model-specs/zhipu.json** 型号页明确总窗口 1M、输出 128K，保守十进制记作 1000000 / 128000。官方推荐采样不作为所有兼容端点的默认值，撤掉原固定采样。共享推理能力以型号文档为准。 [glm53-flash](../SOURCES.md#glm53-flash)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)

**compute/coding-plans/zhipu-coding.json** 国际 Coding Plan 公开精确型号及积分系数：输入 / 缓存输入 / 输出 2.3 / 0.56 / 8（限 2026-11-24 至 2027-01-31 为 1.15 / 0.28 / 4）。积分按加权 token 除 10000，非高峰按标准积分一半。保留 1048576 / 131072 客户端预算；普通短名在该兼容端点的单次硬限未公开。 [glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-5.3-flash"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "tool_use",
    "agent",
    "long_context",
    "vision",
    "image_understanding",
    "video_understanding"
  ],
  "inputPrice": 0.8,
  "outputPrice": 2.8,
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "high",
      "max"
    ],
    "defaultEffort": "max"
  },
  "extra.adaptiveThinking": true,
  "extra.thinkingOnly": true,
  "extra.cacheHitPrice": 0.23,
  "extra.pricingNotes": "国内按量每百万 Token 输入 0.8 元，输出 2.8 元，缓存命中 0.23 元。"
}
```
<!-- source-details:end -->

`extra.adaptiveThinking` 依据同一 `/api/anthropic` 端点在 Coding Plan 官网页（[glm-plan](../SOURCES.md#glm-plan)）上的思考强度说明推定；按量 API Key 的账号实测待补，故未列入本接入面已核字段。

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3-flash` | 1000000 / 128000 | CNY：0.8 / 2.8 | `extra.cacheHitPrice`→[glm-pricing](../SOURCES.md#glm-pricing)、`extra.reasoning.defaultEffort`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.reasoning.supportedEfforts`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.thinkingOnly`→[glm53-flash](../SOURCES.md#glm53-flash)、`inputPrice`→[glm-pricing](../SOURCES.md#glm-pricing)、`modelName`→[glm53-flash](../SOURCES.md#glm53-flash)、`outputPrice`→[glm-pricing](../SOURCES.md#glm-pricing)、`extra.pricingNotes`→[glm-cn-fees-20261228](../SOURCES.md#glm-cn-fees-20261228) | [glm-pricing](../SOURCES.md#glm-pricing)、[glm53-flash](../SOURCES.md#glm53-flash)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-fees-20261228](../SOURCES.md#glm-cn-fees-20261228) | partial | `8a38370b502e9b79cdd4ba9f865c9e044e1e4ad7aaaefc6cd14c1f6b524ba686` |

### compute/coding-plans/zhipu-coding.json

[查看配置](../../../../../compute/coding-plans/zhipu-coding.json) · [接入面说明](../access/coding-plans--zhipu-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/zhipu-coding.json","id":"glm-5.3-flash"} -->
```json
{
  "contextWindow": 1048576,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "vision",
    "image_understanding",
    "video_understanding",
    "long_context",
    "tool_use",
    "agent",
    "multilingual",
    "fast"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "high",
      "max"
    ],
    "defaultEffort": "max"
  },
  "extra.adaptiveThinking": true,
  "extra.thinkingOnly": true,
  "extra.pricingNotes": "国际 Coding Plan 按输入、缓存输入、输出 token 加权后除以 10000 扣积分。发布的标准倍率为 2.3 / 0.56 / 8。2026-11-24 至 2027-01-31 活动期间分别为 1.15 / 0.28 / 4。非高峰模型用量按标准积分的 50% 抵扣，峰时为工作日 14:00–18:00（UTC+8）。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/zhipu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3-flash` | 1048576 / 131072 | 套餐：未声明 / 未声明 | `extra.adaptiveThinking`→[glm-plan-intl](../SOURCES.md#glm-plan-intl)、`extra.reasoning.defaultEffort`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.reasoning.supportedEfforts`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.thinkingOnly`→[glm53-flash](../SOURCES.md#glm53-flash)、`modelName`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.pricingNotes`→[glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159) | [glm-plan-intl](../SOURCES.md#glm-plan-intl)、[glm53-flash](../SOURCES.md#glm53-flash)、[glm54-coding-model-switch-v158](../SOURCES.md#glm54-coding-model-switch-v158)、[zhipu-context-review-20261226](../SOURCES.md#zhipu-context-review-20261226)、[zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)、[glm-intl-credits-v159](../SOURCES.md#glm-intl-credits-v159)、[glm-intl-messages-v159](../SOURCES.md#glm-intl-messages-v159) | partial | `bda1280d37bf67beb1403df66060e9ade63ad8e50ef4d2aacd403848d9c6a871` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-5.3-flash"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "tool_use",
    "agent",
    "long_context",
    "vision",
    "image_understanding",
    "video_understanding"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-08-26",
  "spec.extra.adaptiveThinking": true,
  "spec.extra.thinkingOnly": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 48,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "low",
      "high",
      "max"
    ],
    "defaultMode": "max"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3-flash` | 1000000 / 128000 | 非计价主数据 | `id`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.extra.adaptiveThinking`→[glm-plan](../SOURCES.md#glm-plan)、`spec.extra.thinkingOnly`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.contextWindow`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.maxOutputTokens`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.supportsReasoning`→[glm53-flash](../SOURCES.md#glm53-flash) | [glm-plan](../SOURCES.md#glm-plan)、[glm53-flash](../SOURCES.md#glm53-flash) | partial | `a63e0030e915830d4c030145180099c6d996a2b4a47cd8bb351791f6beb70de8` |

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
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
