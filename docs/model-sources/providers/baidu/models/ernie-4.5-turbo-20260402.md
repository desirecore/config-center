# ernie-4.5-turbo-20260402：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`ernie-4.5-turbo-20260402`。
- 原始核验日期为 2026-10-03。历次核验范围见下文。

## 2026-12-26 批次 153

[千帆旧套餐](../SOURCES.md#v152-bd-oldplan)固定选型表未列此 ID。本仓仅保留[控制台选型](qianfan-code-latest.md)，撤下本条固定预设，不推断存量账号权限或其他渠道状态。

[国内按量台账](../SOURCES.md#v152-bd-retired)确认该日期版本已于 2026-10-29 退役。撤下套餐固定接入后，已无现行预设引用这条规格。移除 `ernie-4.5` 家族匹配，只保留日期 ID 的精确匹配。旧窗口、输出与采样值仅供历史配置回查，未补得官方参数证明。

## 2026-12-26 目录与源码复核（批次 152）

**共享规格** 按量快照已退役。千帆 CLI 按账号列出可绑定服务，通用目录返回 403，未取得旧快照的窗口或输出证据。仍有旧套餐记录，不全局禁用该规格。 [v152-bd-retired](../SOURCES.md#v152-bd-retired)、[v152-bd-models-api](../SOURCES.md#v152-bd-models-api)、[v152-bd-model](../SOURCES.md#v152-bd-model)、[v152-bd-api-list](../SOURCES.md#v152-bd-api-list)

**旧套餐** 旧套餐没有明确列出此快照。存量订阅按原规则承接，迁移后的额度与型号不直接适用。V1 与 V2 均不列入默认候选，保留显式配置。 [v152-bd-oldplan](../SOURCES.md#v152-bd-oldplan)、[v152-bd-renewal](../SOURCES.md#v152-bd-renewal)、[v152-bd-report](../SOURCES.md#v152-bd-report)、[v152-bd-list](../SOURCES.md#v152-bd-list)

该接入的 `extra.deprecated` 用于兼容旧客户端的候选筛选。下方提示仅说明资格限制，不代表原厂宣布停服。

## 2026-12-26 首轮核查（批次 151）

**按量接口** 国内按量 API 已于 2026-10-29 退役。移出该入口预设并加入 tombstones，历史报价保留在原记录中。 [bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)、[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)

**共享规格** 千帆按量接口于 2026-10-29 退役。Coding Plan 仍有存量条目，不在共享层禁止调用。 [bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)

**订阅接入** 国内按量下线不直接证明 Coding Plan 的存量权限。套餐名单未列此快照，保留原 ID，取消可用性暗示。 [bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226)、[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)

## 适用接入面

- 历史按量接入 [compute/providers/baidu.json](../access/providers--baidu.md)
- 历史接入 [compute/coding-plans/baidu-coding.json](../access/coding-plans--baidu-coding.md)
- [compute/model-specs/baidu.json](../access/model-specs--baidu.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/baidu.json

[查看配置](../../../../../compute/providers/baidu.json) · [接入面说明](../access/providers--baidu.md)

退役前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/baidu.json","id":"ernie-4.5-turbo-20260402"} -->
```json
{
  "contextWindow": 131072,
  "maxOutputTokens": 12288,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "vision",
    "long_context",
    "fast"
  ],
  "defaultTemperature": 0.8,
  "defaultTopP": 1,
  "inputPrice": 0.8,
  "outputPrice": 3.2,
  "extra.cacheHitPrice": 0.2
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-4.5-turbo-20260402` | 131072 / 12288 | CNY：0.8 / 3.2 | `modelName`→[baidu-plan](../SOURCES.md#baidu-plan) | [baidu-plan](../SOURCES.md#baidu-plan) | partial | `ecaf8fa1f2121c25a95999bdf4a9b513561a6a993e4a96b73b6cf3b49096a592` |

### 历史接入 compute/coding-plans/baidu-coding.json

[查看配置](../../../../../compute/coding-plans/baidu-coding.json) · [接入面说明](../access/coding-plans--baidu-coding.md)

撤下前配置快照。原核验状态和指纹仅用于回查。

<!-- historical-source-details: {"config":"compute/coding-plans/baidu-coding.json","id":"ernie-4.5-turbo-20260402"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "fast"
  ],
  "description": "文心 ERNIE 4.5 Turbo，旧版千帆 Coding Plan 兼容记录，是否可用以存量账号为准",
  "displayName": "文心 ERNIE 4.5 Turbo",
  "extra.deprecated": true,
  "extra.deprecationNotice": "千帆旧版 Coding Plan 已停止新购。此型号仅保留给存量配置，实际可用性请以原订阅权限为准。"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/baidu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-4.5-turbo-20260402` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[baidu-plan](../SOURCES.md#baidu-plan)、`description`→[baidu-plan](../SOURCES.md#baidu-plan) | [baidu-plan](../SOURCES.md#baidu-plan)、[bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226)、[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)、[v152-bd-oldplan](../SOURCES.md#v152-bd-oldplan)、[v152-bd-renewal](../SOURCES.md#v152-bd-renewal)、[v152-bd-report](../SOURCES.md#v152-bd-report)、[v152-bd-list](../SOURCES.md#v152-bd-list) | partial | `b3f33ff3d0bd09a4192bc7ec59c570f5b581f218a3de951bfaceb5454d45bc3a` |

### compute/model-specs/baidu.json

[查看配置](../../../../../compute/model-specs/baidu.json) · [接入面说明](../access/model-specs--baidu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/baidu.json","id":"ernie-4.5-turbo-20260402"} -->
```json
{
  "spec.contextWindow": 131072,
  "spec.maxOutputTokens": 12288,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "vision",
    "long_context",
    "fast"
  ],
  "spec.defaultTemperature": 0.8,
  "match.exact": ["ernie-4.5-turbo-20260402"],
  "spec.description": "文心 ERNIE 4.5 Turbo 日期快照，国内按量接口已退役，仅保留旧配置的精确匹配。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-4.5-turbo-20260402` | 131072 / 12288 | 非计价主数据 | `id`→[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226) | [baidu-plan](../SOURCES.md#baidu-plan)、[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)、[v152-bd-retired](../SOURCES.md#v152-bd-retired)、[v152-bd-models-api](../SOURCES.md#v152-bd-models-api)、[v152-bd-model](../SOURCES.md#v152-bd-model)、[v152-bd-api-list](../SOURCES.md#v152-bd-api-list) | historical | `ba83ff9c5ca729e5722d11ef29ad69f81d588efc431cc28383cada096ff81c13` |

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
