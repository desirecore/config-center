# rerank-v4.0-fast：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`rerank-v4.0-fast`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂 Rerank v4 型号表给出 32k 输入上下文，保守按十进制取 32000。未将 v5 的明文整数套用于本型号。仅保留原生重排规格，不加入 Chat 兼容接口。 [c-models-v151](../SOURCES.md#c-models-v151) [c-rerank-v151](../SOURCES.md#c-rerank-v151)

## 适用接入面

- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"rerank-v4.0-fast"} -->
```json
{
  "spec.serviceType": [
    "rerank"
  ],
  "spec.capabilities": [
    "rerank",
    "multilingual"
  ],
  "spec.contextWindow": 32000,
  "spec.description": "Rerank 4 Fast",
  "match": {
    "exact": [
      "rerank-v4.0-fast"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `rerank-v4.0-fast` | 32000 / 未声明 | 非计价主数据 | `id`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.serviceType`→[c-models-v151](../SOURCES.md#c-models-v151) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-rerank-v151](../SOURCES.md#c-rerank-v151) | partial | `e7f8e6a693c7f79e8db44cbb26a254ca8312335989fdae988e747790a9ee965c` |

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
  "supplier": "cohere",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
