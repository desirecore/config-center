# gpt-5-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5-mini`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂标为已停服，只保留历史匹配。型号页确认窗口 400000、最大输出 128000。独立最大输入为 272000。 [o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151) [o-deprecations-v151](../SOURCES.md#o-deprecations-v151)

## 适用接入面

- [OpenAI API（历史接入）](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

OpenAI API 将 `gpt-5-mini` 与 `gpt-5-mini-2025-08-07` 的停服日列为 2026-12-11。下方为原预置的历史快照，保留原表核验状态。[openai-api-retirements-20261212](../SOURCES.md#openai-api-retirements-20261212)

```json
{
  "contextWindow": 400000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "fast",
    "tool_use",
    "code",
    "vision"
  ],
  "inputPrice": 0.25,
  "outputPrice": 2
}
```


| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5-mini` | 400000 / 128000 | USD：0.25 / 2 | 待核实 | [openai-models](../SOURCES.md#openai-models) | pending | `3ac3708cc1880699ad04494bc1cd16b300c6ab8df1c59344b86f85aa889fd023` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5-mini"} -->
```json
{
  "spec.contextWindow": 400000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "fast",
    "tool_use",
    "code",
    "vision"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": 1
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5-mini` | 400000 / 128000 | 非计价主数据 | `id`→[o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151)、`spec.contextWindow`→[o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151)、`spec.maxOutputTokens`→[o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151)、`spec.supportsReasoning`→[o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-5-mini-v151](../SOURCES.md#o-gpt-5-mini-v151)、[o-deprecations-v151](../SOURCES.md#o-deprecations-v151) | historical | `a488fa78a6ffc8d6414a03f678ac2240d06d27b76676ca272fc9ba47dccff10d` |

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
