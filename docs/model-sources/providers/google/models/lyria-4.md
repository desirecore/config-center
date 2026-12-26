# lyria-4 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 核对 Google 官方文档，未进行账号调用。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226)

2026-12-15 正式发布，须使用 v1beta。支持文本与纯器乐音频输入，输出 48 kHz 立体声 MP3 或 WAV 及歌曲计划和歌词。独立输入上限 1048576，输出上限 65536。支持多轮编辑，不支持函数调用和思考。

仅付费层，每次请求 0.10 美元，每轮编辑单独计费。已拦截的请求不计费。

共享规格仅供精确识别。客户端专用协议及账号权限待验，未加入直连和自动路由。V2 单列输入上限，V1 仅投影输出上限。

## 字段级来源记录

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

<!-- source-details: {"config":"compute/model-specs/google.json","id":"lyria-4"} -->
```json
{
  "spec": {
    "maxOutputTokens": 65536,
    "capabilities": [
      "music_generation",
      "instrumental"
    ],
    "serviceType": [
      "music_gen"
    ],
    "description": "Lyria 4，根据文本和纯器乐参考音频生成或编辑 48 kHz 立体声音乐",
    "supportsReasoning": false
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `lyria-4` | 未声明 / 65536 | 非计价主数据 | `id`→[google-lyria-4-20261226](../SOURCES.md#google-lyria-4-20261226)、`spec.maxOutputTokens`→[google-lyria-4-20261226](../SOURCES.md#google-lyria-4-20261226)、`spec.capabilities`→[google-lyria-4-20261226](../SOURCES.md#google-lyria-4-20261226)、`spec.supportsReasoning`→[google-lyria-4-20261226](../SOURCES.md#google-lyria-4-20261226) | [google-lyria-4-20261226](../SOURCES.md#google-lyria-4-20261226)、[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) | partial | `39328c46d9e754851045440cd2d05bcb7437c9e49ee4bebf96165e148feaa5c9` |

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
