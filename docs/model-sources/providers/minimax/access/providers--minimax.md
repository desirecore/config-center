# MiniMax：minimax 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/minimax.json](../../../../../compute/providers/minimax.json)
- 核验日期：2026-10-03；2026-10-18 移除官网已下线的 MiniMax-M2.1、MiniMax-M2.1-highspeed、MiniMax-M2、M2-her 并写入 `tombstones`（依据 [minimax-model-list](../SOURCES.md#minimax-model-list)），端点与协议未变。
- 接入类别：`providers`。

## 2026-12-26 预置变更

国内按量入口新增 M4 高速版。M2.5、M2.7 及各自高速版已停服，Music-2.5 和 Music-2.5+ 也在下线表中。移除这些预置并登记历史名称与官网大小写，保留仍向存量用户开放的 music-2.6 和 music-cover。[minimax-faq-20261226](../SOURCES.md#minimax-faq-20261226)

## 平台配置快照

- API 协议：`anthropic-messages`。
- 端点：`https://api.minimaxi.com/anthropic`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/minimax.json -->
<!-- source-config-fingerprint: 547738ad38920e6ef27942816bc1b00456fe6255ab26e1fb3fbc7214f82efa6a -->

## 关联模型

- [`MiniMax-M4-Highspeed`](../models/minimax-m4-highspeed.md)
- [`MiniMax-M4`](../models/minimax-m4.md)

- [`MiniMax-M3.1-Flash`](../models/minimax-m3.1-flash.md)

- [`MiniMax-M3`](../models/minimax-m3.md)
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
- [`music-cover`](../models/music-cover.md)

此前已在 `tombstones` 中的型号：`MiniMax-Text-01`、`MiniMax-M2.1`、`MiniMax-M2.1-highspeed`、`MiniMax-M2`、`M2-her`；它们的共享规格仍在 [compute/model-specs/minimax.json](model-specs--minimax.md) 记录。

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
