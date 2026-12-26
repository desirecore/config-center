# xai：官网与来源缺口单列

[总目录](../README.md) · [官方入口与读取状态](../../model-sources/providers/xai/SOURCES.md) · [核查原因和后续计划](../../model-sources/providers/xai/AUDIT.md)

本表从现有字段证明生成，不重新访问官网、不刷新核验日期、不改变模型数据。每个接入面单独计数。

## 未登记官方入口（0 条）

无该类记录。

## 未取得可读官网证据（0 条）

无该类记录。

## 入口有读取记录，但本条模型无字段证明（0 条）

无该类记录。

## 仅确认 ID，参数来源未登记（0 条）

无该类记录。

## 已有部分参数证明，仍需区分未证明字段（7 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`grok-4-3`](../../model-sources/providers/xai/models/grok-4-3.md) | [`compute/model-specs/xai.json`](../../../compute/model-specs/xai.json) | `id` | [xai](../../model-sources/providers/xai/SOURCES.md#xai)：fetched；[x-grok-4-3-v151](../../model-sources/providers/xai/SOURCES.md#x-grok-4-3-v151)：fetched；[x-change-v151](../../model-sources/providers/xai/SOURCES.md#x-change-v151)：fetched；[x-43-v157](../../model-sources/providers/xai/SOURCES.md#x-43-v157)：fetched；[x43-v159](../../model-sources/providers/xai/SOURCES.md#x43-v159)：fetched |
| [`grok-4.20-0309-reasoning`](../../model-sources/providers/xai/models/grok-4.20-0309-reasoning.md) | [`compute/providers/xai.json`](../../../compute/providers/xai.json) | `maxOutputTokens` | [xai-grok420-20261226](../../model-sources/providers/xai/SOURCES.md#xai-grok420-20261226)：fetched；[xai-x-grok420-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-grok420-v158)：fetched；[xai-x-reason-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-reason-v158)：fetched；[x420-v159](../../model-sources/providers/xai/SOURCES.md#x420-v159)：fetched |
| [`grok-4.20-0309-reasoning`](../../model-sources/providers/xai/models/grok-4.20-0309-reasoning.md) | [`compute/model-specs/xai.json`](../../../compute/model-specs/xai.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [xai-grok420-20261226](../../model-sources/providers/xai/SOURCES.md#xai-grok420-20261226)：fetched；[xai-x-grok420-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-grok420-v158)：fetched；[xai-x-reason-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-reason-v158)：fetched；[x420-v159](../../model-sources/providers/xai/SOURCES.md#x420-v159)：fetched |
| [`grok-4.3`](../../model-sources/providers/xai/models/grok-4.3.md) | [`compute/providers/xai.json`](../../../compute/providers/xai.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [grok43-model](../../model-sources/providers/xai/SOURCES.md#grok43-model)：fetched；[xai-grok43-20261226](../../model-sources/providers/xai/SOURCES.md#xai-grok43-20261226)：fetched；[x-43-v157](../../model-sources/providers/xai/SOURCES.md#x-43-v157)：fetched；[xai-x-grok43-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-grok43-v158)：fetched；[xai-x-reason-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-reason-v158)：fetched |
| [`grok-4.5`](../../model-sources/providers/xai/models/grok-4.5.md) | [`compute/model-specs/xai.json`](../../../compute/model-specs/xai.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [xai](../../model-sources/providers/xai/SOURCES.md#xai)：fetched；[x-grok-4-5-v151](../../model-sources/providers/xai/SOURCES.md#x-grok-4-5-v151)：fetched；[x-change-v151](../../model-sources/providers/xai/SOURCES.md#x-change-v151)：fetched；[xai-x45-md-v158](../../model-sources/providers/xai/SOURCES.md#xai-x45-md-v158)：fetched；[xai-x-reason-v158](../../model-sources/providers/xai/SOURCES.md#xai-x-reason-v158)：fetched |
| [`grok-4.7`](../../model-sources/providers/xai/models/grok-4.7.md) | [`compute/providers/xai.json`](../../../compute/providers/xai.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [xai-grok47-20261226](../../model-sources/providers/xai/SOURCES.md#xai-grok47-20261226)：fetched |
| [`grok-4.7`](../../model-sources/providers/xai/models/grok-4.7.md) | [`compute/model-specs/xai.json`](../../../compute/model-specs/xai.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [xai](../../model-sources/providers/xai/SOURCES.md#xai)：fetched；[x-grok-4-7-v151](../../model-sources/providers/xai/SOURCES.md#x-grok-4-7-v151)：fetched；[x-change-v151](../../model-sources/providers/xai/SOURCES.md#x-change-v151)：fetched |

## 历史身份/参数不证明当前可用性（1 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`grok-4-1-fast-reasoning`](../../model-sources/providers/xai/models/grok-4-1-fast-reasoning.md) | [`compute/model-specs/xai.json`](../../../compute/model-specs/xai.json) | `spec.contextWindow`、`spec.defaultTemperature`、`spec.maxOutputTokens`、`spec.supportsReasoning` | [xai](../../model-sources/providers/xai/SOURCES.md#xai)：fetched；[x-old-v151](../../model-sources/providers/xai/SOURCES.md#x-old-v151)：fetched；[x-grok-4-1-fast-reasoning-v151](../../model-sources/providers/xai/SOURCES.md#x-grok-4-1-fast-reasoning-v151)：unreadable |

说明：缺少字段引用表示本仓尚未登记官方证明，不等于已证明数据错误。关键字段列表包括身份、数值限制、采样、价格与部分推理合同；不是全部 API 参数清单。routing、优先级、产品能力标签和预设启用状态不按供应商事实判错。保守兼容预算、未公开价格和历史参数的详细边界见原单模型文件。
