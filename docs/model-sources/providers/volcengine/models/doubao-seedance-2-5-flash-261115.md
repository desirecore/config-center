# doubao-seedance-2-5-flash-261115 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-27 复核

豆包 Seedance 2.5 Flash 支持文生视频、首尾帧、多模态参考、编辑及延长，可生成有声视频。时长 4 至 30 秒或自动，最高 720p。 [ark-video-v163](../SOURCES.md#ark-video-v163)

方舟按量接入使用完整日期型号。最多组合 20 项参考素材。此记录仅覆盖方舟视频接口，编程套餐保持独立。

## 字段级来源记录

下表只确认列出的官网参数。账号开通情况、计价和实际调用尚未验收。

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seedance-2-5-flash-261115"} -->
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
  "spec.extra.maxVideoDuration": 30,
  "spec.extra.fps": 24,
  "spec.extra.supportedResolutions": [
    "480p",
    "720p"
  ],
  "spec.extra.maxReferenceImages": 10,
  "spec.extra.maxReferenceVideos": 5,
  "spec.extra.maxReferenceAudios": 5
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedance-2-5-flash-261115` | 未声明 / 未声明 | 非计价主数据 | `id`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.serviceType`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.capabilities`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.maxVideoDuration`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.fps`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.supportedResolutions`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.maxReferenceImages`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.maxReferenceVideos`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`spec.extra.maxReferenceAudios`→[ark-video-v163](../SOURCES.md#ark-video-v163) | [ark-video-v163](../SOURCES.md#ark-video-v163) | partial | `7cf26c84ba3353ff8efa3fca2f2ea358f3e0c11b404580f492066998bc1d3489` |

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seedance-2-5-flash-261115"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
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
  "extra.maxVideoDuration": 30,
  "extra.fps": 24,
  "extra.supportedResolutions": [
    "480p",
    "720p"
  ],
  "extra.maxReferenceImages": 10,
  "extra.maxReferenceVideos": 5,
  "extra.maxReferenceAudios": 5
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedance-2-5-flash-261115` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`serviceType`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`capabilities`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.maxVideoDuration`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.fps`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.supportedResolutions`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.maxReferenceImages`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.maxReferenceVideos`→[ark-video-v163](../SOURCES.md#ark-video-v163)、`extra.maxReferenceAudios`→[ark-video-v163](../SOURCES.md#ark-video-v163) | [ark-video-v163](../SOURCES.md#ark-video-v163) | partial | `be31a43687dff8a69e1efe2f3a3048b4f8a9db21e40e9a976cc22aa51960d0dc` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-12-27",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
