# gemini-live-1 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google 官方文档，未进行账号调用。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)

2026-12-16 正式发布。支持 Live Interactions 的 WebRTC、WebSocket 和 BidiGenerateContent 的 WebSocket。Live Interactions 要求 store=false。独立输入 131072，独立输出 65536。支持实时音视频、语音转写、工具调用和 Google Search，默认快速模式，可选 low、medium、high 后台推理。原有 gemini-4-live 仍可用。

付费层每百万 token 的文本、音频、图像或视频输入分别为 0.75、3、1 美元，文本和音频输出分别为 4.50、12 美元，隐式缓存命中读价为对应输入的 5%。

共享规格仅供精确识别。客户端专用协议及账号权限待验，未加入直连和自动路由。V2 单列输入上限，V1 仅投影输出上限。

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-live-1"} -->
```json
{
  "spec": {
    "maxOutputTokens": 65536,
    "capabilities": [
      "omni",
      "vision",
      "audio_understanding",
      "video_understanding",
      "tool_use"
    ],
    "serviceType": [
      "omni"
    ],
    "description": "Gemini Live 1，支持文本、图像、音频及视频输入，实时输出语音及转写文本",
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-live-1` | 未声明 / 65536 | 非计价主数据 | `id`→[google-live-1-20261226](../SOURCES.md#google-live-1-20261226)、`spec.maxOutputTokens`→[google-live-1-20261226](../SOURCES.md#google-live-1-20261226)、`spec.capabilities`→[google-live-1-20261226](../SOURCES.md#google-live-1-20261226)、`spec.supportsReasoning`→[google-live-1-20261226](../SOURCES.md#google-live-1-20261226) | [google-live-1-20261226](../SOURCES.md#google-live-1-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) | partial | `8765cec4f4b4eedd50163290936f21220205ebbc0a540c966b0bbb02ac77d5ac` |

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
