# gemini-transcribe-live-1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

2026-12-10 发布。Gemini Live API 接受流式 PCM，输出中间与最终转写。实时会话和文件转写使用独立端点及计费。

独立输入上限记录于 canonical facts，V1 只可投影独立输出上限。共享规格用于精确识别。媒体任务、WebSocket 或 ASR 的对应客户端适配待验，当前无预置调用入口。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-transcribe-live-1"} -->
```json
{
  "spec": {
    "maxOutputTokens": 8192,
    "capabilities": [
      "asr"
    ],
    "serviceType": [
      "asr"
    ],
    "description": "实时 PCM 音频转写，输出中间与最终文本"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-transcribe-live-1` | 未声明 / 8192 | 非计价主数据 | `id`→[google-transcribe-live-20261212](../SOURCES.md#google-transcribe-live-20261212)、`spec.maxOutputTokens`→[google-transcribe-live-20261212](../SOURCES.md#google-transcribe-live-20261212)、`spec.capabilities`→[google-transcribe-live-20261212](../SOURCES.md#google-transcribe-live-20261212) | [google-transcribe-live-20261212](../SOURCES.md#google-transcribe-live-20261212)、[google-changelog-20261212](../SOURCES.md#google-changelog-20261212) | partial | `c7ac1ff516589e8239439085092baf57c0b5e5c38396c39b3ca0ebfc7b371006` |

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
