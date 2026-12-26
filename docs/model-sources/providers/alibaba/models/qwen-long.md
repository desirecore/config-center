# qwen-long：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen-long`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 10000000，单次输出上限 8192。最大输入 10000000，实际输出受剩余窗口约束。此前单次输出 32768 已改为 8192。北京按量基础价每百万 token 输入 0.5 元，输出 2 元。 [ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)

百炼按量 API 公告列入 2027-03-01 计划下线名单，2026-12-30 停止新购，时间以实际变更为准。此处仅记录预告，不延伸到套餐。 [ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226)

## 适用接入面

- 历史接入 [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** qwen-long 兼容接口默认温度 1、top_p 0.8。保留按量入口参数与原停服计划。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

**compute/model-specs/qwen.json** 兼容 API 明列 qwen-long 对应模式的温度 1。共享行记录的是该已知兼容默认或原已知模式的默认值，账号及路由另验。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-03-01，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#ali-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#ali-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/dashscope.json","id":"qwen-long"} -->
```json
{
  "contextWindow": 10000000,
  "maxOutputTokens": 8192,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "ultra_long_context",
    "document_processing"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 0.8,
  "inputPrice": 0.5,
  "outputPrice": 2,
  "description": "通义千问 Long，支持 1000 万上下文，适合超长文档处理"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `qwen-long` | 10000000 / 8192 | CNY：0.5 / 2 | `modelName`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`contextWindow`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`maxOutputTokens`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`inputPrice`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`outputPrice`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`defaultTemperature`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、`defaultTopP`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226) | partial | `63048c172ab4cce853e4136a61fc832aca580ace24e0c550a8b5b61bd6658a6c` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen-long"} -->
```json
{
  "spec.contextWindow": 10000000,
  "spec.maxOutputTokens": 8192,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "ultra_long_context",
    "document_processing"
  ],
  "spec.defaultTemperature": 1
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-long` | 10000000 / 8192 | 非计价主数据 | `id`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`spec.contextWindow`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`spec.maxOutputTokens`→[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、`spec.defaultTemperature`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen-long-20261226](../SOURCES.md#ali-qwen-long-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | historical | `8157a2d60db424a41f76df62ec43dbb7c9ebfaeae4682a58306164bc8d192993` |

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
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
