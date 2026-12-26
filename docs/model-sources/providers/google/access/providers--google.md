# Google Gemini：google 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/google.json](../../../../../compute/providers/google.json)
- 首次核验于 2026-10-03，2026-12-26 复核直连模型、协议与转发记录。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`google-generative-ai`。
- 端点：`https://generativelanguage.googleapis.com/v1beta`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/google.json -->
<!-- source-config-fingerprint: 65a953ce3a12e1460c565f5e56d60ff7aba68110a48aa07fbcf47c39165f5486 -->

## 2026-12-26 批次 151

[text-embedding-005](../models/text-embedding-005.md) 的官方调用位于 Google Cloud 的区域预测接口，移出本入口。保留 Gemini Embedding 2。[Gemini 3.1 Flash-Lite 正式版](../models/gemini-3.1-flash-lite.md) 使用独立精确规格。

## 关联模型

- [`gemini-3.6-flash`](../models/gemini-3.6-flash.md)

- [`gemini-helium`](../models/gemini-helium.md)
- [`gemini-4-neon`](../models/gemini-4-neon.md)

- [`gemini-4-hydrogen`](../models/gemini-4-hydrogen.md)

- [`gemini-4-carbon`](../models/gemini-4-carbon.md)

- [`gemini-embedding-2`](../models/gemini-embedding-2.md)
- [`gemini-3.8-flash`](../models/gemini-3.8-flash.md)
- [`gemini-3.7-flash`](../models/gemini-3.7-flash.md)
- [`gemini-3.5-flash-lite`](../models/gemini-3.5-flash-lite.md)
- [`gemini-3.5-flash`](../models/gemini-3.5-flash.md)
- [`gemini-3.1-flash-lite`](../models/gemini-3.1-flash-lite.md)
- [`gemini-3.1-pro-preview`](../models/gemini-3.1-pro-preview.md)
- [`gemini-3-flash-preview`](../models/gemini-3-flash-preview.md)

## 2026-12-01 Google API 转发

Google 将 Gemini 2.5 Pro 和 Gemini 2.5 Flash 分别转发至 Gemini 3.8 Flash 和 Gemini 3.5 Flash-Lite。两个后继已在本接入预置；旧 ID 移出预置并登记 tombstones。Gemini 4 Argon 的转发公告自 2026-12-15 生效，本批保留其直连。Carbon 与 Argon 的新费率于 2026-12-01 生效。[google-changelog-20261212](../SOURCES.md#google-changelog-20261212)

## 2026-12-26 直连复核

2026 年 12 月 15 日起，新项目不能再调用 [`gemini-4-argon`](../models/gemini-4-argon.md)，老项目请求转入 [`gemini-4-carbon`](../models/gemini-4-carbon.md) 并按 Carbon 计费。移除旧预置并登记 tombstone。为沿用旧项目的实际路由，Google 首个对话选项改为 Carbon。[`gemini-helium`](../models/gemini-helium.md) 追加为手动选项。Live、Duplex、Decision 和 Lyria 仅登记规格，现有对话适配器未验收这些协议。[google-changelog-20261226](../SOURCES.md#google-changelog-20261226) [google-deprecations-20261226](../SOURCES.md#google-deprecations-20261226)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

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
