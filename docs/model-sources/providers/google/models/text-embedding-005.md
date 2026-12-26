# text-embedding-005：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`text-embedding-005`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Google Cloud 的区域 predict 接口与此处 Gemini Developer API 的 embedContent 不同。未能确认该型号有可用的直连协议和计价，移出该预设并记录 tombstone，不影响其他平台。 [g-embedding-v151](../SOURCES.md#g-embedding-v151) [g-vertex-v151](../SOURCES.md#g-vertex-v151) [g-vertexlife-v151](../SOURCES.md#g-vertexlife-v151)

**共享规格**　Google Cloud 的模型表确认每条文本最多 2048 token、最高 768 维。记录独立输入上限，保留共享规格。云端列明的 2027-04-01 退役日仅约束该平台。 [g-vertex-v151](../SOURCES.md#g-vertex-v151) [g-vertexlife-v151](../SOURCES.md#g-vertexlife-v151)

## 适用接入面

- [原厂历史接入](../access/providers--google.md)
- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/google.json（历史预设）

[查看配置](../../../../../compute/providers/google.json) · [接入面说明](../access/providers--google.md)

移除前的历史配置（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-details: {"config":"compute/providers/google.json","id":"text-embedding-005"} -->
```json
{
  "contextWindow": 2048,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search"
  ],
  "inputPrice": 0.1
}
```
<!-- historical-details:end -->

<!-- historical-config: compute/providers/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-005` | 2048 / 未声明 | USD：0.1 / 未声明 | 待核实 | [google-models](../SOURCES.md#google-models) | pending | `202a654167663b887a6d44de2273df2fb07e0aac9b9d3d46b6ed205b7626a8de` |

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"text-embedding-005"} -->
```json
{
  "spec.contextWindow": 2048,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "semantic_search"
  ],
  "spec.description": "Google Cloud 文本嵌入模型，最大输入 2048 token，最多 768 维，需使用对应的云端预测接口",
  "match": {
    "exact": [
      "text-embedding-005"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-005` | 2048 / 未声明 | 非计价主数据 | `id`→[g-vertex-v151](../SOURCES.md#g-vertex-v151)、`spec.contextWindow`→[g-vertex-v151](../SOURCES.md#g-vertex-v151)、`spec.serviceType`→[g-vertex-v151](../SOURCES.md#g-vertex-v151) | [google-models](../SOURCES.md#google-models)、[g-vertex-v151](../SOURCES.md#g-vertex-v151)、[g-vertexlife-v151](../SOURCES.md#g-vertexlife-v151) | partial | `45a4f0f3e7795579ece3b42e52fb2586304c3397b3a48f335be5ec9f0d800988` |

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
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
