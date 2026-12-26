# glm-5.3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-5.3`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

Token Plan 个人版表列出该 ID 和推理模型、文本生成。套餐独立限额未从按量接口推定。 [ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)

## 适用接入面

- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)

## 2026-12-26 批次 158 复核

**compute/coding-plans/dashscope-token-plan.json** 官方同套餐 OpenClaw 模板走 Anthropic 兼容端点，按 exact ID 的本地窗口和输出是示例。现行 OpenAI 兼容入口的服务器硬限及思考值未由此确定，既有保守预算独立保留。费用按订阅额度核对。 官方示例的窗口 / 输出预算 202752 / 16384 token。现行配置为 1000000 / 128000 token。 [ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-token-plan.json** 北京 Token Plan OpenAI 兼容的 Qwen Code 官方客户端配置 1000000 token 窗口。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 128000 token 的客户端预算。 官方客户端为思考开关模式，撤下本入口未证实的多级推理选择。 保留 GLM-5.3 强制思考。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"glm-5.3"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "math",
    "multilingual",
    "tool_use",
    "agent",
    "long_context"
  ],
  "extra.thinkingOnly": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-5.3` | 1000000 / 128000 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`serviceType`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`contextWindow`→[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、`extra.thinkingOnly`→[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159) | [qwen-models](../SOURCES.md#qwen-models)、[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、[ali-template-plan-v158](../SOURCES.md#ali-template-plan-v158)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-qc-token-openai-v159](../SOURCES.md#ali-qc-token-openai-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `b7ba962fb6b9f66b9b2955142b219e951b114372fe03ec6d8cb03f647a5a618b` |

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
