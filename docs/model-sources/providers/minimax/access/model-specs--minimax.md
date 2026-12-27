# MiniMax：minimax 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/minimax.json](../../../../../compute/model-specs/minimax.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/minimax.json -->
<!-- source-config-fingerprint: b0689e03103d84a7e1500bb217a8725b9f7a22c49eee523ba0681f45144fb7da -->

## 2026-12-27 视频生成

[MiniMax 视频 V2](../SOURCES.md#mm-video-v163) 的 H3 Highspeed、Lite 与既有 H3 和 H3 Max 一起只登记共享规格，旧版视频接口继续使用 Hailuo。

## 2026-12-27 图片生成

[H3 Image 标准版](../models/minimax-h3-image.md) 只登记文生图规格。旧版图片直连和套餐均不添加新型号。

## 2026-12-28 参考图编辑

[H3 Image 标准版](../models/minimax-h3-image.md) 增加原厂参考图编辑能力。共享规格不决定接入是否开放。旧图片接口和套餐的型号清单保持不变。

## 关联模型

- [`MiniMax-H3-Image`](../models/minimax-h3-image.md)
- [`MiniMax-H3-Highspeed`](../models/minimax-h3-highspeed.md)
- [`MiniMax-H3-Lite`](../models/minimax-h3-lite.md)
- [`MiniMax-M4-Highspeed`](../models/minimax-m4-highspeed.md)
- [`MiniMax-Internal-Model`](../models/minimax-internal-model.md)
- [`MiniMax-M4`](../models/minimax-m4.md)

- [`MiniMax-M3.1-Flash`](../models/minimax-m3.1-flash.md)

- [`MiniMax-H3-Max`](../models/minimax-h3-max.md)
- [`MiniMax-H3`](../models/minimax-h3.md)
- [`MiniMax-M3.1-Flash-Preview`](../models/minimax-m3.1-flash-preview.md)
- [`MiniMax-M3`](../models/minimax-m3.md)
- [`MiniMax-M2.7`](../models/minimax-m2.7.md)
- [`MiniMax-M2.5`](../models/minimax-m2.5.md)
- [`MiniMax-M2`](../models/minimax-m2.md)
- [`MiniMax-M2.7-highspeed`](../models/minimax-m2.7-highspeed.md)
- [`MiniMax-M2.5-highspeed`](../models/minimax-m2.5-highspeed.md)
- [`MiniMax-M2.1`](../models/minimax-m2.1.md)
- [`MiniMax-M2.1-highspeed`](../models/minimax-m2.1-highspeed.md)
- [`M2-her`](../models/m2-her.md)
- [`MiniMax-Text-01`](../models/minimax-text-01.md)
- [`image-01`](../models/image-01.md)
- [`image-01-live`](../models/image-01-live.md)
- [`speech-2.8-hd`](../models/speech-2.8-hd.md)
- [`speech-2.8-turbo`](../models/speech-2.8-turbo.md)
- [`speech-2.6-hd`](../models/speech-2.6-hd.md)
- [`speech-2.6-turbo`](../models/speech-2.6-turbo.md)
- [`speech-02-hd`](../models/speech-02-hd.md)
- [`speech-02-turbo`](../models/speech-02-turbo.md)
- [`MiniMax-Hailuo-2.3`](../models/minimax-hailuo-2.3.md)
- [`MiniMax-Hailuo-2.3-Fast`](../models/minimax-hailuo-2.3-fast.md)
- [`T2V-01-Director`](../models/t2v-01-director.md)
- [`MiniMax-Hailuo-02`](../models/minimax-hailuo-02.md)
- [`S2V-01`](../models/s2v-01.md)
- [`music-2.6`](../models/music-2.6.md)
- [`music-2.5+`](../models/music-2.5--da64d60f.md)
- [`music-2.5`](../models/music-2.5.md)
- [`music-cover`](../models/music-cover.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
