# gemini-4-live-translate：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-12。官方文档与公开目录的字段级核对，账号调用待验。

2026-12-02 发布。Gemini Live API 接收语音，输出译音与文本转写。计价按输入和输出音频 token 合计，区别于 ASR。

独立输入上限记录于 canonical facts，V1 只可投影独立输出上限。共享规格用于精确识别。媒体任务、WebSocket 或 ASR 的对应客户端适配待验，当前无预置调用入口。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-4-live-translate"} -->
```json
{
  "spec": {
    "maxOutputTokens": 32768,
    "capabilities": [
      "translation"
    ],
    "serviceType": [
      "translation"
    ],
    "description": "Gemini Live API 的实时语音翻译，输出译音及转写文本"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-4-live-translate` | 未声明 / 32768 | 非计价主数据 | `id`→[google-live-translate-20261212](../SOURCES.md#google-live-translate-20261212)、`spec.maxOutputTokens`→[google-live-translate-20261212](../SOURCES.md#google-live-translate-20261212)、`spec.capabilities`→[google-live-translate-20261212](../SOURCES.md#google-live-translate-20261212) | [google-live-translate-20261212](../SOURCES.md#google-live-translate-20261212)、[google-changelog-20261212](../SOURCES.md#google-changelog-20261212) | partial | `5659fed203b64b9a70dc6b20bb6bec2947392ff79f7a42f0aababfc26f0e81e0` |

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
