# MiniMax-H3-Highspeed 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-27 复核

视频 V2 模型，支持文本、首尾帧及多模态参考，480P 或 768P，4 至 15 秒。 [mm-video-v163](../SOURCES.md#mm-video-v163)

此型号使用视频 V2 的 content 数组。仅登记共享规格，旧版 Hailuo 接入不发送此请求。

## 字段级来源记录

下表只确认列出的官网参数。账号开通情况、计价和实际调用尚未验收。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-H3-Highspeed"} -->
```json
{
  "spec.serviceType": [
    "video_gen"
  ],
  "spec.capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "first_last_frame",
    "reference_to_video",
    "multi_image",
    "reference_video",
    "reference_audio"
  ],
  "spec.extra.maxVideoDuration": 15,
  "spec.extra.supportedResolutions": [
    "480P",
    "768P"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-H3-Highspeed` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-video-v163](../SOURCES.md#mm-video-v163)、`spec.serviceType`→[mm-video-v163](../SOURCES.md#mm-video-v163)、`spec.capabilities`→[mm-video-v163](../SOURCES.md#mm-video-v163)、`spec.extra.maxVideoDuration`→[mm-video-v163](../SOURCES.md#mm-video-v163)、`spec.extra.supportedResolutions`→[mm-video-v163](../SOURCES.md#mm-video-v163) | [mm-video-v163](../SOURCES.md#mm-video-v163) | partial | `f391a77a1af22cc5925a10b8daab4376adf25703fd2a282a6be583055c3a4d37` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-27",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
