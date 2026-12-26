# qwen3-rerank：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-rerank`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

每次请求总量上限 120000，对应本仓的窗口字段。该值按查询长度乘文档数再加各文档长度之和计算。模型目录另列 30000，不能按单篇 120000 使用。查询与单篇文档各限 4000，最多 500 篇。北京每百万输入 token 为 0.5 元。 [ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 157

官方模型上下文 30000。API 单条查询与每篇文档各限 4000 tokens，最多 500 篇，单次总计最多 120000 tokens。按查询长度乘文档数再加各文档长度之和计算。V1 保留接入预算 120000，V2 单模型参数明确为 30000。 [官方文档](../SOURCES.md#ali-qwen3-rerank-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3-rerank"} -->
```json
{
  "contextWindow": 120000,
  "serviceType": [
    "rerank"
  ],
  "capabilities": [
    "rerank",
    "semantic_reranking",
    "multilingual"
  ],
  "inputPrice": 0.5
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-rerank` | 120000 / 未声明 | CNY：0.5 / 未声明 | `modelName`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)、`contextWindow`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)、`serviceType`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)、`inputPrice`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226) | partial | `5f9130fd1dd782bde8f4b16b7d4219bb4d9a9a5247df67b62e64110634a78ee5` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-rerank"} -->
```json
{
  "spec.contextWindow": 30000,
  "spec.serviceType": [
    "rerank"
  ],
  "spec.capabilities": [
    "rerank",
    "semantic_reranking",
    "multilingual"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-rerank` | 30000 / 未声明 | 非计价主数据 | `id`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)、`spec.contextWindow`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226)、`spec.serviceType`→[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-rerank-20261226](../SOURCES.md#ali-qwen3-rerank-20261226) | partial | `aa11c3969ca12c570b56461a1cca66107f2775a2ea4975e0820b54fb85c53445` |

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
