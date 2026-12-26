# qwen4-35b-a3b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

百炼精确 ID 支持文本、图像和视频输入、文本输出，以及 Function Calling、结构化输出、联网搜索、显式和隐式缓存。总窗口明文为 1000000。官网以 K 给出输入上限 991K（非思考）/983K（思考），输出上限 128K/256K，最大思维链 256K。本批按十进制保守换算，并将接入输出预算压至两模式均可用的 128000。输入与输出无法同时用满各自上限。

百炼支持开关式混合思考，默认开启。接入只提供现有适配器的 none/high 两态，high 表示开启；具体采样默认、思考回放与强制选择工具待验。北京按量价为人民币每百万 token 输入 0.4、输出 2.4、缓存读 0.02；显式缓存写入 5 分钟 0.5、1 小时 0.8。其他地域、Token Plan 和 Coding Plan 各有独立目录，套餐待核。[qwen4-a3b-thinking-20261212](../SOURCES.md#qwen4-a3b-thinking-20261212)

## 2026-12-26 增量核查

百炼于 12 月 17 日为 Token Plan 个人版和团队版上线该精确 ID，个人版限北京地域。套餐按 Credits 抵扣，支持推理、视觉理解和文本生成。本仓沿用共享规格规划 1000000 上下文及 128000 输出预算，尚未取得套餐独立硬上限。只列出套餐公告明确的能力，工具、采样、思考档位与回放限制待核。

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 北京兼容 API 公开档位映射与默认值。客户端提供不同实际思考力度 none、low、high、xhigh，默认 high。兼容拼写不另列为档位。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-token-plan.json** 官方同一套餐发布的 Anthropic/OpenAI Responses 工具配置与本条 Chat 接入分开。现有 1000000 token 客户端窗口保留待核。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 128000 token 的客户端预算。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-codex-context-v159](../SOURCES.md#ali-codex-context-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen4-35b-a3b"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 256000,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "video_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Qwen4-35B-A3B，支持文本、图像和视频输入的通义千问开源模型"
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "off",
        "high"
      ],
      "defaultMode": "high"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen4-35b-a3b` | 1000000 / 256000 | 非计价主数据 | `id`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`spec.contextWindow`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`spec.maxOutputTokens`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`spec.capabilities`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`spec.supportsReasoning`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212) | [qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、[qwen4-a3b-thinking-20261212](../SOURCES.md#qwen4-a3b-thinking-20261212) | partial | `1f054acfe9123b713c264b9adbb0eddac002bed24c26bff82608a4d046744f5c` |

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen4-35b-a3b"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Qwen4-35B-A3B，支持文本、图像和视频输入的通义千问开源模型",
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context",
    "code",
    "video_understanding"
  ],
  "inputPrice": 0.4,
  "outputPrice": 2.4,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "none",
        "low",
        "high",
        "xhigh"
      ],
      "defaultEffort": "high"
    },
    "cachedInputPrice": 0.02,
    "pricingNotes": "百炼华北2（北京），CNY/百万 tokens。显式缓存写入5分钟0.5、1小时0.8、命中0.02。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen4-35b-a3b` | 1000000 / 128000 | CNY：0.4 / 2.4 | `modelName`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`contextWindow`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`maxOutputTokens`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`capabilities`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`inputPrice`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`outputPrice`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`extra.cachedInputPrice`→[qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、`extra.reasoning.defaultEffort`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、`extra.reasoning.supportedEfforts`→[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | [qwen4-a3b-20261212](../SOURCES.md#qwen4-a3b-20261212)、[qwen4-a3b-thinking-20261212](../SOURCES.md#qwen4-a3b-thinking-20261212)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226) | partial | `f59942fa053665a740c366974158a926fc4c7f72bbe060624c4c56eebfd0be08` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen4-35b-a3b"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Qwen4-35B-A3B，百炼北京 Token Plan，推理、视觉理解和文本生成，按套餐额度扣费",
  "contextWindow": 1000000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen4-35b-a3b` | 1000000 / 128000 | 套餐：未声明 / 未声明 | `capabilities`→[qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226)、`modelName`→[qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226) | [qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226)、[qwen-terms-20261226](../SOURCES.md#qwen-terms-20261226)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-codex-context-v159](../SOURCES.md#ali-codex-context-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `8bf028e801427301bcf4d8ae530db9295dad9b343216f823675eed3d4fa4cc3c` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
