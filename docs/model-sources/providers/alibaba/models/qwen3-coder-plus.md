# qwen3-coder-plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-coder-plus`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

**旧 Coding Plan** Qwen Code 旧预设曾登记 1000000 的客户端窗口。北京套餐两次完整目录均仅返回六款，与当前套餐表完全一致。仅撤下此接入并登记 tombstone，不推断其他渠道停服。 [v152-ali-c-list](../SOURCES.md#v152-ali-c-list)、[v152-ali-coding-plan](../SOURCES.md#v152-ali-coding-plan)、[v152-ali-preset](../SOURCES.md#v152-ali-preset)

**共享规格** 按量 API 于 2026-10-10 下线，北京旧编程套餐实时目录也不再提供。旧客户端种子的 1000000 窗口不作为原厂硬上限。仅保留精确历史身份，不继承其他 Coder 的能力、预算或路由。 [v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation)、[v152-ali-c-list](../SOURCES.md#v152-ali-c-list)、[v152-ali-preset](../SOURCES.md#v152-ali-preset)、[v152-ali-discontinued](../SOURCES.md#v152-ali-discontinued)

## 2026-12-26 首轮核查（批次 151）

**旧 Coding Plan** 旧 Coding Plan 当前套餐表与上下文 FAQ 都不列该型号。阿里云 OpenClaw 部署示例曾列此 ID，但无法证明当前权限或实际限额。 [ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)、[ali-coding-plan-faq-review-20261226](../SOURCES.md#ali-coding-plan-faq-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)、[ali-faq-review-20261226](../SOURCES.md#ali-faq-review-20261226)

**共享规格** 百炼按量 API 已列入 2026-10-10 下线清单。保留原有精确名称，未确认旧套餐停服，维持仅身份匹配，不继承相近型号限额。 [ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)

## 适用接入面

- 历史接入 [compute/coding-plans/dashscope-coding.json](../access/coding-plans--dashscope-coding.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/coding-plans/dashscope-coding.json

[查看配置](../../../../../compute/coding-plans/dashscope-coding.json) · [接入面说明](../access/coding-plans--dashscope-coding.md)

撤下前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/dashscope-coding.json","id":"qwen3-coder-plus"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 65536,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "tool_use"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/dashscope-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-coder-plus` | 1000000 / 65536 | 套餐：未声明 / 未声明 | `modelName`→[qwen-pricing](../SOURCES.md#qwen-pricing) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)、[ali-coding-plan-faq-review-20261226](../SOURCES.md#ali-coding-plan-faq-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)、[ali-faq-review-20261226](../SOURCES.md#ali-faq-review-20261226) | partial | `7393f6dd047b0e760e981319cc1e784669f122886631e02ebd0d51166c4dc768` |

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

## compute/model-specs/qwen.json：精确绑定

仅登记旧接入的精确名称，不继承其他版本的能力或额度。

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-coder-plus"} -->
```json
{
  "spec.description": "百炼历史编程型号，仅保留精确名称，不从相邻型号继承能力或限额"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-coder-plus` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226) | [qwen-coding](../SOURCES.md#qwen-coding)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)、[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation)、[v152-ali-c-list](../SOURCES.md#v152-ali-c-list)、[v152-ali-preset](../SOURCES.md#v152-ali-preset)、[v152-ali-discontinued](../SOURCES.md#v152-ali-discontinued) | historical | `2d1b21bea1164538d0a497ec93545343cbaddd094e4f3926abeb4ec87f7b50e2` |
