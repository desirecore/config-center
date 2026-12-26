# grok-4.20-0309-reasoning：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`grok-4.20-0309-reasoning`。
- 原记录日期 2026-10-03。

2026-12-26 复核 [原厂型号页](../SOURCES.md#xai-grok420-20261226)。按每百万 token 的美元价，提示词达到 200000 token 时整次请求的输入、缓存读与输出费用均翻倍。阶梯上界包含端点，末档上界以窗口为界，独立最大输入待核。Batch 另有 20% 折扣。官网明确窗口 1000000。原共享规格 2000000 已更正，直连取相同窗口。原 16384 输出预算、采样设置待核。

## 适用接入面

- [compute/providers/xai.json](../access/providers--xai.md)
- [compute/model-specs/xai.json](../access/model-specs--xai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/xai.json

[查看配置](../../../../../compute/providers/xai.json) · [接入面说明](../access/providers--xai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/xai.json","id":"grok-4.20-0309-reasoning"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 16384,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "structured_output",
    "long_context"
  ],
  "inputPrice": 1.25,
  "outputPrice": 2.5,
  "extra.cachedInputPrice": 0.2,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 199999,
      "inputPrice": 1.25,
      "outputPrice": 2.5,
      "cacheReadPrice": 0.2
    },
    {
      "maxInputTokens": 1000000,
      "inputPrice": 2.5,
      "outputPrice": 5,
      "cacheReadPrice": 0.4
    }
  ],
  "extra.pricingNotes": "每百万 token 以美元计价。提示词达到 200000 token 时，整次请求的输入、缓存读和输出均按基础费率的两倍计费。Batch 另享 20% 折扣。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/xai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-4.20-0309-reasoning` | 1000000 / 16384 | USD：1.25 / 2.5 | `modelName`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`contextWindow`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`inputPrice`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`outputPrice`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`extra.cachedInputPrice`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`extra.pricingTiers`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`extra.pricingNotes`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226) | [xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、[xai-x-grok420-v158](../SOURCES.md#xai-x-grok420-v158)、[xai-x-reason-v158](../SOURCES.md#xai-x-reason-v158)、[x420-v159](../SOURCES.md#x420-v159) | partial | `c037ab7ebc120abaeba168812be800a091ab81ed43764764cc6c32d02336ae41` |

### compute/model-specs/xai.json

[查看配置](../../../../../compute/model-specs/xai.json) · [接入面说明](../access/model-specs--xai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xai.json","id":"grok-4.20-0309-reasoning"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.serviceType": [
    "chat",
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-4.20-0309-reasoning` | 1000000 / 未声明 | 非计价主数据 | `id`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`spec.contextWindow`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、`spec.supportsReasoning`→[xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226) | [xai-grok420-20261226](../SOURCES.md#xai-grok420-20261226)、[xai-x-grok420-v158](../SOURCES.md#xai-x-grok420-v158)、[xai-x-reason-v158](../SOURCES.md#xai-x-reason-v158)、[x420-v159](../SOURCES.md#x420-v159) | partial | `bde893cf81d92d3c6dc0f76b9c27fcb456e0c8963c54a6c5caba1323510602be` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/providers/xai.json`。原厂卡与推理指南未声明固定采样默认，当前预设省略采样值。原厂承诺总窗口；16384 仅作历史兼容输出预算。 [xai-x-grok420-v158](../SOURCES.md#xai-x-grok420-v158) · [xai-x-reason-v158](../SOURCES.md#xai-x-reason-v158)
- `compute/model-specs/xai.json`。原厂卡与推理指南未声明固定采样默认，当前预设省略采样值。原厂承诺总窗口；16384 仅作历史兼容输出预算。 [xai-x-grok420-v158](../SOURCES.md#xai-x-grok420-v158) · [xai-x-reason-v158](../SOURCES.md#xai-x-reason-v158)

## 2026-12-26 批次 159 复核

- `compute/providers/xai.json`。精确型号卡公布 1000000 总窗口和按 200000 输入 token 起全量切档的费率。单次输出上限未见公布。原有 16384 作为按量入口的本地请求预算。 [x420-v159](../SOURCES.md#x420-v159)
- `compute/model-specs/xai.json`。精确型号卡公布 1000000 总窗口和按 200000 输入 token 起全量切档的费率。单次输出上限未见公布。删除共享规格的 16384。 [x420-v159](../SOURCES.md#x420-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
