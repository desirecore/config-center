# deepseek-v4.1-flash-1214 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

百炼于 12 月 15 日为 Token Plan 个人版和团队版上线该精确 ID，个人版限北京地域。套餐按 Credits 抵扣，支持推理、视觉理解和文本生成。本仓沿用共享规格规划 1000000 上下文及 384000 输出预算，尚未取得套餐独立硬上限。只列出套餐公告明确的能力，工具、采样、思考档位与回放限制待核。 个人版空闲时段的限时五折以套餐页面为准，与原厂 API 分时费率分开处理。

## 2026-12-26 批次 159 复核

**compute/coding-plans/dashscope-token-plan.json** 官方同一套餐发布的 Anthropic/OpenAI Responses 工具配置与本条 Chat 接入分开。现有 1000000 token 客户端窗口保留待核。 套餐 Anthropic 示例与当前 Chat 的硬输出上限分开，保留 384000 token 的客户端预算。 公开活动仅在列明的空闲时段折扣 Credits，继续按套餐额度展示。 [ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-codex-context-v159](../SOURCES.md#ali-codex-context-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159)

## 字段级来源记录

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"deepseek-v4.1-flash-1214"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "DeepSeek V4.1 Flash 1214，百炼北京 Token Plan，推理、视觉理解和文本生成，按套餐额度扣费",
  "contextWindow": 1000000,
  "maxOutputTokens": 384000,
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
| `deepseek-v4.1-flash-1214` | 1000000 / 384000 | 套餐：未声明 / 未声明 | `capabilities`→[qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226)、`modelName`→[qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226) | [qwen-plan-20261226](../SOURCES.md#qwen-plan-20261226)、[qwen-terms-20261226](../SOURCES.md#qwen-terms-20261226)、[ali-plan-contract-v159](../SOURCES.md#ali-plan-contract-v159)、[ali-plan-team-v159](../SOURCES.md#ali-plan-team-v159)、[ali-codex-context-v159](../SOURCES.md#ali-codex-context-v159)、[ali-plan-examples-v159](../SOURCES.md#ali-plan-examples-v159) | partial | `ecf6be6a62b3d10494e27129362e2fd78973c9bd34e5f5770a69a6674e8206d6` |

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
