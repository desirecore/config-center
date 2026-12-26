# glm-5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

旧 Coding Plan 的专属上下文为 202752。套餐 FAQ 中的思维链长度不作为单次输出上限。 [ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)

Token Plan 团队版表列出该 ID 和推理模型、文本生成。个人版同名权限待核。套餐独立限额未从按量接口推定。 [ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)

## 适用接入面

- [compute/coding-plans/dashscope-coding.json](../access/coding-plans--dashscope-coding.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/dashscope-coding.json

[查看配置](../../../../../compute/coding-plans/dashscope-coding.json) · [接入面说明](../access/coding-plans--dashscope-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-coding.json","id":"glm-5"} -->
```json
{
  "contextWindow": 202752,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use",
    "agent"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5` | 202752 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226)、`contextWindow`→[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-coding-plan-faq-20261226](../SOURCES.md#ali-coding-plan-faq-20261226) | partial | `66a69e048be7ea1eca4abca4d9e464d9afd690fd5e823a25d191c7214ae4405c` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"glm-5"} -->
```json
{
  "contextWindow": 202752,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use",
    "agent"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5` | 202752 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226)、`serviceType`→[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-token-plan-team-overview-20261226](../SOURCES.md#ali-token-plan-team-overview-20261226) | partial | `77d4a0be1359765ee70e1d19303dd4dbc2e925094890dd058630eee2dade5d54` |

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
