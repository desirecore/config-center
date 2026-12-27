# happywan 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-28 原厂按量价格复核

北京标准版按输出分辨率对输入和输出视频计费。480P、720P、1080P 每秒分别为 0.30、0.60、1.20 元，计费时长为实际输入视频时长加成功生成的视频时长。无输入视频时仅收输出费用。此处记录原厂按量接口，套餐按自身规则结算。 [ali-beijing-fees-20261228](../SOURCES.md#ali-beijing-fees-20261228)

## 2026-12-27 复核

支持文生视频、首尾帧、多模态参考、视频编辑与延长。时长 2 至 45 秒或自动，最高 1080P。 [ali-happywan-v163](../SOURCES.md#ali-happywan-v163)

按量调用需使用业务空间域名。套餐版另有[专属入口](../access/coding-plans--dashscope-token-plan.md)，公共域名接入只登记共享规格。

## 字段级来源记录

下表只确认列出的官网参数。账号开通情况、计价和实际调用尚未验收。

### compute/model-specs/wan.json

[查看配置](../../../../../compute/model-specs/wan.json) · [接入面说明](../access/model-specs--wan.md)

<!-- source-details: {"config":"compute/model-specs/wan.json","id":"happywan"} -->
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
    "reference_audio",
    "audio_generation",
    "video_editing",
    "video_extension"
  ],
  "spec.extra.maxVideoDuration": 45,
  "spec.extra.fps": 24,
  "spec.extra.supportedResolutions": [
    "480P",
    "720P",
    "1080P"
  ],
  "spec.extra.maxReferenceImages": 50,
  "spec.extra.maxReferenceVideos": 10,
  "spec.extra.maxReferenceAudios": 10
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/wan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `happywan` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.serviceType`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.capabilities`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.maxVideoDuration`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.fps`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.supportedResolutions`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.maxReferenceImages`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.maxReferenceVideos`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163)、`spec.extra.maxReferenceAudios`→[ali-happywan-v163](../SOURCES.md#ali-happywan-v163) | [ali-happywan-v163](../SOURCES.md#ali-happywan-v163) | partial | `243ba8ed37ddf244adc32c40833f8e3b75872dcaeb6121f07f273d34c2633edd` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-27",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
