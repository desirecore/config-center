# text-embedding-v3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`text-embedding-v3`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

北京同步文本向量输入每百万 token 为 0.5 元。向量指南列单条上限 8192。总价表另有免费额度用尽后不可调用的提示，未取得停服公告，保留按量入口并单独标记可用性待核。[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) [ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"text-embedding-v3"} -->
```json
{
  "contextWindow": 8192,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search",
    "chinese_optimized"
  ],
  "inputPrice": 0.5
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-v3` | 8192 / 未声明 | CNY：0.5 / 未声明 | `modelName`→[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、`serviceType`→[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、`inputPrice`→[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、`contextWindow`→[ali-embedding-20261226](../SOURCES.md#ali-embedding-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、[ali-embedding-20261226](../SOURCES.md#ali-embedding-20261226) | partial | `e1fd03e3ced17a231bb4a5b34f4d844524ca0bbf7d852fbe05975549160367eb` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"text-embedding-v3"} -->
```json
{
  "spec.contextWindow": 8192,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "semantic_search",
    "chinese_optimized"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-v3` | 8192 / 未声明 | 非计价主数据 | `id`→[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、`spec.serviceType`→[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、`spec.contextWindow`→[ali-embedding-20261226](../SOURCES.md#ali-embedding-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-text-embedding-v3-20261226](../SOURCES.md#ali-text-embedding-v3-20261226)、[ali-embedding-20261226](../SOURCES.md#ali-embedding-20261226) | partial | `792aae9f44eadadf6a15e32cace1396e55a259b01d76f96cc62096e831655300` |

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
