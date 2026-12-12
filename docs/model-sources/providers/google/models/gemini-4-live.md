# gemini-4-live：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

2026-12-02 发布。Gemini Live API 接收文本、图像、音频与视频，输出文本和语音。默认快速对话，低/中/高思考用于更深推理。

独立输入上限记录于 canonical facts，V1 只可投影独立输出上限。共享规格用于精确识别。媒体任务、WebSocket 或 ASR 的对应客户端适配待验，当前无预置调用入口。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-4-live"} -->
```json
{
  "spec": {
    "maxOutputTokens": 65536,
    "capabilities": [
      "omni",
      "vision",
      "audio_understanding",
      "video_understanding"
    ],
    "serviceType": [
      "omni"
    ],
    "description": "Gemini Live API 原生实时双向会话，支持多模态输入、语音和文本输出",
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-4-live` | 未声明 / 65536 | 非计价主数据 | `id`→[google-live-20261212](../SOURCES.md#google-live-20261212)、`spec.maxOutputTokens`→[google-live-20261212](../SOURCES.md#google-live-20261212)、`spec.capabilities`→[google-live-20261212](../SOURCES.md#google-live-20261212)、`spec.supportsReasoning`→[google-live-20261212](../SOURCES.md#google-live-20261212) | [google-live-20261212](../SOURCES.md#google-live-20261212)、[google-changelog-20261212](../SOURCES.md#google-changelog-20261212) | partial | `d14b535680a7c673e02f57f6a40a3373cf51999605f959f541ece86fee1c99d3` |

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
