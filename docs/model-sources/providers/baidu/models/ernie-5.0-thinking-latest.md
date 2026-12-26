# ernie-5.0-thinking-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`ernie-5.0-thinking-latest`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

**按量接口** 国内按量 API 已于 2026-10-29 退役。移出该入口预设并加入 tombstones，历史报价保留在原记录中。 [bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)、[bd-catalog-review-20261226](../SOURCES.md#bd-catalog-review-20261226)

**共享规格** 千帆按量接口于 2026-10-29 退役。保留历史解析，不把旧规格作为可用性证明。 [bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226)

## 适用接入面

- 历史按量接入 [compute/providers/baidu.json](../access/providers--baidu.md)
- [compute/model-specs/baidu.json](../access/model-specs--baidu.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/baidu.json

[查看配置](../../../../../compute/providers/baidu.json) · [接入面说明](../access/providers--baidu.md)

退役前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/baidu.json","id":"ernie-5.0-thinking-latest"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 65536,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "multimodal",
    "tool_use"
  ],
  "inputPrice": 6,
  "outputPrice": 24,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 32768,
      "inputPrice": 6,
      "outputPrice": 24
    },
    {
      "maxInputTokens": 131072,
      "inputPrice": 10,
      "outputPrice": 40
    }
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.0-thinking-latest` | 128000 / 65536 | CNY：6 / 24 | 待核实 | [baidu-models](../SOURCES.md#baidu-models) | pending | `772caf56fd25db3e28e2a97591abec471a04094d38ff1657162ac87d6d9cca80` |

### compute/model-specs/baidu.json

[查看配置](../../../../../compute/model-specs/baidu.json) · [接入面说明](../access/model-specs--baidu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/baidu.json","id":"ernie-5.0-thinking-latest"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.maxOutputTokens": 65536,
  "spec.serviceType": [
    "chat",
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "vision",
    "multimodal",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baidu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ernie-5.0-thinking-latest` | 128000 / 65536 | 非计价主数据 | `id`→[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226) | [baidu-models](../SOURCES.md#baidu-models)、[bd-retire-review-20261226](../SOURCES.md#bd-retire-review-20261226) | historical | `29f52379943ffdfe3e109a049a4849d8e9c000bc2719162a2b5ac1373868dce7` |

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
