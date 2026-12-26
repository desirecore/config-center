# embed-v5.0-fast：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`embed-v5.0-fast`。
- 核验日期：2026-10-03；本轮增量复核仅覆盖明确列出的字段，其余接入面和参数保持各自状态。

## 适用接入面

- [compute/providers/cohere.json](../access/providers--cohere.md)
- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/cohere.json

[查看配置](../../../../../compute/providers/cohere.json) · [接入面说明](../access/providers--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/cohere.json","id":"embed-v5.0-fast"} -->
```json
{
  "contextWindow": 128000,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "multilingual"
  ],
  "extra.defaultDimension": 2048,
  "extra.pricingNotes": "Token 单价未由当前官方价格页公开确认；Model Vault 按实例计价。 Compatibility API 不接受 dimensions 参数；返回默认维度，多维度选择需原生 Embed API。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `embed-v5.0-fast` | 128000 / 未声明 | USD：未声明 / 未声明 | `extra.defaultDimension`→[cohere-embed](../SOURCES.md#cohere-embed)、`modelName`→[cohere-models](../SOURCES.md#cohere-models)、`extra.defaultDimension`→[cohere-models](../SOURCES.md#cohere-models)、`contextWindow`→[c-embedding-v157](../SOURCES.md#c-embedding-v157) | [cohere-embed](../SOURCES.md#cohere-embed)、[cohere-models](../SOURCES.md#cohere-models)、[c-embedding-v157](../SOURCES.md#c-embedding-v157) | partial | `0028df6b24ded4e2557122d597dd9e79699bb8590aaa53c950d5cb61a32a2c15` |

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"embed-v5.0-fast"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "vision",
    "multilingual"
  ],
  "spec.releasedAt": "2026-09-30",
  "spec.extra.dimensions": [
    256,
    512,
    768,
    1024,
    1536,
    2048
  ],
  "spec.extra.defaultDimension": 2048
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `embed-v5.0-fast` | 128000 / 未声明 | 非计价主数据 | `id`→[cohere-models](../SOURCES.md#cohere-models)、`spec.extra.defaultDimension`→[cohere-embed](../SOURCES.md#cohere-embed)、`spec.extra.dimensions`→[cohere-embed](../SOURCES.md#cohere-embed)、`spec.extra.dimensions`→[cohere-models](../SOURCES.md#cohere-models)、`spec.extra.defaultDimension`→[cohere-models](../SOURCES.md#cohere-models)、`spec.contextWindow`→[c-embedding-v157](../SOURCES.md#c-embedding-v157) | [cohere-embed](../SOURCES.md#cohere-embed)、[cohere-models](../SOURCES.md#cohere-models)、[c-embedding-v157](../SOURCES.md#c-embedding-v157) | partial | `df36c5648277525a4ea74d15747684b65a8df39795ab121f8f1814fa45c16864` |

## 本轮补充核验

官方型号表逐一给出原生向量维度与默认值；兼容接口不支持 dimensions 请求参数，Provider 不因此新增可选维度。128k 为简写，未提高精确窗口证明。

## 本轮补充核验

官方原生默认向量维度已核；兼容 API 不接受 dimensions 参数，本文不把原生多模态与可变维度等同于兼容端点。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/cohere.json`。Cohere 官方 Embed 表给出型号与 128k 输入，原生端点的维度参数和兼容层是否可透传分别核查。 [c-embedding-v157](../SOURCES.md#c-embedding-v157) · [cohere-embed](../SOURCES.md#cohere-embed)
- `compute/model-specs/cohere.json`。Cohere 官方 Embed 表给出型号与 128k 输入，原生端点的维度参数和兼容层是否可透传分别核查。 [c-embedding-v157](../SOURCES.md#c-embedding-v157) · [cohere-embed](../SOURCES.md#cohere-embed)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "cohere",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
