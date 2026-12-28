# siliconflow：官网与来源缺口单列

[总目录](../README.md) · [官方入口与读取状态](../../model-sources/providers/siliconflow/SOURCES.md) · [核查原因和后续计划](../../model-sources/providers/siliconflow/AUDIT.md)

本表从现有字段证明生成，不重新访问官网、不刷新核验日期、不改变模型数据。每个接入面单独计数。

## 未登记官方入口（0 条）

无该类记录。

## 未取得可读官网证据（0 条）

无该类记录。

## 入口有读取记录，但本条模型无字段证明（0 条）

无该类记录。

## 仅确认 ID，参数来源未登记（0 条）

无该类记录。

## 已有部分参数证明，仍需区分未证明字段（4 条）

| 模型 | 接入面 | 未登记证明的关键字段 | 官网入口/读取结果 |
| --- | --- | --- | --- |
| [`BAAI/bge-m3`](../../model-sources/providers/siliconflow/models/baai--bge-m3.md) | [`compute/providers/siliconflow.json`](../../../compute/providers/siliconflow.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [siliconflow](../../model-sources/providers/siliconflow/SOURCES.md#siliconflow)：fetched；[sf-price-v151](../../model-sources/providers/siliconflow/SOURCES.md#sf-price-v151)：fetched；[sf-live-v151](../../model-sources/providers/siliconflow/SOURCES.md#sf-live-v151)：fetched；[sf-m3-catalog-v158](../../model-sources/providers/siliconflow/SOURCES.md#sf-m3-catalog-v158)：fetched |
| [`Kev-4b`](../../model-sources/providers/siliconflow/models/kev-4b.md) | [`compute/providers/siliconflow.json`](../../../compute/providers/siliconflow.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [siliconflow-decision-cn](../../model-sources/providers/siliconflow/SOURCES.md#siliconflow-decision-cn)：fetched；[siliconflow-key-upgrade](../../model-sources/providers/siliconflow/SOURCES.md#siliconflow-key-upgrade)：fetched |
| [`Qwen/Qwen3.8-27B`](../../model-sources/providers/siliconflow/models/qwen--qwen3.8-27b.md) | [`compute/providers/siliconflow.json`](../../../compute/providers/siliconflow.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [sf-live-v151](../../model-sources/providers/siliconflow/SOURCES.md#sf-live-v151)：fetched；[sf-price-v151](../../model-sources/providers/siliconflow/SOURCES.md#sf-price-v151)：fetched |
| [`SemIf`](../../model-sources/providers/siliconflow/models/semif.md) | [`compute/providers/siliconflow.json`](../../../compute/providers/siliconflow.json) | 已登记关键字段都有证明；其他合同限制仍按原记录复核 | [siliconflow-decision-cn](../../model-sources/providers/siliconflow/SOURCES.md#siliconflow-decision-cn)：fetched；[siliconflow-key-upgrade](../../model-sources/providers/siliconflow/SOURCES.md#siliconflow-key-upgrade)：fetched |

## 历史身份/参数不证明当前可用性（0 条）

无该类记录。

说明：缺少字段引用表示本仓尚未登记官方证明，不等于已证明数据错误。关键字段列表包括身份、数值限制、采样、价格与部分推理合同；不是全部 API 参数清单。routing、优先级、产品能力标签和预设启用状态不按供应商事实判错。保守兼容预算、未公开价格和历史参数的详细边界见原单模型文件。
