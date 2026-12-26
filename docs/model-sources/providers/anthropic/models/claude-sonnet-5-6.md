# claude-sonnet-5-6：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。下表仅确认列出的字段，未做账号调用。

Claude Sonnet 5.6 于 2026-12-21 发布，接受文本与图片输入，输出文本。原厂 1M 窗口和 128K 输出按十进制记录。自适应思考始终开启，支持 low、medium、high、xhigh、max，默认 medium。见 [推理档位](../SOURCES.md#claude-effort-20261226)。

原厂每百万 token 的输入、输出、5 分钟缓存写、1 小时缓存写、缓存读分别为 2、10、2.50、4、0.10 美元。见 [Claude API 费率](../SOURCES.md#claude-pricing-20261226)。

回送思考块时，若修改其前面的系统提示、工具或消息，API 默认返回 400。应省略 temperature、top_p、top_k，禁止强制选择 any 或指定工具。多轮回放及上下文压缩尚待客户端验收。[Claude Code 文档](../SOURCES.md#claude-code-model-20261226) 建议 2.1.354 及以上，实际可用性受组织策略限制。

本轮登记精确共享规格，未增加原厂或订阅预置。[OpenRouter 独立接入](../../openrouter/models/anthropic--claude-sonnet-5.6.md) 可手动选择。路由分级和优先级沿用本仓策略，默认关闭 Agent 自动选择。

## 字段级来源记录

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-sonnet-5-6"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Claude Sonnet 5.6，面向编程、分析与工具调用，始终开启自适应思考",
    "extra": {
      "adaptiveThinking": true,
      "thinkingOnly": true,
      "samplingParametersDeprecated": true,
      "forcedToolChoiceUnsupported": true
    },
    "releasedAt": "2026-12-21"
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultMode": "medium"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-5-6` | 1000000 / 128000 | 非计价主数据 | `id`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.releasedAt`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.contextWindow`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.maxOutputTokens`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.supportsReasoning`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.extra.adaptiveThinking`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.extra.thinkingOnly`→[claude-sonnet56](../SOURCES.md#claude-sonnet56)、`spec.extra.samplingParametersDeprecated`→[claude-sonnet56-guide](../SOURCES.md#claude-sonnet56-guide)、`spec.extra.forcedToolChoiceUnsupported`→[claude-sonnet56-guide](../SOURCES.md#claude-sonnet56-guide) | [claude-sonnet56](../SOURCES.md#claude-sonnet56)、[claude-sonnet56-guide](../SOURCES.md#claude-sonnet56-guide) | partial | `68f0e46e4372bb26400d9bc77e0cb6642002e294c0224be11ec7866044d8667b` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "anthropic",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
