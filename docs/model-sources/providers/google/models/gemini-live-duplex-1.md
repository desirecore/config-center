# gemini-live-duplex-1 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google 官方文档，未进行账号调用。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)

2026-12-16 在 v1beta 发布。仅支持 Live Interactions 的 WebRTC 和 WebSocket，要求 store=false。连续音频及每秒一帧视频输入，输出语音与转写，支持异步工具及 low、medium、high 思考。会话中不接受独立文本轮次或静态图片。服务端压缩较早的帧，未给出固定 token 上限，所有窗口及输出限制留空。

付费层按秒结算。纯音频和音视频分别为每分钟 0.09 和 0.105 美元，待机每分钟 0.02 美元。思考按每百万 token 另计 1.50 美元输入、7.50 美元输出、0.075 美元缓存读。

共享规格仅供精确识别。客户端专用协议及账号权限待验，未加入直连和自动路由。

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-live-duplex-1"} -->
```json
{
  "spec": {
    "capabilities": [
      "omni",
      "audio_understanding",
      "video_understanding",
      "tool_use"
    ],
    "serviceType": [
      "omni"
    ],
    "description": "Gemini Live Duplex 1，通过 Live Interactions API 处理连续音视频，支持全双工语音和实时转写",
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-live-duplex-1` | 未声明 / 未声明 | 非计价主数据 | `id`→[google-live-duplex-1-20261226](../SOURCES.md#google-live-duplex-1-20261226)、`spec.capabilities`→[google-live-duplex-1-20261226](../SOURCES.md#google-live-duplex-1-20261226)、`spec.supportsReasoning`→[google-live-duplex-1-20261226](../SOURCES.md#google-live-duplex-1-20261226) | [google-live-duplex-1-20261226](../SOURCES.md#google-live-duplex-1-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) | partial | `82a487623a252e4eb5a40842c64df38b71d910bcc1a153c69dca13a45ee83f76` |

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
