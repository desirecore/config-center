# o4-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`o4-mini`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

OpenAI 于 2026-10-23 停止提供 `o4-mini` 及 `o4-mini-2025-04-16`。两项均写入原厂 API 的 tombstones。保留共享规格用于历史匹配，以下直连参数和核验状态仅为原记录。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226) [openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150)

## 适用接入面

- [OpenAI API 历史接入](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json（历史预设）

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

停服前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-details: {"config":"compute/providers/openai.json","id":"o4-mini"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 100000,
  "serviceType": [
    "responses"
  ],
  "capabilities": [
    "reasoning",
    "math",
    "code",
    "tool_use",
    "vision"
  ],
  "inputPrice": 1.1,
  "outputPrice": 4.4
}
```
<!-- historical-details:end -->

<!-- historical-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `o4-mini` | 200000 / 100000 | USD：1.1 / 4.4 | 待核实 | [openai-models](../SOURCES.md#openai-models) | pending | `ea0b126f36dd54e516055865544058d32d9afb3b7ca921846a8afdbdc8e75e78` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"o4-mini"} -->
```json
{
  "spec.contextWindow": 200000,
  "spec.maxOutputTokens": 100000,
  "spec.serviceType": [
    "reasoning"
  ],
  "spec.capabilities": [
    "reasoning",
    "math",
    "code",
    "tool_use",
    "vision"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": null
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `o4-mini` | 200000 / 100000 | 非计价主数据 | `id`→[openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150)、`spec.contextWindow`→[openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150)、`spec.maxOutputTokens`→[openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150)、`spec.supportsReasoning`→[openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-o4-mini-v150](../SOURCES.md#openai-o4-mini-v150)、[openai-o-life-v158](../SOURCES.md#openai-o-life-v158) | historical | `5161cbdf2f8c7030bcc1c2487c7cb385664da6294738742034fe7ac1ac2c4d50` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/model-specs/openai.json`。原厂已退役相关日期快照，仓库已撤下原厂入口。保留历史规格和原兼容值以解析旧数据。 [openai-o-life-v158](../SOURCES.md#openai-o-life-v158)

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
