# kimi-k2.5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kimi-k2.5`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/moonshot.json](../access/providers--moonshot.md)
- [compute/model-specs/moonshot.json](../access/model-specs--moonshot.md)

## 2026-12-26 批次 151 复核

**接入**　官方 2026 年 8 月更新明确该 API 型号已下线并会返回 404。移出原厂预设并登记旧 ID，其他套餐或平台单独判断。 [kimi-state-v151](../SOURCES.md#kimi-state-v151) [kimi-events-v151](../SOURCES.md#kimi-events-v151)

**共享规格**　原厂直连已下线，其他供应商仍可能托管。K2.5 模型卡支持思考模式，权重最大位置数 262144。保留共享旧预算 256000，单独的平台窗口和输出不据此放大。 [kimi-k25-model-v151](../SOURCES.md#kimi-k25-model-v151) [kimi-k25-config-v151](../SOURCES.md#kimi-k25-config-v151) [kimi-state-v151](../SOURCES.md#kimi-state-v151) [kimi-cost-v151](../SOURCES.md#kimi-cost-v151)

## 批次 157 复核

**`compute/model-specs/moonshot.json`** 当前原厂目录确认 K2.5 已下线。公开模型卡确认离线模型身份和 256K 上下文；仍在百炼套餐内的同名接入另验。 [km-k25-weights-v157](../SOURCES.md#km-k25-weights-v157)、[km-models-v157](../SOURCES.md#km-models-v157)

## 批次 158 复核

**`compute/model-specs/moonshot.json`** 原厂按量已停止 K2.5，当前另有第三方套餐绑定。开源权重参数不能证明第三方限额，本批移除默认温度固定值，原窗口与输出仍作为兼容预算。 [km-api-lifecycle-v158](../SOURCES.md#km-api-lifecycle-v158)、[km-k25-weights-v157](../SOURCES.md#km-k25-weights-v157)、[kimi-k25-config-v151](../SOURCES.md#kimi-k25-config-v151)

## 2026-12-26 批次 159 复核

**共享规格** 官方权重列 262144 个位置，共享窗口修为 262144。样例输出属调用配置；移去共享固定输出，两个百炼套餐各保留原 32768 本地预算。 [kimi-k25-positions-v159](../SOURCES.md#kimi-k25-positions-v159)、[kimi-k25-card-v159](../SOURCES.md#kimi-k25-card-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/moonshot.json

[查看配置](../../../../../compute/providers/moonshot.json) · [接入面说明](../access/providers--moonshot.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/moonshot.json","id":"kimi-k2.5"} -->
```json
{
  "contextWindow": 262144,
  "maxOutputTokens": 32768,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "tool_use",
    "agent",
    "long_context",
    "vision",
    "video_understanding",
    "image_understanding"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 0.95,
  "inputPrice": 4,
  "outputPrice": 21,
  "extra.cacheHitPrice": 0.7
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k2.5` | 262144 / 32768 | CNY：4 / 21 | 待核实 | [kimi-k3](../SOURCES.md#kimi-k3) | pending | `bc4d624b267c8b2b4975c72162636d2ce86f2ee763ce1837b613c644d78331d5` |

### compute/model-specs/moonshot.json

[查看配置](../../../../../compute/model-specs/moonshot.json) · [接入面说明](../access/model-specs--moonshot.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/moonshot.json","id":"kimi-k2.5"} -->
```json
{
  "spec": {
    "contextWindow": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "tool_use",
      "agent",
      "long_context",
      "vision"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k2.5` | 262144 / 未声明 | 非计价主数据 | `id`→[kimi-state-v151](../SOURCES.md#kimi-state-v151)、`spec.supportsReasoning`→[kimi-k25-model-v151](../SOURCES.md#kimi-k25-model-v151)、`spec.contextWindow`→[kimi-k25-positions-v159](../SOURCES.md#kimi-k25-positions-v159) | [kimi-k3](../SOURCES.md#kimi-k3)、[kimi-k25-model-v151](../SOURCES.md#kimi-k25-model-v151)、[kimi-k25-config-v151](../SOURCES.md#kimi-k25-config-v151)、[kimi-state-v151](../SOURCES.md#kimi-state-v151)、[kimi-cost-v151](../SOURCES.md#kimi-cost-v151)、[km-k25-weights-v157](../SOURCES.md#km-k25-weights-v157)、[km-models-v157](../SOURCES.md#km-models-v157)、[km-api-lifecycle-v158](../SOURCES.md#km-api-lifecycle-v158)、[kimi-k25-positions-v159](../SOURCES.md#kimi-k25-positions-v159)、[kimi-k25-card-v159](../SOURCES.md#kimi-k25-card-v159) | partial | `70dd8a6485331e863748408bc983d7fd54cbfaca646d15fc8525df94bfac3b04` |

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
  "supplier": "moonshot",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
