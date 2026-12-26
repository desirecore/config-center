# command-r7b-12-2024：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`command-r7b-12-2024`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Cohere 的 Chat 目录确认128k 窗口与 4k 输出，按十进制保留兼容接入预算。发布旧链接跳转至产品页，当前价格正文未列出本型号的独立费率。原费率仅作历史估算。兼容 API 独立限额、采样默认值待核。 [c-models-v151](../SOURCES.md#c-models-v151) [c-compat-v151](../SOURCES.md#c-compat-v151) [c-r7b-v151](../SOURCES.md#c-r7b-v151) [c-rate-v151](../SOURCES.md#c-rate-v151) [c-pricing-v151](../SOURCES.md#c-pricing-v151) [c-r7b-cost-v151](../SOURCES.md#c-r7b-cost-v151)

**共享规格**　原厂 Chat 型号表明确128k 窗口与 4k 输出，k 按十进制取 1000。未从示例推断默认温度。 [c-models-v151](../SOURCES.md#c-models-v151) [c-r7b-v151](../SOURCES.md#c-r7b-v151)

## 适用接入面

- [compute/providers/cohere.json](../access/providers--cohere.md)
- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/cohere.json

[查看配置](../../../../../compute/providers/cohere.json) · [接入面说明](../access/providers--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/cohere.json","id":"command-r7b-12-2024"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 4000,
  "serviceType": [
    "fast"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "rag",
    "fast"
  ],
  "inputPrice": 0.0375,
  "outputPrice": 0.15,
  "extra.pricingNotes": "Cohere Command R7B 发布时的美元费率，按每百万输入和输出 token 分别估算。当前账户结算价待核。",
  "description": "Cohere 小型高速对话模型，适合高吞吐、低延迟场景"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `command-r7b-12-2024` | 128000 / 4000 | USD：0.0375 / 0.15 | `modelName`→[c-models-v151](../SOURCES.md#c-models-v151)、`contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151)、`inputPrice`→[cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158)、`outputPrice`→[cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-compat-v151](../SOURCES.md#c-compat-v151)、[c-r7b-v151](../SOURCES.md#c-r7b-v151)、[c-rate-v151](../SOURCES.md#c-rate-v151)、[c-pricing-v151](../SOURCES.md#c-pricing-v151)、[c-r7b-cost-v151](../SOURCES.md#c-r7b-cost-v151)、[c-model-index-v157](../SOURCES.md#c-model-index-v157)、[cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158)、[cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158)、[cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158) | partial | `2e4d77e789724547df73636c45ca59cf1f0face11b6cdfae8cefa04edfd83343` |

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"command-r7b-12-2024"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.maxOutputTokens": 4000,
  "spec.serviceType": [
    "fast"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "tool_use",
    "rag",
    "fast"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `command-r7b-12-2024` | 128000 / 4000 | 非计价主数据 | `id`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-r7b-v151](../SOURCES.md#c-r7b-v151)、[c-model-index-v157](../SOURCES.md#c-model-index-v157)、[cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158)、[cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158)、[cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158) | partial | `cc7fcad09ca225aa401c660c51e68e99a8dc9d707b94c6856cc1f4f19417dce3` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/providers/cohere.json`。精确型号卡列 Chat Completions 以及美元百万输入输出 token 价格。采样默认只明示于原生 Chat V2；当前共享与兼容投影省略固定采样。 [cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158) · [cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158) · [cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158)
- `compute/model-specs/cohere.json`。精确型号卡列 Chat Completions 以及美元百万输入输出 token 价格。采样默认只明示于原生 Chat V2；当前共享与兼容投影省略固定采样。 [cohere-co-r7-live-v158](../SOURCES.md#cohere-co-r7-live-v158) · [cohere-co-compat-v158](../SOURCES.md#cohere-co-compat-v158) · [cohere-co-chat-v158](../SOURCES.md#cohere-co-chat-v158)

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
