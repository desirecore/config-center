# tencent：官网与来源缺口单列

[总目录](../README.md) · [官方入口与读取状态](../../model-sources/providers/tencent/SOURCES.md) · [核查原因和后续计划](../../model-sources/providers/tencent/AUDIT.md)

本表从现有字段证明生成，不重新访问官网、不刷新核验日期、不改变模型数据。每个接入面单独计数。

## 未登记官方入口（0 条）

无该类记录。

## 未取得可读官网证据（0 条）

无该类记录。

## 入口有读取记录，但本条模型无字段证明（4 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`hunyuan-2.0-instruct-20251111`](../../model-sources/providers/tencent/models/hunyuan-2.0-instruct-20251111.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `id`、`spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens` | [tedates-v151](../../model-sources/providers/tencent/SOURCES.md#tedates-v151)：fetched；[migration-v151](../../model-sources/providers/tencent/SOURCES.md#migration-v151)：fetched；[legacy-v151](../../model-sources/providers/tencent/SOURCES.md#legacy-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hunyuan-2.0-thinking-20251109`](../../model-sources/providers/tencent/models/hunyuan-2.0-thinking-20251109.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `id`、`spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens`、`spec.supportsReasoning` | [tedates-v151](../../model-sources/providers/tencent/SOURCES.md#tedates-v151)：fetched；[migration-v151](../../model-sources/providers/tencent/SOURCES.md#migration-v151)：fetched；[legacy-v151](../../model-sources/providers/tencent/SOURCES.md#legacy-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hunyuan-t1-vision`](../../model-sources/providers/tencent/models/hunyuan-t1-vision.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `id`、`spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens`、`spec.supportsReasoning` | [teapi-v151](../../model-sources/providers/tencent/SOURCES.md#teapi-v151)：fetched；[te3ret-v151](../../model-sources/providers/tencent/SOURCES.md#te3ret-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hunyuan-turbos-vision`](../../model-sources/providers/tencent/models/hunyuan-turbos-vision.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `id`、`spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens` | [adp-vision-v151](../../model-sources/providers/tencent/SOURCES.md#adp-vision-v151)：fetched；[teapi-v151](../../model-sources/providers/tencent/SOURCES.md#teapi-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |

## 仅确认 ID，参数来源未登记（4 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`hy4-flash`](../../model-sources/providers/tencent/models/hy4-flash.md) | [`compute/coding-plans/tencent-tokenhub-plan.json`](../../../compute/coding-plans/tencent-tokenhub-plan.json) | `contextWindow`、`extra.reasoning.defaultEffort`、`extra.reasoning.supportedEfforts`、`maxOutputTokens` | [teplan-v151](../../model-sources/providers/tencent/SOURCES.md#teplan-v151)：fetched；[teprice-v151](../../model-sources/providers/tencent/SOURCES.md#teprice-v151)：fetched；[tx-plan-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-plan-20261226)：fetched；[tx-models-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-models-20261226)：fetched；[tx-thinking-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-thinking-20261226)：fetched |
| [`hy4`](../../model-sources/providers/tencent/models/hy4.md) | [`compute/coding-plans/tencent-tokenhub-plan.json`](../../../compute/coding-plans/tencent-tokenhub-plan.json) | `contextWindow`、`extra.reasoning.defaultEffort`、`extra.reasoning.supportedEfforts`、`maxOutputTokens` | [teplan-v151](../../model-sources/providers/tencent/SOURCES.md#teplan-v151)：fetched；[teprice-v151](../../model-sources/providers/tencent/SOURCES.md#teprice-v151)：fetched；[tx-plan-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-plan-20261226)：fetched；[tx-models-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-models-20261226)：fetched；[tx-thinking-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-thinking-20261226)：fetched |
| [`tc-code-latest`](../../model-sources/providers/tencent/models/tc-code-latest.md) | [`compute/coding-plans/tencent-token.json`](../../../compute/coding-plans/tencent-token.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [old-auto-v151](../../model-sources/providers/tencent/SOURCES.md#old-auto-v151)：fetched；[teprice-v151](../../model-sources/providers/tencent/SOURCES.md#teprice-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched；[tencent-token-plan-doc](../../model-sources/providers/tencent/SOURCES.md#tencent-token-plan-doc)：fetched；[tokenhub-model-list](../../model-sources/providers/tencent/SOURCES.md#tokenhub-model-list)：fetched |
| [`tc-code-latest`](../../model-sources/providers/tencent/models/tc-code-latest.md) | [`compute/coding-plans/tencent-tokenhub-plan.json`](../../../compute/coding-plans/tencent-tokenhub-plan.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [teplan-v151](../../model-sources/providers/tencent/SOURCES.md#teplan-v151)：fetched；[teprice-v151](../../model-sources/providers/tencent/SOURCES.md#teprice-v151)：fetched；[tx-plan-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-plan-20261226)：fetched |

## 已有部分参数证明，仍需区分未证明字段（6 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`hy3`](../../model-sources/providers/tencent/models/hy3.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens` | [temodels-v151](../../model-sources/providers/tencent/SOURCES.md#temodels-v151)：fetched；[tereleases-v151](../../model-sources/providers/tencent/SOURCES.md#tereleases-v151)：fetched；[te3ret-v151](../../model-sources/providers/tencent/SOURCES.md#te3ret-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hy4-flash`](../../model-sources/providers/tencent/models/hy4-flash.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [tokenhub-models-20261116](../../model-sources/providers/tencent/SOURCES.md#tokenhub-models-20261116)：fetched；[tokenhub-models-20261226](../../model-sources/providers/tencent/SOURCES.md#tokenhub-models-20261226)：fetched |
| [`hy4-flash`](../../model-sources/providers/tencent/models/hy4-flash.md) | [`compute/providers/tencent-tokenhub.json`](../../../compute/providers/tencent-tokenhub.json) | `extra.reasoning.supportedEfforts` | [tx-models-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-models-20261226)：fetched；[tx-price-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-price-20261226)：fetched；[tx-thinking-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-thinking-20261226)：fetched |
| [`hy4-preview`](../../model-sources/providers/tencent/models/hy4-preview.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `id`、`spec.contextWindow` | [tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hy4`](../../model-sources/providers/tencent/models/hy4.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [tokenhub-models-20261116](../../model-sources/providers/tencent/SOURCES.md#tokenhub-models-20261116)：fetched |
| [`hy4`](../../model-sources/providers/tencent/models/hy4.md) | [`compute/providers/tencent-tokenhub.json`](../../../compute/providers/tencent-tokenhub.json) | `extra.reasoning.supportedEfforts` | [tx-models-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-models-20261226)：fetched；[tx-price-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-price-20261226)：fetched；[tx-thinking-20261226](../../model-sources/providers/tencent/SOURCES.md#tx-thinking-20261226)：fetched |

## 历史身份/参数不证明当前可用性（3 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`hunyuan-t1-latest`](../../model-sources/providers/tencent/models/hunyuan-t1-latest.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens`、`spec.supportsReasoning` | [migration-v151](../../model-sources/providers/tencent/SOURCES.md#migration-v151)：fetched；[legacy-v151](../../model-sources/providers/tencent/SOURCES.md#legacy-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hunyuan-turbos-latest`](../../model-sources/providers/tencent/models/hunyuan-turbos-latest.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens` | [migration-v151](../../model-sources/providers/tencent/SOURCES.md#migration-v151)：fetched；[legacy-v151](../../model-sources/providers/tencent/SOURCES.md#legacy-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |
| [`hy3-preview`](../../model-sources/providers/tencent/models/hy3-preview.md) | [`compute/model-specs/tencent.json`](../../../compute/model-specs/tencent.json) | `spec.contextWindow`、`spec.defaultTemperature`、`spec.supportsReasoning` | [te3preview-v151](../../model-sources/providers/tencent/SOURCES.md#te3preview-v151)：fetched；[teplan-v151](../../model-sources/providers/tencent/SOURCES.md#teplan-v151)：fetched；[tencent](../../model-sources/providers/tencent/SOURCES.md#tencent)：fetched |

说明：缺少字段引用表示本仓尚未登记官方证明，不等于已证明数据错误。关键字段列表包括身份、数值限制、采样、价格与部分推理合同；不是全部 API 参数清单。routing、优先级、产品能力标签和预设启用状态不按供应商事实判错。保守兼容预算、未公开价格和历史参数的详细边界见原单模型文件。
