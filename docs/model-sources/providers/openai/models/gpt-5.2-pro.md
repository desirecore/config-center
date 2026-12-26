# gpt-5.2-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.2-pro`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

原厂 API 窗口 400000，最大输出 128000。Standard 每百万 token 输入 21 美元、输出 168 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150) 仅支持 Responses API，推理档位为 medium、high、xhigh。未指定默认档位。

## 适用接入面

- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-5.2-pro"} -->
```json
{
  "contextWindow": 400000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "long_context",
    "tool_use"
  ],
  "inputPrice": 21,
  "outputPrice": 168,
  "description": "OpenAI GPT-5.2 Pro，仅支持 Responses API",
  "extra.reasoning": {
    "supportedEfforts": [
      "medium",
      "high",
      "xhigh"
    ]
  },
  "extra.responsesOnly": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.2-pro` | 400000 / 128000 | USD：21 / 168 | `modelName`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`contextWindow`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`maxOutputTokens`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`inputPrice`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`outputPrice`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`extra.reasoning`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`extra.responsesOnly`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、[o-price-v157](../SOURCES.md#o-price-v157) | partial | `a89561d53958afaffe32662c71dae91d1a5d44415ebe215e7d044bae6bec19a6` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.2-pro"} -->
```json
{
  "spec.contextWindow": 400000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "long_context",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.2-pro` | 400000 / 128000 | 非计价主数据 | `id`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`spec.contextWindow`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`spec.maxOutputTokens`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、`spec.supportsReasoning`→[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-gpt-5-2-pro-v150](../SOURCES.md#openai-gpt-5-2-pro-v150)、[openai-o-gpt-5.2-pro-v158](../SOURCES.md#openai-o-gpt-5.2-pro-v158)、[openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158)、[openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158) | partial | `00f34c781b19107a3354929cb415184db4079afa3ae3ee61fdc8bd0a9e1dead5` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/model-specs/openai.json`。Responses 通用采样参数的支持取决于型号和思考状态。移除未能按精确型号与完整协议核实的固定共享 temperature。 [openai-o-gpt-5.2-pro-v158](../SOURCES.md#openai-o-gpt-5.2-pro-v158) · [openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158) · [openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158)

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
