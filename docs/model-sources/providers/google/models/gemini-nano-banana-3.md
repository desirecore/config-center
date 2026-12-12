# gemini-nano-banana-3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

2026-12-08 正式提供。输入文本、图像和视频，输出图像和文本。支持图像编辑、透明度、分层和最高 8K 输出。文本思考用量与图像输出计费不同。

独立输入上限记录于 canonical facts，V1 只可投影独立输出上限。共享规格用于精确识别。媒体任务、WebSocket 或 ASR 的对应客户端适配待验，当前无预置调用入口。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-nano-banana-3"} -->
```json
{
  "spec": {
    "maxOutputTokens": 65536,
    "capabilities": [
      "image_generation",
      "image_editing"
    ],
    "serviceType": [
      "image_gen"
    ],
    "description": "文本、图像和视频输入，生成图像及文本；原生透明度与最高 8K 图像输出",
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-nano-banana-3` | 未声明 / 65536 | 非计价主数据 | `id`→[google-banana3-20261212](../SOURCES.md#google-banana3-20261212)、`spec.maxOutputTokens`→[google-banana3-20261212](../SOURCES.md#google-banana3-20261212)、`spec.capabilities`→[google-banana3-20261212](../SOURCES.md#google-banana3-20261212)、`spec.supportsReasoning`→[google-banana3-20261212](../SOURCES.md#google-banana3-20261212) | [google-banana3-20261212](../SOURCES.md#google-banana3-20261212)、[google-changelog-20261212](../SOURCES.md#google-changelog-20261212) | partial | `5e0164f376d4bfc6589dd9495890b04e107bfa166eea90929739f0613b0322c8` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "google",
  "checkedAt": "2026-12-12",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
