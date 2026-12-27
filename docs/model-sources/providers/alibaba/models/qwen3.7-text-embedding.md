# qwen3.7-text-embedding：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.7-text-embedding`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-28 原厂按量价格复核

北京同步输入和 Batch File 的单价分别核对，仅对输入计费。 [ali-embedding-fees-20261228](../SOURCES.md#ali-embedding-fees-20261228)

## 2026-12-26 复核

北京同步文本向量输入每百万 token 为 0.5 元。型号页列最大输入 131072，同步接口按每条文本最多 128000、每次 20 条处理。[ali-text-embedding-synchronous-api-20261226](../SOURCES.md#ali-text-embedding-synchronous-api-20261226) [ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 157

华北 2（北京）模型页给出 131072 的总窗口和最大输入。普通请求每百万输入 tokens 0.5 元，Batch 价格独立。 [官方文档](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 北京同步向量接口单条文本限 128000、每批 20 条，保留型号页原生窗口。输入每百万 0.5 元，去掉未单列的输出零价。 [ali-embedding-api-v158](../SOURCES.md#ali-embedding-api-v158)、[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3.7-text-embedding"} -->
```json
{
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "multilingual"
  ],
  "inputPrice": 0.5,
  "contextWindow": 128000,
  "extra.pricingNotes": "北京按输入文本计费，每百万 Token 同步调用 0.5 元，Batch File 0.25 元。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-text-embedding` | 128000 / 未声明 | CNY：0.5 / 未声明 | `inputPrice`→[ali-embedding-api-v158](../SOURCES.md#ali-embedding-api-v158)、`modelName`→[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)、`serviceType`→[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)、`contextWindow`→[ali-embedding-api-v158](../SOURCES.md#ali-embedding-api-v158)、`extra.pricingNotes`→[ali-embedding-fees-20261228](../SOURCES.md#ali-embedding-fees-20261228) | [qwen-models](../SOURCES.md#qwen-models)、[qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)、[ali-embedding-api-v158](../SOURCES.md#ali-embedding-api-v158)、[ali-embedding-fees-20261228](../SOURCES.md#ali-embedding-fees-20261228) | partial | `328ddf95190d00a444200d63acd3f65364be2022f66bb0e27658e080645ee7ea` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.7-text-embedding"} -->
```json
{
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "multilingual"
  ],
  "spec.contextWindow": 131072
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.7-text-embedding` | 131072 / 未声明 | 非计价主数据 | `id`→[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)、`spec.serviceType`→[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226)、`spec.contextWindow`→[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen3-7-text-embedding-20261226](../SOURCES.md#ali-qwen3-7-text-embedding-20261226) | partial | `2f4560ea21765c514f7fb5d3d2190bd0d7194ea1ac1a657b4829d38a0b43269b` |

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
