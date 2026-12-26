# gpt-5.4-nano：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.4-nano`。
- 核验日期：2026-10-03；本轮增量核验下列字段；未列字段及其他接入面的状态保持独立。

## 2026-12-26 批次 150 核查

原厂 API 窗口 400000，最大输出 128000。Standard 每百万 token 输入 0.2 美元、输出 1.25 美元、缓存读 0.02 美元。本次核对不涉及订阅、批处理或特殊服务档位。[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)

原厂公告停服日为 2027-04-01。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-04-01，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#openai-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#openai-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"gpt-5.4-nano"} -->
```json
{
  "contextWindow": 400000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "fast",
    "responses"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "fast",
    "long_context",
    "tool_use"
  ],
  "inputPrice": 0.2,
  "outputPrice": 1.25,
  "extra.cachedInputPrice": 0.02,
  "extra.reasoning": {
    "supportedEfforts": [
      "none",
      "low",
      "medium",
      "high",
      "xhigh"
    ]
  },
  "description": "OpenAI GPT-5.4 Nano，最低成本极速模型，400K 上下文，128K 最大输出。OpenAI API 将于 2027-04-01 停服"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `gpt-5.4-nano` | 400000 / 128000 | USD：0.2 / 1.25 | `modelName`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`contextWindow`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`maxOutputTokens`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`inputPrice`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`outputPrice`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`extra.reasoning.supportedEfforts`→[gpt-5-4-nano-api](../SOURCES.md#gpt-5-4-nano-api)、`extra.cachedInputPrice`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`extra.serverSideWebSearch.searchRequestPriceUsd`→[o-price-v157](../SOURCES.md#o-price-v157) | [gpt-5-4-nano-api](../SOURCES.md#gpt-5-4-nano-api)、[openai-gpt-5-4-nano-tools](../SOURCES.md#openai-gpt-5-4-nano-tools)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、[o-price-v157](../SOURCES.md#o-price-v157) | partial | `58b41b47c089450ef5be5cb8ac841f65d626812ac11fb5ebd0785dbebabf8016` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。官网型号页 Supported features 列有 function_calling，Chat Completions 与 Responses 端点均为 Supported。依据：[openai-gpt-5-4-nano-tools](../SOURCES.md#openai-gpt-5-4-nano-tools)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

本轮读取该模型官方明文规格页，确认原厂直连窗口、输出、标准价格与推理合同。Pro 仅限 Responses；GPT-5.4 Pro 官方默认 medium，修正旧 high。none 在产品层映射 off，schema 不接受将 none 写成 defaultEffort，故未伪造其他显式默认档。

共享规格只复核内在窗口和输出；Provider 推理矩阵不复制到共享规格。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。Responses 版 Web Search 每千次 10 美元，搜索内容 token 另计。 [o-price-v157](../SOURCES.md#o-price-v157) · [gpt-5-4-nano-api](../SOURCES.md#gpt-5-4-nano-api)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 400000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [gpt-5-4-nano-api](../SOURCES.md#gpt-5-4-nano-api)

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

## compute/model-specs/openai.json：精确绑定

官方规格页本轮核实窗口与输出；未扩大自动路由资格。

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.4-nano"} -->
```json
{
  "spec.contextWindow": 400000,
  "spec.maxOutputTokens": 128000,
  "spec.description": "GPT-5.4 Nano；官网确认400000总窗口、128000最大输出。2026-10-01宣布deprecated，停止服务日2027-04-01；当前不据此退役。独立输入上限未由本页确认。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.4-nano` | 400000 / 128000 | 非计价主数据 | `id`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`spec.contextWindow`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150)、`spec.maxOutputTokens`→[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150) | [gpt-5-4-nano-api](../SOURCES.md#gpt-5-4-nano-api)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-5-4-nano-v150](../SOURCES.md#openai-gpt-5-4-nano-v150) | historical | `a97c65e076a105a08c8c470f6f9247e140c6e0306812ef8d188864479d7f5b91` |

生命周期独立证据：[官方退役公告](../SOURCES.md#openai-deprecations)列出的停止日为2027-04-01；2026-10-01公告deprecated，不代表2026-10-03已不可调用。
