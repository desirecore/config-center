# qwen-max：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen-max`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 32768，单次输出上限 8192。最大输入 30720，实际输出受剩余窗口约束。 [ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/model-specs/qwen.json** 兼容 API 明列 qwen-max 对应模式的温度 0.7。共享行记录的是该已知兼容默认或原已知模式的默认值，账号及路由另验。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen-max"} -->
```json
{
  "spec.contextWindow": 32768,
  "spec.maxOutputTokens": 8192,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use"
  ],
  "spec.defaultTemperature": 0.7
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-max` | 32768 / 8192 | 非计价主数据 | `id`→[ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)、`spec.contextWindow`→[ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)、`spec.maxOutputTokens`→[ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)、`spec.defaultTemperature`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[bailian-qwen-max-caps](../SOURCES.md#bailian-qwen-max-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)、[ali-qwen-max-20261226](../SOURCES.md#ali-qwen-max-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `0b0943664ad4fbcb94f1bf3e1f1e7cadd6187cdc93bef46015747317acf14a22` |

- 2026-10-05 工具调用核对：`spec.capabilities` 增加 `tool_use`。百炼型号页模型能力表：华北 2（北京）Function Calling 支持，新加坡（国际）不支持；Function Calling 指南的支持清单列有 Qwen-Max 系列。标签按北京地域记，国际站接入不适用。依据：[bailian-qwen-max-caps](../SOURCES.md#bailian-qwen-max-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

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
