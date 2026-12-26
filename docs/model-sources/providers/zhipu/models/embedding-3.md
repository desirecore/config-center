# embedding-3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`embedding-3`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

**按量接口** 公开窗口 8K，按既有 8192 预算保留。每条最多 3072 token，每批最多 64 条。维度限定 256、512、1024、2048，默认 2048。国内按量每百万输入 0.5 元，Batch 0.25 元。 [zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

**共享规格** 公开窗口 8K，按既有 8192 预算保留。每条最多 3072 token，每批最多 64 条。维度限定 256、512、1024、2048，默认 2048。国内按量每百万输入 0.5 元，Batch 0.25 元。 [zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

## 适用接入面

- [compute/providers/zhipu-embedding.json](../access/providers--zhipu-embedding.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu-embedding.json

[查看配置](../../../../../compute/providers/zhipu-embedding.json) · [接入面说明](../access/providers--zhipu-embedding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu-embedding.json","id":"embedding-3"} -->
```json
{
  "contextWindow": 8192,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search",
    "rag",
    "custom_dimensions"
  ],
  "inputPrice": 0.5,
  "extra.maxInputTokensPerItem": 3072,
  "extra.maxBatchItems": 64
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu-embedding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `embedding-3` | 8192 / 未声明 | CNY：0.5 / 未声明 | `modelName`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、`serviceType`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、`contextWindow`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、`inputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.maxInputTokensPerItem`→[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226)、`extra.maxBatchItems`→[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226) | partial | `29448d4c373e3eeb547369795df9488e4dc50e3fa20a32e646b255116d2df602` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"embedding-3"} -->
```json
{
  "spec.contextWindow": 8192,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "semantic_search",
    "rag",
    "custom_dimensions"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `embedding-3` | 8192 / 未声明 | 非计价主数据 | `id`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、`spec.serviceType`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、`spec.contextWindow`→[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-embedding-review-20261226](../SOURCES.md#zhipu-embedding-review-20261226)、[zhipu-embed-api-review-20261226](../SOURCES.md#zhipu-embed-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226) | partial | `b962bc9c46a4242a20256c8906630ff545e4a8b883a475107091011818b4ef5e` |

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
  "supplier": "zhipu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
