# gpt-4o-realtime-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-4o-realtime-preview`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　GPT-4o Realtime Preview 已于 2026-05-07 停服。历史页列 32000 窗口、4096 输出，保留原规格。 [o-gpt-4o-realtime-preview-v151](../SOURCES.md#o-gpt-4o-realtime-preview-v151) [o-deprecations-v151](../SOURCES.md#o-deprecations-v151)

## 适用接入面

- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-4o-realtime-preview"} -->
```json
{
  "spec.contextWindow": 32000,
  "spec.maxOutputTokens": 4096,
  "spec.serviceType": [
    "realtime_voice"
  ],
  "spec.capabilities": [
    "realtime",
    "speech_to_speech",
    "low_latency"
  ],
  "spec.defaultTemperature": 0.7,
  "spec.description": "GPT-4o Realtime Preview 已停服，仅保留历史规格",
  "match": {
    "exact": [
      "gpt-4o-realtime-preview"
    ],
    "patterns": [
      "gpt-4o-realtime-preview*"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-4o-realtime-preview` | 32000 / 4096 | 非计价主数据 | `id`→[o-gpt-4o-realtime-preview-v151](../SOURCES.md#o-gpt-4o-realtime-preview-v151)、`spec.contextWindow`→[o-gpt-4o-realtime-preview-v151](../SOURCES.md#o-gpt-4o-realtime-preview-v151)、`spec.maxOutputTokens`→[o-gpt-4o-realtime-preview-v151](../SOURCES.md#o-gpt-4o-realtime-preview-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-4o-realtime-preview-v151](../SOURCES.md#o-gpt-4o-realtime-preview-v151)、[o-deprecations-v151](../SOURCES.md#o-deprecations-v151) | historical | `f05661accfa2e02a7b62f6145fe79c4732cba53928a1c5406148ef8c80ff4233` |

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
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
