# moonshot-v1-128k：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`moonshot-v1-128k`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/moonshot.json](../access/providers--moonshot.md)
- [compute/model-specs/moonshot.json](../access/model-specs--moonshot.md)

## 2026-12-26 批次 151 复核

**接入**　官方 2026 年 8 月更新明确该 API 型号已下线并会返回 404。移出原厂预设并登记旧 ID，其他套餐或平台单独判断。 [kimi-state-v151](../SOURCES.md#kimi-state-v151) [kimi-events-v151](../SOURCES.md#kimi-events-v151)

**共享规格**　2026 年 8 月下线，仅保留该精确名称的历史窗口和输出预算。已下线表没有单列历史输出值，不能把 4096 当作已核实上限。 [kimi-state-v151](../SOURCES.md#kimi-state-v151) [kimi-events-v151](../SOURCES.md#kimi-events-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/moonshot.json

[查看配置](../../../../../compute/providers/moonshot.json) · [接入面说明](../access/providers--moonshot.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/moonshot.json","id":"moonshot-v1-128k"} -->
```json
{
  "contextWindow": 131072,
  "maxOutputTokens": 4096,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "long_context"
  ],
  "defaultTemperature": 0,
  "defaultTopP": 1,
  "inputPrice": 10,
  "outputPrice": 30
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `moonshot-v1-128k` | 131072 / 4096 | CNY：10 / 30 | 待核实 | [kimi-k3](../SOURCES.md#kimi-k3) | pending | `c0e278bff19a7f4f20543961591bb723e6464f9aed9115d4b0fdae7ededdc27a` |

### compute/model-specs/moonshot.json

[查看配置](../../../../../compute/model-specs/moonshot.json) · [接入面说明](../access/model-specs--moonshot.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/moonshot.json","id":"moonshot-v1-128k"} -->
```json
{
  "spec": {
    "contextWindow": 131072,
    "maxOutputTokens": 4096,
    "capabilities": [
      "chat",
      "code",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 0
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `moonshot-v1-128k` | 131072 / 4096 | 非计价主数据 | `id`→[kimi-state-v151](../SOURCES.md#kimi-state-v151) | [kimi-k3](../SOURCES.md#kimi-k3)、[kimi-state-v151](../SOURCES.md#kimi-state-v151)、[kimi-events-v151](../SOURCES.md#kimi-events-v151) | historical | `a03b5a8dcd17601885b5e9cc176fbbb20a5bfbcbb17be0e11f9033bc7764a703` |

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
