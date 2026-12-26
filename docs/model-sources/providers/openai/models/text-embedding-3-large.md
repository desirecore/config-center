# text-embedding-3-large：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`text-embedding-3-large`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　官方嵌入指南和端点参考明确每条文本最多 8192 token。该值是单条输入预算，多条输入的请求总量另有限制。 [o-embeddings-v151](../SOURCES.md#o-embeddings-v151) [o-embedding-limit-v151](../SOURCES.md#o-embedding-limit-v151)

## 2026-12-26 批次 150 核查

原厂嵌入请求每百万输入 token 0.13 美元。该型号页未单列窗口，保留既有窗口及其原核验范围。[openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)

## 适用接入面

- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"text-embedding-3-large"} -->
```json
{
  "contextWindow": 8192,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search"
  ],
  "inputPrice": 0.13,
  "description": "高精度文本向量化模型，3072 维"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-3-large` | 8192 / 未声明 | USD：0.13 / 未声明 | `modelName`→[openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)、`inputPrice`→[openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)、`contextWindow`→[o-embed-limit-v157](../SOURCES.md#o-embed-limit-v157) | [openai-models](../SOURCES.md#openai-models)、[openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)、[o-embed-limit-v157](../SOURCES.md#o-embed-limit-v157) | partial | `ceee564cdb298fae911c16c64a3845e33437b4b7a20fc9940bc016cc077de6d6` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"text-embedding-3-large"} -->
```json
{
  "spec.contextWindow": 8192,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "semantic_search"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-3-large` | 8192 / 未声明 | 非计价主数据 | `id`→[o-embeddings-v151](../SOURCES.md#o-embeddings-v151)、`spec.contextWindow`→[o-embeddings-v151](../SOURCES.md#o-embeddings-v151)、`spec.serviceType`→[o-embeddings-v151](../SOURCES.md#o-embeddings-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)、[o-embeddings-v151](../SOURCES.md#o-embeddings-v151)、[o-embedding-limit-v151](../SOURCES.md#o-embedding-limit-v151) | partial | `90a3d0970c65cd5ac4c2739015bd46c59c5055b7914a75959fe83d227573690e` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/openai.json`。每条 Embedding 输入上限 8192，整个请求累计上限 300000。 [o-embed-limit-v157](../SOURCES.md#o-embed-limit-v157) · [openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)
- `compute/model-specs/openai.json`。官方型号页可复核身份或生命周期条目。该页面未用来补写剩余数值条件。 [openai-text-embedding-3-large-v150](../SOURCES.md#openai-text-embedding-3-large-v150)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
