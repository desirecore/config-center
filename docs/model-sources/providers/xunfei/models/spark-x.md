# spark-x：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`spark-x`。
- 核验日期：2026-10-03；本轮复核仅限下表已核字段，其余仍待核实。

## 适用接入面

- [compute/providers/xunfei-x2.json](../access/providers--xunfei-x2.md)
- [compute/model-specs/xunfei.json](../access/model-specs--xunfei.md)

## 2026-12-26 批次 158 复核

**实际接入** /x2 输入 64K、输出 131072。V1 兼容输入预算保留。总窗口未公布。 [xf-x2-limits-v158](../SOURCES.md#xf-x2-limits-v158)

**共享规格** 同一请求名在 /x2 与 /v2 对应不同型号。保留推理能力，移除共享窗口和输出，由接入提供限制。 [xf-x2-limits-v158](../SOURCES.md#xf-x2-limits-v158)

## 2026-12-26 批次 159 复核

**实际接入** 官方仅公布输入、输出各自的上限。V1 字段保留客户端输入预算；V2 使用独立最大输入。总上下文窗口未获证据。 [xf-x2-v159](../SOURCES.md#xf-x2-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/xunfei-x2.json

[查看配置](../../../../../compute/providers/xunfei-x2.json) · [接入面说明](../access/providers--xunfei-x2.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/xunfei-x2.json","id":"spark-x"} -->
```json
{
  "contextWindow": 65536,
  "maxOutputTokens": 131072,
  "serviceType": [
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "math",
    "code",
    "tool_use"
  ],
  "defaultTemperature": 1.2,
  "defaultTopP": 0.95,
  "modelName": "spark-x"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/xunfei-x2.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `spark-x` | 65536 / 131072 | CNY：未声明 / 未声明 | `modelName`→[xunfei](../SOURCES.md#xunfei)、`maxOutputTokens`→[xunfei](../SOURCES.md#xunfei)、`defaultTemperature`→[xunfei](../SOURCES.md#xunfei)、`defaultTopP`→[xunfei](../SOURCES.md#xunfei) | [xunfei](../SOURCES.md#xunfei)、[xf-x2-limits-v158](../SOURCES.md#xf-x2-limits-v158)、[xf-x2-v159](../SOURCES.md#xf-x2-v159) | partial | `3915d411151bb2d2a39e4c79ae8ced199358eda45ad3df7de9237ff713012c84` |

### compute/model-specs/xunfei.json

[查看配置](../../../../../compute/model-specs/xunfei.json) · [接入面说明](../access/model-specs--xunfei.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xunfei.json","id":"spark-x"} -->
```json
{
  "spec.serviceType": [
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "math",
    "code",
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": 1.2,
  "id": "spark-x"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xunfei.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `spark-x` | 未声明 / 未声明 | 非计价主数据 | `id`→[xunfei](../SOURCES.md#xunfei)、`spec.defaultTemperature`→[xunfei](../SOURCES.md#xunfei)、`spec.supportsReasoning`→[xf-x2-limits-v158](../SOURCES.md#xf-x2-limits-v158) | [xunfei](../SOURCES.md#xunfei)、[xf-x2-limits-v158](../SOURCES.md#xf-x2-limits-v158) | partial | `c51bee4d8e72a919976e0f1b13c83459758faf4b29f523a1a6b6a5582ebddf49` |

## 输入与总窗口边界

官方说明的是输入 65536、输出 131072 两个独立限制，没有声明总上下文窗口。当前 contextWindow=65536 沿用为客户端保守输入预算，不将它登记为已核总窗口；需客户端独立最大输入字段后再正确表达此合同。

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
  "supplier": "xunfei",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
