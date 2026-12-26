# minimax-m2.5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`minimax-m2.5`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 批次 153

[千帆旧套餐](../SOURCES.md#v152-bd-oldplan)固定选型表未列此 ID。本仓仅保留[控制台选型](qianfan-code-latest.md)，撤下本条固定预设，不推断存量账号权限或其他渠道状态。

## 2026-12-26 目录与源码复核（批次 152）

千帆按量台账与套餐授权分开，不能凭 M2.5 的原厂或按量状态认定套餐仍可用。存量套餐的目录需鉴权，V1 与 V2 均不列入默认候选，保留显式配置。 [v152-bd-oldplan](../SOURCES.md#v152-bd-oldplan)、[v152-bd-report](../SOURCES.md#v152-bd-report)、[v152-bd-renewal](../SOURCES.md#v152-bd-renewal)、[v152-bd-model](../SOURCES.md#v152-bd-model)、[v152-bd-list](../SOURCES.md#v152-bd-list)、[v152-bd-retired](../SOURCES.md#v152-bd-retired)

该接入的 `extra.deprecated` 用于兼容旧客户端的候选筛选。下方提示仅说明资格限制，不代表原厂宣布停服。

## 2026-12-26 首轮核查（批次 151）

固定型号表目前仅列 deepseek-v4-pro 和 glm-5.1。未证实该旧 ID 仍有套餐权限或原倍率，撤下旧倍率描述，保留存量配置待核。 [bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226)

## 适用接入面

- 历史接入 [compute/coding-plans/baidu-coding.json](../access/coding-plans--baidu-coding.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/coding-plans/baidu-coding.json

[查看配置](../../../../../compute/coding-plans/baidu-coding.json) · [接入面说明](../access/coding-plans--baidu-coding.md)

撤下前配置快照。原核验状态和指纹仅用于回查。

<!-- historical-source-details: {"config":"compute/coding-plans/baidu-coding.json","id":"minimax-m2.5"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use"
  ],
  "description": "MiniMax M2.5，旧版千帆 Coding Plan 兼容记录，是否可用以存量账号为准",
  "displayName": "MiniMax M2.5",
  "extra.deprecated": true,
  "extra.deprecationNotice": "千帆旧版 Coding Plan 已停止新购。此型号仅保留给存量配置，实际可用性请以原订阅权限为准。"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/baidu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `minimax-m2.5` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[baidu-plan](../SOURCES.md#baidu-plan) | [baidu-plan](../SOURCES.md#baidu-plan)、[qianfan-function-calling](../SOURCES.md#qianfan-function-calling)、[qianfan-coding-plan-tools](../SOURCES.md#qianfan-coding-plan-tools)、[bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226)、[v152-bd-oldplan](../SOURCES.md#v152-bd-oldplan)、[v152-bd-report](../SOURCES.md#v152-bd-report)、[v152-bd-renewal](../SOURCES.md#v152-bd-renewal)、[v152-bd-model](../SOURCES.md#v152-bd-model)、[v152-bd-list](../SOURCES.md#v152-bd-list)、[v152-bd-retired](../SOURCES.md#v152-bd-retired) | partial | `50919492d63018996ee3dfb4d8153b54b5c4379cfe6d7f36b6e398dd317ba9b9` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。千帆 Function calling 文档「支持模型范围」列有 minimax-m2.5；Coding Plan 文档可配置的 Model Name 含 minimax-m2.5（套餐表标注即将下线）。套餐当前可用性未重新核实。依据：[qianfan-function-calling](../SOURCES.md#qianfan-function-calling)、[qianfan-coding-plan-tools](../SOURCES.md#qianfan-coding-plan-tools)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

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
  "supplier": "baidu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
