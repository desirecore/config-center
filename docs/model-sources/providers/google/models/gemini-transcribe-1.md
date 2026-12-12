# gemini-transcribe-1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

2026-12-10 发布。接受最长 8 小时音频，输出带时间戳、说话人标注的文本，支持异步文件转写。付费按音频输入和文本输出 token 计。

独立输入上限记录于 canonical facts，V1 只可投影独立输出上限。共享规格用于精确识别。媒体任务、WebSocket 或 ASR 的对应客户端适配待验，当前无预置调用入口。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-transcribe-1"} -->
```json
{
  "spec": {
    "maxOutputTokens": 262144,
    "capabilities": [
      "asr"
    ],
    "serviceType": [
      "asr"
    ],
    "description": "最长 8 小时的音频转写，包含时间戳与说话人标注"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-transcribe-1` | 未声明 / 262144 | 非计价主数据 | `id`→[google-transcribe-20261212](../SOURCES.md#google-transcribe-20261212)、`spec.maxOutputTokens`→[google-transcribe-20261212](../SOURCES.md#google-transcribe-20261212)、`spec.capabilities`→[google-transcribe-20261212](../SOURCES.md#google-transcribe-20261212) | [google-transcribe-20261212](../SOURCES.md#google-transcribe-20261212)、[google-changelog-20261212](../SOURCES.md#google-changelog-20261212) | partial | `62bfda0dbabfe41b3f24d1bd9463a9276cfd81452b2d67439b5d2c9dcd06ae84` |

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
