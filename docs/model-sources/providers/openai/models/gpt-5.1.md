# gpt-5.1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.1`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

原厂 API 窗口 400000，最大输出 128000。Standard 每百万 token 输入 1.25 美元、输出 10 美元、缓存读 0.125 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150) 支持 none、low、medium、high，官网默认 none。冻结 Schema 允许在可选档位中使用 none，但不接受它作为 defaultEffort，预设省略默认值。

原厂公告停服日为 2027-04-01。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-04-01，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#openai-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#openai-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"gpt-5.1"} -->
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
  "inputPrice": 1.25,
  "outputPrice": 10,
  "description": "OpenAI GPT-5.1，400K 上下文，高性能旗舰。OpenAI API 将于 2027-04-01 停服",
  "extra.cachedInputPrice": 0.125,
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "high"
    ]
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `gpt-5.1` | 400000 / 128000 | USD：1.25 / 10 | `modelName`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`contextWindow`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`maxOutputTokens`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`inputPrice`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`outputPrice`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`extra.cachedInputPrice`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`extra.reasoning`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、[o-price-v157](../SOURCES.md#o-price-v157) | partial | `b2e6c6efd11294756a6e21dcdbd2cb94b38ce9e4d670dc98036c523679194088` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.1"} -->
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
| `gpt-5.1` | 400000 / 128000 | 非计价主数据 | `id`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`spec.contextWindow`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`spec.maxOutputTokens`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、`spec.supportsReasoning`→[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-5-1-v150](../SOURCES.md#openai-gpt-5-1-v150)、[openai-o-gpt-5.1-v158](../SOURCES.md#openai-o-gpt-5.1-v158)、[openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158)、[openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158) | historical | `b469777d8d74e26bf14d08bfca2e5dadf749f3dede1372819770dd40dbe0a1d4` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/model-specs/openai.json`。Responses 通用采样参数的支持取决于型号和思考状态。移除未能按精确型号与完整协议核实的固定共享 temperature。 [openai-o-gpt-5.1-v158](../SOURCES.md#openai-o-gpt-5.1-v158) · [openai-o-reason-v158](../SOURCES.md#openai-o-reason-v158) · [openai-o-resp-v158](../SOURCES.md#openai-o-resp-v158)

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
