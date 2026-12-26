# glm-4.7：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-4.7`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

**旧 Coding Plan** Qwen Code 旧预设曾登记 202752 的客户端窗口。北京套餐两次完整目录均仅返回六款，与当前套餐表完全一致。仅撤下此接入并登记 tombstone，不推断其他渠道停服。 [v152-ali-c-list](../SOURCES.md#v152-ali-c-list)、[v152-ali-coding-plan](../SOURCES.md#v152-ali-coding-plan)、[v152-ali-preset](../SOURCES.md#v152-ali-preset)

**Token Plan** 个人与团队版清单、更新记录和 FAQ 均未给出该 ID 的窗口与输出。目录查询返回 401。保留 Token Plan 兼容入口，标明权限和预算待核，不套用旧 Coding Plan 的窗口。 [v152-ali-token-plan-product-updates](../SOURCES.md#v152-ali-token-plan-product-updates)、[v152-ali-token-plan-faq](../SOURCES.md#v152-ali-token-plan-faq)、[v152-ali-token-plan-personal-overview](../SOURCES.md#v152-ali-token-plan-personal-overview)、[v152-ali-token-plan-team-overview](../SOURCES.md#v152-ali-token-plan-team-overview)、[v152-ali-p-list](../SOURCES.md#v152-ali-p-list)

## 2026-12-26 首轮核查（批次 151）

**旧 Coding Plan** 旧 Coding Plan 当前套餐表与上下文 FAQ 都不列该型号。按量 API 的退役表未明确覆盖此套餐，窗口和输出保持未核。 [ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)、[ali-coding-plan-faq-review-20261226](../SOURCES.md#ali-coding-plan-faq-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)

**Token Plan** 个人及团队 Token Plan 当前公开清单均未列出该 ID。按量 API 的下线日期未明确覆盖该套餐，保留历史预算，账号权限另核。 [ali-token-plan-personal-overview-review-20261226](../SOURCES.md#ali-token-plan-personal-overview-review-20261226)、[ali-token-plan-team-overview-review-20261226](../SOURCES.md#ali-token-plan-team-overview-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)

## 适用接入面

- 历史接入 [compute/coding-plans/dashscope-coding.json](../access/coding-plans--dashscope-coding.md)
- 历史接入 [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)

## 2026-12-26 批次 154 复核

**套餐接入** 北京 Token Plan 早期与现行 Qwen Code 预设均未列该 ID。202752 窗口属于另一个 Coding Plan。按量主线的下线公告不作为套餐结论，目录查询返回 401，继续按存量配置待核。 [qwen-beijing-plan-v154](../SOURCES.md#qwen-beijing-plan-v154)、[qwen-plan-split-v154](../SOURCES.md#qwen-plan-split-v154)、[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation)、[v152-ali-p-list](../SOURCES.md#v152-ali-p-list)

## 2026-12-26 批次 155 复核

**北京 Token Plan** 该预设在 Coding Plan 接入时加入，切回 Token Plan 后沿用。北京个人版和团队版的完整支持清单均未列此 ID，官方扩展也将两种套餐分表。按接入归属错误撤下，保留智谱直连与其他套餐，不套用按量退役日期。 [ali-plan-validation-v155](../SOURCES.md#ali-plan-validation-v155)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)、[ali-extension-split-v155](../SOURCES.md#ali-extension-split-v155)

本仓[01764d4](https://github.com/desirecore/config-center/commit/01764d447debc5f11db07026e4a70a586213e236)最初的 Token Plan 配置未含该 ID。[00e148a](https://github.com/desirecore/config-center/commit/00e148af8ee45e0013e63a5052193bd873981437)将同名文件改指 Coding Plan 的 `coding.dashscope.aliyuncs.com` 后加入 `glm-4.7`。[66113b0](https://github.com/desirecore/config-center/commit/66113b06cf64026d9bd563eb3a26fe26fb54a468)恢复 Token Plan 域名时保留了该条和 200000 / 128000 的预算。[92e0d46](https://github.com/desirecore/config-center/commit/92e0d4651a9f7ce61208e342e1f3ac88e2c7e3e0)按智谱资料把输出改为 131072。上述历史能说明数值来源，不能证明北京 Token Plan 的权限或上限。 匿名目录需要鉴权，无法证明特定账号权限。[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation)、[v152-ali-p-list](../SOURCES.md#v152-ali-p-list)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/coding-plans/dashscope-coding.json

[查看配置](../../../../../compute/coding-plans/dashscope-coding.json) · [接入面说明](../access/coding-plans--dashscope-coding.md)

撤下前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/dashscope-coding.json","id":"glm-4.7"} -->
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
    "tool_use"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/dashscope-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.7` | 202752 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[qwen-pricing](../SOURCES.md#qwen-pricing) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[bailian-glm-4-7-caps](../SOURCES.md#bailian-glm-4-7-caps)、[bailian-coding-plan-tools](../SOURCES.md#bailian-coding-plan-tools)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)、[ali-coding-plan-review-20261226](../SOURCES.md#ali-coding-plan-review-20261226)、[ali-coding-plan-faq-review-20261226](../SOURCES.md#ali-coding-plan-faq-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226) | partial | `6176023da60e0822986ef3dd927fad84d1d1e07eef6c9af3b98fb7a860616945` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。百炼 glm-4.7 型号页模型能力表 Function Calling 支持；Coding Plan 概述的支持模型含 glm-4.7。百炼 Function Calling 指南注明调用 GLM 系列需在请求中传 tool_stream=true，否则不返回 tool_calls；套餐端点是否同样要求未核。依据：[bailian-glm-4-7-caps](../SOURCES.md#bailian-glm-4-7-caps)、[bailian-coding-plan-tools](../SOURCES.md#bailian-coding-plan-tools)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

### 历史接入 compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

撤下前配置快照。旧参数、引用和指纹仅供回查。

<!-- historical-source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"glm-4.7"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use"
  ],
  "description": "GLM-4.7，百炼 Token Plan 兼容预设，当前权限与限额需按账号确认"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `glm-4.7` | 200000 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[qwen-pricing](../SOURCES.md#qwen-pricing) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-token-plan-personal-overview-review-20261226](../SOURCES.md#ali-token-plan-personal-overview-review-20261226)、[ali-token-plan-team-overview-review-20261226](../SOURCES.md#ali-token-plan-team-overview-review-20261226)、[ali-model-depreciation-review-20261226](../SOURCES.md#ali-model-depreciation-review-20261226)、[v152-ali-token-plan-product-updates](../SOURCES.md#v152-ali-token-plan-product-updates)、[v152-ali-token-plan-faq](../SOURCES.md#v152-ali-token-plan-faq)、[v152-ali-token-plan-personal-overview](../SOURCES.md#v152-ali-token-plan-personal-overview)、[v152-ali-token-plan-team-overview](../SOURCES.md#v152-ali-token-plan-team-overview)、[v152-ali-p-list](../SOURCES.md#v152-ali-p-list)、[qwen-beijing-plan-v154](../SOURCES.md#qwen-beijing-plan-v154)、[qwen-plan-split-v154](../SOURCES.md#qwen-plan-split-v154)、[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation) | partial | `9ae6d22fec26502bf82bbc67c721890ba3114f7b76f3772ac6093c74c35b3372` |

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
