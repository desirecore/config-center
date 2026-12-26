# MiniMax：minimax-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/minimax-coding.json](../../../../../compute/coding-plans/minimax-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 2026-12-26 预置变更

M2.5 和 M2.7 系列旧名已转发到 M3.1 Flash。套餐移除重复的两条 M2.7 预置并登记两个系列的四个旧 ID。没有独立高速版，服务列表同步移除 fast。M4 高速版仅按量开放。[minimax-faq-20261226](../SOURCES.md#minimax-faq-20261226)

## 平台配置快照

- API 协议：`anthropic-messages`。
- 端点：`https://api.minimaxi.com/anthropic`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/minimax-coding.json -->
<!-- source-config-fingerprint: 2f44b7270a4eea592865f5eac682b79989be2673400ba3436e6216e0aae7a390 -->

## 2026-10-28 型号更新

M Plan 官网列出 M3.1 Flash 正式版并确认 Preview 下线。当前预置改用正式 ID；tombstones 增加 MiniMax-M3.1-Flash-Preview，端点、协议与其他存量模型保持原值，其他条目的既有核验边界不变。

## 2026-11-02 语音合成

`speech-2.8-hd`、`speech-2.8-turbo` 解除未适配标记，走媒体地址上的 `t2a_v2`。[minimax-mplan-faq](../SOURCES.md#minimax-mplan-faq) 说订阅 Key 与按量 Key 不能混用，有按量价格的 API 端点扣减套餐额度，没有单独写明该接口；订阅 Key 能否调用待账号实测。

## 关联模型

- [`MiniMax-M4`](../models/minimax-m4.md)

- [`MiniMax-M3.1-Flash`](../models/minimax-m3.1-flash.md)

- [`MiniMax-M3`](../models/minimax-m3.md)
- [`speech-2.8-hd`](../models/speech-2.8-hd.md)
- [`speech-2.8-turbo`](../models/speech-2.8-turbo.md)
- [`image-01`](../models/image-01.md)
- [`image-01-live`](../models/image-01-live.md)
- [`MiniMax-Hailuo-2.3`](../models/minimax-hailuo-2.3.md)
- [`MiniMax-Hailuo-2.3-Fast`](../models/minimax-hailuo-2.3-fast.md)
- [`music-2.6`](../models/music-2.6.md)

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
