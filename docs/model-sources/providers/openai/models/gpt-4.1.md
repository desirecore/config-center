# gpt-4.1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-4.1`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

原厂 API 窗口 1047576，最大输出 32768。Standard 每百万 token 输入 2 美元、输出 8 美元、缓存读 0.5 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)

原厂公告停服日为 2027-01-14。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 批次 155

原厂公布的停服日期为 2027-01-14。本仓提前撤下直连预设，保留历史精确匹配。同时清退该入口的 `gpt-4.1-2025-04-14`。 [原厂公告](../SOURCES.md#o-deprecations-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前的参数和来源快照仅供历史回查。

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"gpt-4.1"} -->
```json
{
  "contextWindow": 1047576,
  "maxOutputTokens": 32768,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "ultra_long_context",
    "tool_use"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 2,
  "outputPrice": 8,
  "description": "OpenAI GPT-4.1，支持 1M 上下文，编码和指令遵循能力大幅提升。OpenAI API 将于 2027-01-14 停服",
  "extra.cachedInputPrice": 0.5
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `gpt-4.1` | 1047576 / 32768 | USD：2 / 8 | `modelName`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`contextWindow`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`maxOutputTokens`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`inputPrice`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`outputPrice`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`extra.cachedInputPrice`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150) | partial | `be1e18461b914a4a42aa1fff46c8b5fb3708283d642755069772f5ae18e7ebff` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

现有规格仅用于旧配置匹配，历史上限不代表当前可用性。

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-4.1"} -->
```json
{
  "match": {
    "exact": [
      "gpt-4.1",
      "gpt-4.1-2025-04-14"
    ]
  },
  "spec": {
    "contextWindow": 1047576,
    "maxOutputTokens": 32768,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "ultra_long_context",
      "tool_use"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 1
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-4.1` | 1047576 / 32768 | 非计价主数据 | `id`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`spec.contextWindow`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150)、`spec.maxOutputTokens`→[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-4-1-v150](../SOURCES.md#openai-gpt-4-1-v150) | historical | `00e3f0899ee1f3648ad2f3939da3f55f3236aca02a5cb7edcfa8fc673b3befff` |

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
