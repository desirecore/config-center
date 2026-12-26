# mistral-5-flash 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 按公开文档核对以下字段。账号调用待验。

12 月 17 日发布公开预览版，另一官方 ID 为 `mistral-5-0-flash`。支持文本、图像输入、推理、工具调用及结构化输出。官方仅写 1M 总窗口、1M 最大输入、256K 最大输出，分别按十进制取 1000000、1000000、256000。独立输入上限仅在 V2 中保留。

全球 Standard 输入、输出、缓存读每百万 token 分别为 0.21、0.60、0.025 美元。原厂思考块适配未验证，未增加直连预设。[OpenRouter](../../openrouter/models/mistralai--mistral-5-flash.md) 使用平台端点限制和独立费率。

## 字段级来源记录

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-5-flash"} -->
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
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Mistral 5 Flash 公开预览版，支持图文输入、结构化输出和函数调用"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-5-flash` | 1000000 / 256000 | 非计价主数据 | `id`→[m5-flash-20261226](../SOURCES.md#m5-flash-20261226)、`spec.contextWindow`→[m5-flash-20261226](../SOURCES.md#m5-flash-20261226)、`spec.maxOutputTokens`→[m5-flash-20261226](../SOURCES.md#m5-flash-20261226)、`spec.supportsReasoning`→[m5-announcement-20261226](../SOURCES.md#m5-announcement-20261226) | [m5-flash-20261226](../SOURCES.md#m5-flash-20261226)、[m5-announcement-20261226](../SOURCES.md#m5-announcement-20261226)、[mistral-price-20261226](../SOURCES.md#mistral-price-20261226) | partial | `07fa42298e7a29ed620f2fd649c81b4666ba30431a30405d6b0aa513a4a40117` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
