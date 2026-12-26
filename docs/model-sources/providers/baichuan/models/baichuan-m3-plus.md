# Baichuan-M3-Plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`Baichuan-M3-Plus`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/baichuan.json](../access/providers--baichuan.md)
- [compute/model-specs/baichuan.json](../access/model-specs--baichuan.md)

## 2026-12-26 批次 151 复核

**接入**　国内按量输入与输出每百万 token 为 5/9 元。自动触发的医疗搜索另按每次 0.03 元计费。未将 32k 窗口解释为单次最大输出。 [bc-prices-v151](../SOURCES.md#bc-prices-v151) [bc-med-v151](../SOURCES.md#bc-med-v151)

**共享规格**　官方按 32k 登记总窗口，保守取十进制 32000。独立最大输出未公布，移除原先与上下文相等的输出值。 [bc-prices-v151](../SOURCES.md#bc-prices-v151) [bc-med-v151](../SOURCES.md#bc-med-v151)

## 2026-12-26 批次 158 复核

**实际接入** 四条按量价目与 Plus 每次医疗搜索附加费复核一致。采样默认值未获得型号级证据，撤去预设，采用服务端或调用方的设置。 [bc-price-v158](../SOURCES.md#bc-price-v158)、[bc-sampling-v158](../SOURCES.md#bc-sampling-v158)

**共享规格** 四条按量价目与 Plus 每次医疗搜索附加费复核一致。采样默认值未获得型号级证据，撤去预设，采用服务端或调用方的设置。 [bc-price-v158](../SOURCES.md#bc-price-v158)、[bc-sampling-v158](../SOURCES.md#bc-sampling-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/baichuan.json

[查看配置](../../../../../compute/providers/baichuan.json) · [接入面说明](../access/providers--baichuan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/baichuan.json","id":"Baichuan-M3-Plus"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Baichuan-M3-Plus，32K 上下文，调用自动触发医疗搜索并单独计费",
  "contextWindow": 32000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "vision",
    "long_context",
    "medical"
  ],
  "inputPrice": 5,
  "outputPrice": 9,
  "extra": {
    "pricingNotes": "按全流程节点消耗的 token 总数计费。自动触发的医疗搜索另收 0.03 元/次。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/baichuan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `Baichuan-M3-Plus` | 32000 / 未声明 | CNY：5 / 9 | `modelName`→[bc-prices-v151](../SOURCES.md#bc-prices-v151)、`contextWindow`→[bc-prices-v151](../SOURCES.md#bc-prices-v151)、`inputPrice`→[bc-prices-v151](../SOURCES.md#bc-prices-v151)、`outputPrice`→[bc-prices-v151](../SOURCES.md#bc-prices-v151) | [baichuan](../SOURCES.md#baichuan)、[bc-prices-v151](../SOURCES.md#bc-prices-v151)、[bc-med-v151](../SOURCES.md#bc-med-v151)、[bc-price-v158](../SOURCES.md#bc-price-v158)、[bc-sampling-v158](../SOURCES.md#bc-sampling-v158) | partial | `d1cf860b3c2e202f9b2ba8d4acdf3fbee843b2603291324ff9efb2dcd4318959` |

### compute/model-specs/baichuan.json

[查看配置](../../../../../compute/model-specs/baichuan.json) · [接入面说明](../access/model-specs--baichuan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/baichuan.json","id":"Baichuan-M3-Plus"} -->
```json
{
  "spec": {
    "contextWindow": 32000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "multilingual",
      "vision",
      "long_context",
      "medical"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "Baichuan-M3-Plus，32K 上下文"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/baichuan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `Baichuan-M3-Plus` | 32000 / 未声明 | 非计价主数据 | `id`→[bc-prices-v151](../SOURCES.md#bc-prices-v151)、`spec.contextWindow`→[bc-prices-v151](../SOURCES.md#bc-prices-v151) | [baichuan](../SOURCES.md#baichuan)、[bc-prices-v151](../SOURCES.md#bc-prices-v151)、[bc-med-v151](../SOURCES.md#bc-med-v151)、[bc-price-v158](../SOURCES.md#bc-price-v158)、[bc-sampling-v158](../SOURCES.md#bc-sampling-v158) | partial | `3ab1e8ae7a18fd06c060604ce782cf8f83180124a6bfd370d02e59b099d56fc4` |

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
  "supplier": "baichuan",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
