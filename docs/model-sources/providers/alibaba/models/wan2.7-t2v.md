# wan2.7-t2v 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-27 复核

万相 2.7 文生视频支持 720P 和 1080P，时长 2 至 15 秒。可选音频输入，不接受图片作为首帧。 [ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)

按量入口支持文本提示及可选音频。生成时提交分辨率和比例，图片首帧应交给支持图生视频的型号。

## 字段级来源记录

下表只确认列出的官网参数。账号开通情况、计价和实际调用尚未验收。

### compute/model-specs/wan.json

[查看配置](../../../../../compute/model-specs/wan.json) · [接入面说明](../access/model-specs--wan.md)

<!-- source-details: {"config":"compute/model-specs/wan.json","id":"wan2.7-t2v"} -->
```json
{
  "spec.serviceType": [
    "video_gen"
  ],
  "spec.capabilities": [
    "video_generation",
    "text_to_video"
  ],
  "spec.extra.maxVideoDuration": 15,
  "spec.extra.supportedResolutions": [
    "720P",
    "1080P"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/wan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan2.7-t2v` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`spec.serviceType`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`spec.capabilities`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`spec.extra.maxVideoDuration`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`spec.extra.supportedResolutions`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163) | [ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163) | partial | `851eaaff6d5d599cb59ad6fa3b187ce7524bda7898884f02d0dc6659cab60387` |

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"wan2.7-t2v"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
    "video_generation",
    "text_to_video"
  ],
  "extra.maxVideoDuration": 15,
  "extra.supportedResolutions": [
    "720P",
    "1080P"
  ],
  "extra.supportsPromptExtend": true,
  "extra.supportsSeed": true,
  "extra.supportsWatermark": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan2.7-t2v` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`serviceType`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`capabilities`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`extra.maxVideoDuration`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`extra.supportedResolutions`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`extra.supportsPromptExtend`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`extra.supportsSeed`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163)、`extra.supportsWatermark`→[ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163) | [ali-wan27-t2v-v163](../SOURCES.md#ali-wan27-t2v-v163) | partial | `857707ea3542e8a0213e42d35fd537a2fbe6609f5bea5a73c253b0adce03574c` |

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
