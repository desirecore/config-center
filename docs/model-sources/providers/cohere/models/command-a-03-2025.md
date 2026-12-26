# command-a-03-2025：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`command-a-03-2025`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Cohere 的 Chat 目录确认256k 窗口与 8k 输出，按十进制保留兼容接入预算。每百万 token 输入 2.50、输出 10 美元见发布公告，最新账户价格未另证。兼容 API 独立限额、采样默认值待核。 [c-models-v151](../SOURCES.md#c-models-v151) [c-compat-v151](../SOURCES.md#c-compat-v151) [c-command-v151](../SOURCES.md#c-command-v151) [c-rate-v151](../SOURCES.md#c-rate-v151) [c-a-cost-v151](../SOURCES.md#c-a-cost-v151)

**共享规格**　原厂 Chat 型号表明确256k 窗口与 8k 输出，k 按十进制取 1000。未从示例推断默认温度。 [c-models-v151](../SOURCES.md#c-models-v151) [c-command-v151](../SOURCES.md#c-command-v151)

## 适用接入面

- [compute/providers/cohere.json](../access/providers--cohere.md)
- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/cohere.json

[查看配置](../../../../../compute/providers/cohere.json) · [接入面说明](../access/providers--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/cohere.json","id":"command-a-03-2025"} -->
```json
{
  "contextWindow": 256000,
  "maxOutputTokens": 8000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "tool_use",
    "rag",
    "long_context"
  ],
  "inputPrice": 2.5,
  "outputPrice": 10,
  "extra.pricingNotes": "Cohere Command A 发布时的美元费率，按每百万输入和输出 token 分别估算。当前账户结算价待核。",
  "description": "Cohere Command A 文本模型，256K 上下文，支持 RAG 和工具调用"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `command-a-03-2025` | 256000 / 8000 | USD：2.5 / 10 | `modelName`→[c-models-v151](../SOURCES.md#c-models-v151)、`contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151)、`inputPrice`→[cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158)、`outputPrice`→[cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-compat-v151](../SOURCES.md#c-compat-v151)、[c-command-v151](../SOURCES.md#c-command-v151)、[c-rate-v151](../SOURCES.md#c-rate-v151)、[c-a-cost-v151](../SOURCES.md#c-a-cost-v151)、[c-model-index-v157](../SOURCES.md#c-model-index-v157)、[cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158)、[cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158)、[cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158) | partial | `71f53eb3448945ecade04dfbddbcdd08fffd5c19ab0be946994ce89090f90b6e` |

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"command-a-03-2025"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.maxOutputTokens": 8000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "tool_use",
    "rag",
    "long_context"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `command-a-03-2025` | 256000 / 8000 | 非计价主数据 | `id`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-command-v151](../SOURCES.md#c-command-v151)、[c-model-index-v157](../SOURCES.md#c-model-index-v157)、[cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158)、[cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158)、[cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158) | partial | `14ca572f1b3cd431ff7d0f6a1b05a2f512c7753d07d02b0bd6557388e1fa8c57` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/providers/cohere.json`。精确型号卡列 Chat Completions 以及美元百万输入输出 token 价格。采样默认只明示于原生 Chat V2；当前共享与兼容投影省略固定采样。 [cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158) · [cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158) · [cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158)
- `compute/model-specs/cohere.json`。精确型号卡列 Chat Completions 以及美元百万输入输出 token 价格。采样默认只明示于原生 Chat V2；当前共享与兼容投影省略固定采样。 [cohere-co-a-live-v158](../SOURCES.md#cohere-co-a-live-v158) · [cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158) · [cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158)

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
