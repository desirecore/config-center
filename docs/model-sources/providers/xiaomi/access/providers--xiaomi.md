# 小米 MiMo：xiaomi 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/xiaomi.json](../../../../../compute/providers/xiaomi.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 2026-12-26 预置变更

移除已停服的 mimo-v2.5-pro，登记 mimo-v2.5-pro 与 mimo-v2.5 两个语言模型的 tombstones。2.5 语音合成与识别预置保留。[xiaomi-list-20261226](../SOURCES.md#xiaomi-list-20261226)

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.xiaomimimo.com/v1`。
- 计价币种：`CNY`。
- 访问模式：`api`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/xiaomi.json -->
<!-- source-config-fingerprint: 2bef636e4e14fd89bb71f6ab8e91b75182e4506b7f2307907ccf8d2636a923da -->

## 2026-12-26 复核

[官方下线记录](../SOURCES.md#xm-retire-review-20261226) 明确四个 MiMo V2 ID 已失效，补入本接入的 tombstones。V2.5 系列语音合成仍在 API 型号表中。

## 2026-12-26 目录与源码复核（批次 152）

两条 MiMo-X 预览代号只在[桌面邀测公告](../SOURCES.md#v152-xm-mimo-cn)中确认。[开放平台目录读取](../SOURCES.md#v152-xm-list)需凭据。仅在本接入保留邀测资格提示。V1 使用 `extra.deprecated`，候选 V2 同步关闭默认选择并保留显式请求资格，其他 MiMo 型号不变。

## 2026-12-26 批次 155

官方桌面端从邀测转为正式开放后，两个 MiMo-X 名称退出桌面介绍，未确认为开放平台请求名。旧按量预设登记 tombstones。现有 V2.6 文本模型及语音型号不变。[mimo-invite-v155](../SOURCES.md#mimo-invite-v155)、[mimo-ga-v155](../SOURCES.md#mimo-ga-v155)、[mimo-current-v155](../SOURCES.md#mimo-current-v155)

## 关联模型

- [`mimo-v2.6-pro`](../models/mimo-v2.6-pro.md)
- [`mimo-v2.6-flash`](../models/mimo-v2.6-flash.md)
- [`mimo-v2.6-pro-ultraspeed`](../models/mimo-v2.6-pro-ultraspeed.md)
- [`mimo-v2.5-tts`](../models/mimo-v2.5-tts.md)
- [`mimo-v2.5-asr`](../models/mimo-v2.5-asr.md)
- [`mimo-v2.5-tts-voicedesign`](../models/mimo-v2.5-tts-voicedesign.md)
- [`mimo-v2.5-tts-voiceclone`](../models/mimo-v2.5-tts-voiceclone.md)

## 本次撤下的预设

- [`mimo-x-flash-preview`](../models/mimo-x-flash-preview.md)
- [`mimo-x-pro-preview`](../models/mimo-x-pro-preview.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xiaomi",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
