# mistral-small-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistral-small-latest`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　型号页明确 mistral-small-latest 指向 Small 4、支持图文输入和推理。256K 窗口沿用二进制换算 262144，未单列可确认的默认温度。 [m-small-v151](../SOURCES.md#m-small-v151)

## 适用接入面

- [compute/providers/mistral.json](../access/providers--mistral.md)
- [compute/model-specs/mistral.json](../access/model-specs--mistral.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/mistral.json

[查看配置](../../../../../compute/providers/mistral.json) · [接入面说明](../access/providers--mistral.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/mistral.json","id":"mistral-small-latest"} -->
```json
{
  "contextWindow": 262144,
  "serviceType": [
    "fast"
  ],
  "capabilities": [
    "chat",
    "code",
    "vision",
    "reasoning",
    "fast",
    "tool_use",
    "agent",
    "long_context"
  ],
  "inputPrice": 0.15,
  "outputPrice": 0.6
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-small-latest` | 262144 / 未声明 | USD：0.15 / 0.6 | `inputPrice`→[mistral-small](../SOURCES.md#mistral-small)、`outputPrice`→[mistral-small](../SOURCES.md#mistral-small)、`modelName`→[m-small4-v157](../SOURCES.md#m-small4-v157) | [mistral-small](../SOURCES.md#mistral-small)、[m-small4-v157](../SOURCES.md#m-small4-v157)、[m-chat-api-v157](../SOURCES.md#m-chat-api-v157) | partial | `0b7b17df104053ab1f40c1571124046d154a6b3a0222f123d57c5e7f1944c1f7` |

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-small-latest"} -->
```json
{
  "spec.contextWindow": 262144,
  "spec.serviceType": [
    "fast"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "vision",
    "reasoning",
    "fast",
    "tool_use"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-small-latest` | 262144 / 未声明 | 非计价主数据 | `id`→[m-small-v151](../SOURCES.md#m-small-v151)、`spec.contextWindow`→[m-small-v151](../SOURCES.md#m-small-v151) | [mistral-models](../SOURCES.md#mistral-models)、[m-small-v151](../SOURCES.md#m-small-v151)、[m-small4-v157](../SOURCES.md#m-small4-v157)、[m-chat-api-v157](../SOURCES.md#m-chat-api-v157) | partial | `c19b4c8cff4861dba66d4a257b80d62528413a1bb4ca288983bdb8cc98de8869` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/mistral.json`。原厂别名仍指 Small 4 v26.03，官方标准每百万 token 为 0.15 / 0.60 美元。采样默认随模型查询，清除固定本地值。 [m-small4-v157](../SOURCES.md#m-small4-v157) · [m-chat-api-v157](../SOURCES.md#m-chat-api-v157) · [mistral-small](../SOURCES.md#mistral-small)
- `compute/model-specs/mistral.json`。原厂别名仍指 Small 4 v26.03，官方标准每百万 token 为 0.15 / 0.60 美元。采样默认随模型查询，清除固定本地值。 [m-small4-v157](../SOURCES.md#m-small4-v157) · [m-chat-api-v157](../SOURCES.md#m-chat-api-v157) · [m-small-v151](../SOURCES.md#m-small-v151)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
