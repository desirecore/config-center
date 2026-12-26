# glm-5.2：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5.2`。
- 核验日期：2026-10-03；本轮增量核验下列字段；未列字段及其他接入面的状态保持独立。

## 2026-12-26 字段复核

**共享规格** 官方列 1M 上下文和 128K 输出。共享输出从 32768 更正为十进制 128000，1M 的既有换算与服务商各自预算保持原值。 [zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)

**订阅接入** 国际套餐切换指南未再次确认 5.2 的当前订阅权限。此前长上下文别名和套餐规划预算保留，未因原厂规格更新扩大。 [zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)、[zhipu-plan-review-20261226](../SOURCES.md#zhipu-plan-review-20261226)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- 历史接入 [compute/coding-plans/zhipu-coding.json](../access/coding-plans--zhipu-coding.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 157 国际套餐核查

国际 Coding Plan FAQ 将 `https://api.z.ai/api/anthropic` 用于 Claude Code 与 Goose，并明确套餐只支持 GLM-5.4、GLM-5.3 与 GLM-5.3-Flash。撤下本入口的 `glm-5.2` 和请求别名 `glm-5.2[1m]`，保留国内按量与其他渠道。[国际套餐 FAQ](../SOURCES.md#zhipu-context-review-20261226) · [套餐权益](../SOURCES.md#zhipu-coding-review-20261226)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 中国按量现价 8 / 28 / 2（入、出、缓存读，元/百万 token）。存储限时免费，去掉零价的永久数值。 [zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

**compute/model-specs/zhipu.json** 原厂型号页列 1M 和 128K。总窗口改用项目保守十进制 1000000，避免 1048576 超过声明；国内和国际接入限制分别维护。 [zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)

**compute/model-specs/zhipu.json** 国内标准参数表按精确型号列最大输出 131072。V2 模型事实记精确整数，V1 兼容投影维持旧同步预算 128000。国内官方总览列明 GLM-5.2 的 1M 总窗口，保守记为 1000000。 [glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-5.2"} -->
```json
{
  "contextWindow": 1000000,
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
  "inputPrice": 8,
  "outputPrice": 28,
  "extra.cacheHitPrice": 2,
  "extra.reasoning": {
    "supportedEfforts": [
      "max",
      "xhigh",
      "high",
      "medium",
      "low",
      "minimal",
      "none"
    ],
    "defaultEffort": "max"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.2` | 1000000 / 128000 | CNY：8 / 28 | `extra.reasoning.supportedEfforts`→[glm52-cn-api](../SOURCES.md#glm52-cn-api)、`extra.reasoning.defaultEffort`→[glm52-cn-api](../SOURCES.md#glm52-cn-api)、`inputPrice`→[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、`outputPrice`→[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、`extra.cacheHitPrice`→[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、`modelName`→[zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226) | [glm52-cn-api](../SOURCES.md#glm52-cn-api)、[zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159) | partial | `94e95596ac6ee8d4f77f914c4194bdf95e7e892e891708907b1ce3cbfb347598` |

### 历史接入 compute/coding-plans/zhipu-coding.json

[查看配置](../../../../../compute/coding-plans/zhipu-coding.json) · [接入面说明](../access/coding-plans--zhipu-coding.md)

历史配置快照，仅用于回查。

<!-- historical-source-details: {"config":"compute/coding-plans/zhipu-coding.json","id":"glm-5.2"} -->
```json
{
  "contextWindow": 1000000,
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
    "math",
    "multilingual"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "max",
      "xhigh",
      "high",
      "medium",
      "low",
      "minimal",
      "none"
    ],
    "defaultEffort": "max"
  },
  "description": "GLM-5.2 (Coding)，国际 Coding Plan 历史配置，当前可用性以账号为准"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/zhipu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `glm-5.2` | 1000000 / 131072 | 套餐：未声明 / 未声明 | `extra.reasoning.supportedEfforts`→[glm52-intl-api](../SOURCES.md#glm52-intl-api)、`extra.reasoning.defaultEffort`→[glm52-intl-api](../SOURCES.md#glm52-intl-api) | [glm52-intl-api](../SOURCES.md#glm52-intl-api)、[zhipu-coding-review-20261226](../SOURCES.md#zhipu-coding-review-20261226)、[zhipu-plan-review-20261226](../SOURCES.md#zhipu-plan-review-20261226) | partial | `2a3d429c7c4e6bca743a8e7c5c91cd23047bf1bd48a583d9356634cca63304eb` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-5.2"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "reasoning",
    "deep_thinking",
    "code",
    "multilingual",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 45,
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
    "defaultMode": "high"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.2` | 1000000 / 128000 | 非计价主数据 | `id`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`spec.maxOutputTokens`→[zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、`spec.supportsReasoning`→[zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、`spec.contextWindow`→[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159) | [glm53](../SOURCES.md#glm53)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-5-2-review-20261226](../SOURCES.md#zhipu-glm-5-2-review-20261226)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159) | partial | `89812d50aacb30e8962cfea05633cd66964775438d8dfc8b61c4615528452958` |

官方明确默认 max：none/minimal 跳过思考，low/medium 映射 high，xhigh 映射 max。仅迁移客户端不读取的旧字段到已支持的 extra.reasoning。

国际官方 API 与国内明确同一 GLM5.2 effort 映射；登记参数合同依据，套餐真实账号权限及 1m 路由仍待聚焦调用。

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
