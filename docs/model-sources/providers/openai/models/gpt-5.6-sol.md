# gpt-5.6-sol：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.6-sol`。
- 原记录日期 2026-10-03。2026-12-26 仅复核预置退役范围。

## 2026-12-26 批次 151 核查

**共享规格**　原厂 1050000 窗口、922000 独立输入、128000 输出，支持推理。服务端账户权限和订阅实际额度另核。 [o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151) [o-56-v151](../SOURCES.md#o-56-v151)

## 适用接入面

- [原预置 compute/providers/openai-codex.json](../access/providers--openai-codex.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

2026-12-26 复核 [Codex 迁移公告](../SOURCES.md#codex-20261226)。自 12 月 23 日起，符合条件的订阅对话自动切换到 GPT-6.2 Sol。本仓移除通用订阅预置，例外账户权限和原厂 API 状态单独判断。

下方保留原预置参数、核验状态和指纹，供历史核查。

<!-- historical-details: {"config":"compute/providers/openai-codex.json","id":"gpt-5.6-sol"} -->
```json
{
  "contextWindow": 272000,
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
    "tool_use",
    "agent"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "low"
  }
}
```
<!-- historical-details:end -->

<!-- historical-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-sol` | 272000 / 128000 | USD：未声明 / 未声明 | 待核实 | [openai-models](../SOURCES.md#openai-models) | pending | `724764899f661614cd8caebe78972d5795a48be0b8d5dfc087a7848f99753da3` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.6-sol"} -->
```json
{
  "spec.contextWindow": 1050000,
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
    "tool_use",
    "agent"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "flagship",
  "routing.routingPriority": 10,
  "routing.eligibleForAgent": true,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultMode": "low"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-sol` | 1050000 / 128000 | 非计价主数据 | `id`→[o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151)、`spec.contextWindow`→[o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151)、`spec.maxOutputTokens`→[o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151)、`spec.supportsReasoning`→[o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-5-6-sol-v151](../SOURCES.md#o-gpt-5-6-sol-v151)、[o-56-v151](../SOURCES.md#o-56-v151) | partial | `b302b146ef83103d40bee13dba0268bf9049fe1bccab783e873bf2b92c6513cb` |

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
