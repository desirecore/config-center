# moorethread：官网与来源缺口单列

[总目录](../README.md) · [官方入口与读取状态](../../model-sources/providers/moorethread/SOURCES.md) · [核查原因和后续计划](../../model-sources/providers/moorethread/AUDIT.md)

本表从现有字段证明生成，不重新访问官网、不刷新核验日期、不改变模型数据。每个接入面单独计数。

## 未登记官方入口（0 条）

无该类记录。

## 未取得可读官网证据（0 条）

无该类记录。

## 入口有读取记录，但本条模型无字段证明（1 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`mt-coder`](../../model-sources/providers/moorethread/models/mt-coder.md) | [`compute/coding-plans/moorethread-coding.json`](../../../compute/coding-plans/moorethread-coding.json) | `modelName` | [mt-plan-v151](../../model-sources/providers/moorethread/SOURCES.md#mt-plan-v151)：fetched；[mt-tools-v151](../../model-sources/providers/moorethread/SOURCES.md#mt-tools-v151)：fetched；[moorethread](../../model-sources/providers/moorethread/SOURCES.md#moorethread)：shell；[mt-public-models-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-public-models-v152)：unreadable；[mt-new-public-models-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-new-public-models-v152)：unreadable；[mt-plan-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-plan-v152)：fetched；[mt-guide-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-guide-v152)：fetched；[mt-svc-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-svc-v152)：fetched；[mt-faq-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-faq-v152)：fetched；[mt-portal-v155](../../model-sources/providers/moorethread/SOURCES.md#mt-portal-v155)：shell；[mt-offers-v155](../../model-sources/providers/moorethread/SOURCES.md#mt-offers-v155)：fetched；[mt-legacy-console-v155](../../model-sources/providers/moorethread/SOURCES.md#mt-legacy-console-v155)：unreadable |

## 仅确认 ID，参数来源未登记（0 条）

无该类记录。

## 已有部分参数证明，仍需区分未证明字段（1 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`GLM-4.7`](../../model-sources/providers/moorethread/models/glm-4.7.md) | [`compute/coding-plans/moorethread-kuae-coding.json`](../../../compute/coding-plans/moorethread-kuae-coding.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [mt-svc-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-svc-v152)：fetched；[mt-plan-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-plan-v152)：fetched；[mt-guide-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-guide-v152)：fetched；[mt-new-public-models-v152](../../model-sources/providers/moorethread/SOURCES.md#mt-new-public-models-v152)：unreadable |

## 历史身份/参数不证明当前可用性（0 条）

无该类记录。

说明：缺少字段引用表示本仓尚未登记官方证明，不等于已证明数据错误。关键字段列表包括身份、数值限制、采样、价格与部分推理合同；不是全部 API 参数清单。routing、优先级、产品能力标签和预设启用状态不按供应商事实判错。保守兼容预算、未公开价格和历史参数的详细边界见原单模型文件。
