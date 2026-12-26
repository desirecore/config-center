# gpt-5.6-luna：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.6-luna`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**Codex 订阅**　官方 Codex 固定版本清单列默认窗口 272000，默认推理 medium。仅开放客户端能表达的 low 至 max 交集，128000 是本仓输出预算，未核实账号硬上限。 [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151)

**共享规格**　原厂 1050000 窗口、922000 独立输入、128000 输出，支持推理。服务端账户权限和订阅实际额度另核。 [o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151) [o-56-v151](../SOURCES.md#o-56-v151)

## 适用接入面

- [compute/providers/openai-codex.json](../access/providers--openai-codex.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-5.6-luna"} -->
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
    "fast"
  ],
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "medium",
      "high",
      "xhigh",
      "max"
    ],
    "defaultEffort": "medium"
  },
  "description": "GPT-5.6 Luna，Codex 默认窗口 272000，订阅额度与实际可用性取决于账号"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-luna` | 272000 / 128000 | USD：未声明 / 未声明 | `modelName`→[o-git-v151](../SOURCES.md#o-git-v151)、`contextWindow`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.defaultEffort`→[o-git-v151](../SOURCES.md#o-git-v151)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151) | [openai-models](../SOURCES.md#openai-models)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `88952d8d1eaa47cf7987330a798d3f6e49239437a7e9073c8a785db4641d7b2a` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.6-luna"} -->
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
    "fast"
  ],
  "spec.supportsReasoning": true,
  "routing.tier": "lightweight",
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
    "defaultMode": "medium"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-luna` | 1050000 / 128000 | 非计价主数据 | `id`→[o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151)、`spec.contextWindow`→[o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151)、`spec.maxOutputTokens`→[o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151)、`spec.supportsReasoning`→[o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-5-6-luna-v151](../SOURCES.md#o-gpt-5-6-luna-v151)、[o-56-v151](../SOURCES.md#o-56-v151) | partial | `0bbc623ae4a38aa0fd2e3d38cfb1bb9d562221bbaececcab78bf8c6e9224aef6` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/providers/openai-codex.json`。固定提交的模型目录与协议结构公开上下文、可配置上限和截断策略。Codex ResponsesApiRequest 字段未列独立 max_output_tokens。128000 继续作为本仓请求规划值，订阅上限和额度依账号与实际路由。型号目录仍可选，升级条目没有停服日期。 [codex-models-v159](../SOURCES.md#codex-models-v159) · [codex-request-v159](../SOURCES.md#codex-request-v159) · [codex-model-info-v159](../SOURCES.md#codex-model-info-v159) · [o-codex-v159](../SOURCES.md#o-codex-v159)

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
