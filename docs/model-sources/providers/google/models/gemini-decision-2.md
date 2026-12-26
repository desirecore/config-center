# gemini-decision-2 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google 官方文档，未进行账号调用。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)

2026-12-15 发布。独立的 v1beta/decisions 接口在共享输入上评估最多 1000 个问题，输入上限 262144 token。支持文本、图像、视频、音频与 PDF，返回判断、选择或评分的概率及置信度。输出 token 数明确为 0，不生成文本，不支持思考。

付费层每百万输入 token 为 0.10 美元，问题说明和选项也占用输入。该接口与 TypeSafe System One 的适配分别核验。

共享规格仅供精确识别。客户端专用协议及账号权限待验，未加入直连和自动路由。V2 单列输入上限，V1 仅投影输出上限。

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-decision-2"} -->
```json
{
  "spec": {
    "maxOutputTokens": 0,
    "capabilities": [
      "decision",
      "vision",
      "audio_understanding",
      "video_understanding"
    ],
    "serviceType": [
      "decision"
    ],
    "description": "Gemini Decision 2，通过 Decisions API 对多模态输入执行判断、选择或评分，返回概率及置信度",
    "supportsReasoning": false
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-decision-2` | 未声明 / 0 | 非计价主数据 | `id`→[google-decision-2-20261226](../SOURCES.md#google-decision-2-20261226)、`spec.maxOutputTokens`→[google-decision-2-20261226](../SOURCES.md#google-decision-2-20261226)、`spec.capabilities`→[google-decision-2-20261226](../SOURCES.md#google-decision-2-20261226)、`spec.supportsReasoning`→[google-decision-2-20261226](../SOURCES.md#google-decision-2-20261226) | [google-decision-2-20261226](../SOURCES.md#google-decision-2-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) | partial | `9e7addc5dd5ee1f7cc66e10a1eeefa45f7bfc31ef0358cf95f6e44a1680dec93` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
