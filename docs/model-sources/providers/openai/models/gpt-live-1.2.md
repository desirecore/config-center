# gpt-live-1.2：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。下表仅确认列出的字段，未做账号调用。

GPT-Live-1.2 支持 WebRTC 实时视频、音频和文本输入，输出音频及文本。流式会话由 Live API 的 `v1/live/sessions` 提供，需要独立的客户端会话适配。未取得 token 窗口和输出上限，本轮仅登记精确规格，不增加通用对话或语音预置。

原厂每分钟以美元计。音频会话 0.05，分享视频时 0.07，待机 0.02。后端模型与工具另行计费。

## 字段级来源记录

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-live-1.2"} -->
```json
{
  "spec": {
    "capabilities": [
      "omni",
      "audio_understanding",
      "video_understanding"
    ],
    "serviceType": [
      "omni"
    ],
    "description": "GPT-Live-1.2，通过 Live API 支持实时双向语音、文本和视频输入",
    "releasedAt": "2026-12-18"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-live-1.2` | 未声明 / 未声明 | 非计价主数据 | `id`→[openai-live12](../SOURCES.md#openai-live12)、`spec.releasedAt`→[openai-api-20261226](../SOURCES.md#openai-api-20261226)、`spec.capabilities`→[openai-live12](../SOURCES.md#openai-live12) | [openai-live12](../SOURCES.md#openai-live12)、[openai-api-20261226](../SOURCES.md#openai-api-20261226) | partial | `e5bae36f08b7d67b3709bb57f47ec6cdf733797737fdd9b57465b169a77f59a5` |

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
