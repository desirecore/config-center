# text-embedding-v4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`text-embedding-v4`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

北京同步文本向量输入每百万 token 为 0.5 元。同步 API 参考列 8192，另一个向量指南列 33000，保留较小的 8192，未把该值作为所有接口共同上限。[ali-embedding-20261226](../SOURCES.md#ali-embedding-20261226) [ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"text-embedding-v4"} -->
```json
{
  "contextWindow": 8192,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search",
    "rag"
  ],
  "inputPrice": 0.5
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-v4` | 8192 / 未声明 | CNY：0.5 / 未声明 | `modelName`→[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、`serviceType`→[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、`inputPrice`→[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、`contextWindow`→[ali-text-embedding-synchronous-api-20261226](../SOURCES.md#ali-text-embedding-synchronous-api-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、[ali-text-embedding-synchronous-api-20261226](../SOURCES.md#ali-text-embedding-synchronous-api-20261226) | partial | `15bb4d126a1c6613ad86429e758f4d49bfd1b8fbe2944dfc173e01a2d6a293ae` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"text-embedding-v4"} -->
```json
{
  "spec.contextWindow": 8192,
  "spec.serviceType": [
    "embedding"
  ],
  "spec.capabilities": [
    "text_embedding",
    "semantic_search",
    "rag"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `text-embedding-v4` | 8192 / 未声明 | 非计价主数据 | `id`→[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、`spec.serviceType`→[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、`spec.contextWindow`→[ali-text-embedding-synchronous-api-20261226](../SOURCES.md#ali-text-embedding-synchronous-api-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-text-embedding-v4-20261226](../SOURCES.md#ali-text-embedding-v4-20261226)、[ali-text-embedding-synchronous-api-20261226](../SOURCES.md#ali-text-embedding-synchronous-api-20261226) | partial | `a0c809ecbe9d46f8a7df2572699f06f1d9d36006f2b9f1db1b1a8416f7d07f5e` |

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
