# glm-5.3-flashx：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5.3-flashx`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。
- 2026-10-05 补核：Anthropic 协议的思考强度控制（`thinking.type` 与 `output_config.effort`），见官网证据目录「已知边界与核验说明」；其余字段未重新核验。

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)

**compute/model-specs/zhipu.json** 国内标准参数表按精确型号列最大输出 131072。V2 模型事实记精确整数，V1 兼容投影维持旧同步预算 128000。精确 FlashX 型号页列明强制思考与 1M 总窗口，保守记作 1000000。FlashX 不在 Coding Plan，Anthropic 的 adaptive 请求形状独立待核。 [glm53-flash](../SOURCES.md#glm53-flash)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-5.3-flashx"} -->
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
    "code",
    "multilingual",
    "vision",
    "video_understanding",
    "tool_use",
    "long_context",
    "fast"
  ],
  "inputPrice": 2,
  "outputPrice": 7,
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
  "extra.cacheHitPrice": 0.57,
  "extra.pricingNotes": "国内官方标准价，人民币/百万 tokens；Flash 限时优惠以控制台实际结算为准。"
}
```
<!-- source-details:end -->

`extra.adaptiveThinking` 依据同一 `/api/anthropic` 端点在 Coding Plan 官网页（[glm-plan](../SOURCES.md#glm-plan)）上的思考强度说明推定；按量 API Key 的账号实测待补，故未列入本接入面已核字段。

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3-flashx` | 1000000 / 128000 | CNY：2 / 7 | `extra.cacheHitPrice`→[glm-pricing](../SOURCES.md#glm-pricing)、`extra.reasoning.defaultEffort`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.reasoning.supportedEfforts`→[glm53-flash](../SOURCES.md#glm53-flash)、`extra.thinkingOnly`→[glm53-flash](../SOURCES.md#glm53-flash)、`inputPrice`→[glm-pricing](../SOURCES.md#glm-pricing)、`modelName`→[glm53-flash](../SOURCES.md#glm53-flash)、`outputPrice`→[glm-pricing](../SOURCES.md#glm-pricing) | [glm-pricing](../SOURCES.md#glm-pricing)、[glm53-flash](../SOURCES.md#glm53-flash)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159) | partial | `22d007a5ca6b209ac640ba425414039efb13bbae89294c0722e6d571933c47ba` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-5.3-flashx"} -->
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
    "code",
    "multilingual",
    "vision",
    "video_understanding",
    "tool_use",
    "long_context",
    "fast"
  ],
  "spec.supportsReasoning": true,
  "spec.extra.adaptiveThinking": true,
  "spec.extra.thinkingOnly": true,
  "routing.tier": "balanced",
  "routing.routingPriority": 49,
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

`spec.extra.adaptiveThinking` 是 anthropic-messages 协议 profile 的 V1 副本；Coding Plan 官网页未覆盖 FlashX，按同一端点推定，未列入已核字段。

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3-flashx` | 1000000 / 128000 | 非计价主数据 | `id`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.extra.thinkingOnly`→[glm53-flash](../SOURCES.md#glm53-flash)、`spec.contextWindow`→[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、`spec.supportsReasoning`→[glm53-flash](../SOURCES.md#glm53-flash) | [glm53-flash](../SOURCES.md#glm53-flash)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159) | partial | `29f64f9aa2a973bc71f00b2c053509b23ae8af5654142337c0bc99fc05b0ba89` |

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
