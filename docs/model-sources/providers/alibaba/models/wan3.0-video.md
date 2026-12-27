# wan3.0-video：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`wan3.0-video`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-28 原厂按量价格复核

北京按量费用按实际生成用量结算。套餐入口的 Credits 规则独立。 [ali-beijing-fees-20261228](../SOURCES.md#ali-beijing-fees-20261228)

## 2026-12-26 复核

支持文本、图片、视频、音频输入及视频生成，分辨率 480P、720P、1080P，最长 30 秒。标准版帧率值未单独核实。 [ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/wan.json](../access/model-specs--wan.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"wan3.0-video"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "reference_to_video",
    "multi_image",
    "reference_video",
    "reference_audio",
    "first_last_frame",
    "audio_generation",
    "chinese_optimized",
    "high_quality"
  ],
  "extra.maxVideoDuration": 30,
  "extra.supportedResolutions": [
    "480P",
    "720P",
    "1080P"
  ],
  "extra.pricingNotes": "北京按输出分辨率计价，480P、720P、1080P 分别为每秒 0.30、0.60、1.20 元。输入视频时长与成功生成的视频时长相加，无输入视频时只计输出。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan3.0-video` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`serviceType`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`extra.maxVideoDuration`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`extra.supportedResolutions`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`extra.pricingNotes`→[ali-beijing-fees-20261228](../SOURCES.md#ali-beijing-fees-20261228) | [qwen-models](../SOURCES.md#qwen-models)、[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、[ali-beijing-fees-20261228](../SOURCES.md#ali-beijing-fees-20261228) | partial | `4e329cbe0f076917cd1b08cb421dfbd016697626488431a32f023f9b5559b59d` |

### compute/model-specs/wan.json

[查看配置](../../../../../compute/model-specs/wan.json) · [接入面说明](../access/model-specs--wan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/wan.json","id":"wan3.0-video"} -->
```json
{
  "spec.serviceType": [
    "video_gen"
  ],
  "spec.capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "reference_to_video",
    "multi_image",
    "reference_video",
    "reference_audio",
    "first_last_frame",
    "audio_generation",
    "high_quality"
  ],
  "spec.releasedAt": "2026-08-06",
  "spec.extra.maxVideoDuration": 30,
  "spec.extra.supportedResolutions": [
    "480P",
    "720P",
    "1080P"
  ],
  "routing.tier": "flagship",
  "routing.routingPriority": 110,
  "routing.eligibleForAgent": false,
  "routing.reasoning": {
    "supportedModes": [
      "auto"
    ],
    "defaultMode": "auto"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/wan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan3.0-video` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`spec.serviceType`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`spec.extra.maxVideoDuration`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226)、`spec.extra.supportedResolutions`→[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-wan3-0-video-20261226](../SOURCES.md#ali-wan3-0-video-20261226) | partial | `a2d78f301b63bcac0f73c534b0d3000952fa04f18aae8366cd33371f65de4c8a` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
