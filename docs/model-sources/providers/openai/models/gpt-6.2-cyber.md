# gpt-6.2-cyber：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。下表仅确认列出的字段，未做账号调用。

此型号仅接受和输出文本。原厂总窗口为 1050000，独立最大输入为 922000，输出上限为 128000。V1 仅投影窗口与输出，V2 保留输入上限。Responses 需要额外的组织审批与专用访问参数，本轮仅登记精确规格，不启用原厂、订阅或自动路由。推理档位与工具能力待核。

原厂 Standard 每百万 token 以美元计。输入不超过 272000 时，输入、缓存读、输出、30 分钟缓存写和 12 小时缓存写分别为 40、2、200、50、100。超过该值时分别为 80、4、300、100、200。价格不进入共享规格。

## 字段级来源记录

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6.2-cyber"} -->
```json
{
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "reasoning",
      "structured_output",
      "long_context"
    ],
    "serviceType": [
      "reasoning"
    ],
    "supportsReasoning": true,
    "description": "GPT-6.2 Cyber，面向获批组织的文本推理模型，需专属访问权限",
    "releasedAt": "2026-12-21"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.2-cyber` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-cyber62](../SOURCES.md#openai-cyber62)、`spec.releasedAt`→[openai-api-20261226](../SOURCES.md#openai-api-20261226)、`spec.contextWindow`→[openai-cyber62](../SOURCES.md#openai-cyber62)、`spec.maxOutputTokens`→[openai-cyber62](../SOURCES.md#openai-cyber62)、`spec.supportsReasoning`→[openai-cyber62](../SOURCES.md#openai-cyber62) | [openai-cyber62](../SOURCES.md#openai-cyber62)、[openai-api-20261226](../SOURCES.md#openai-api-20261226) | partial | `7aea42278232509c45889872b1aaf124984bfe82916b80f17cb4d7a476b2da8b` |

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
