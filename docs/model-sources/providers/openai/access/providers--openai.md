# OpenAI：openai 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/openai.json](../../../../../compute/providers/openai.json)
- 2026-10-03 首次登记，2026-12-26 复核官方停服表和直连名单。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.openai.com/v1`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/openai.json -->
<!-- source-config-fingerprint: bc2e4a6b40028d9e0fed55950b335485bf35f5b6053b6f34080f8d4f2d0c983e -->

## 2026-12-26 批次 155

按原厂停服计划，TTS-1 系列将于 2027-01-06 停服，GPT-4.1、GPT-4o 及各自 mini 版将于 2027-01-14 停服。撤下六个原厂预设和相应快照，移除该入口的 tts 服务声明。未将原有语音请求改发至 Realtime，未修改订阅、其他供应商或默认映射。 [原厂公告](../SOURCES.md#o-deprecations-v151)

### 本批撤下的原厂预设

- [`tts-1`](../models/tts-1.md)
- [`tts-1-hd`](../models/tts-1-hd.md)
- [`gpt-4.1`](../models/gpt-4.1.md)
- [`gpt-4.1-mini`](../models/gpt-4.1-mini.md)
- [`gpt-4o`](../models/gpt-4o.md)
- [`gpt-4o-mini`](../models/gpt-4o-mini.md)

## 2026-12-26 批次 160 清退预设

- [`gpt-5.4-nano`](../models/gpt-5.4-nano.md) · 2027-04-01 · [官方依据](../SOURCES.md#openai-eos-v160)
- [`gpt-image-2`](../models/gpt-image-2.md) · 2027-02-10 · [官方依据](../SOURCES.md#openai-eos-v160)
- [`gpt-5.1`](../models/gpt-5.1.md) · 2027-04-01 · [官方依据](../SOURCES.md#openai-eos-v160)
- [`whisper-1`](../models/whisper-1.md) · 2027-02-26 · [官方依据](../SOURCES.md#openai-eos-v160)

## 批次 161 图像接入兼容

旧客户端的图像适配器未注册这个接入的直连协议。根预设移除 image_gen 服务声明，图像型号保留官方字段并退出旧版用途选择。见[图像回退核查](../../../../source-rechecks/2026-12-26/v161.md)。

## 关联模型

- [`gpt-6.3-astra`](../models/gpt-6.3-astra.md)

- [`gpt-6.2-astra`](../models/gpt-6.2-astra.md)

- [`gpt-6.2-sol`](../models/gpt-6.2-sol.md)

- [`gpt-6.1-terra`](../models/gpt-6.1-terra.md)

- [`gpt-6.1-sol`](../models/gpt-6.1-sol.md)
- [`gpt-image-2.5-sunburst`](../models/gpt-image-2.5-sunburst.md)
- [`gpt-image-2.5-flare`](../models/gpt-image-2.5-flare.md)
- [`gpt-6-sol`](../models/gpt-6-sol.md)
- [`gpt-6-luna`](../models/gpt-6-luna.md)
- [`gpt-6-astra`](../models/gpt-6-astra.md)
- [`gpt-5.5`](../models/gpt-5.5.md)
- [`gpt-5.5-pro`](../models/gpt-5.5-pro.md)
- [`gpt-5.4`](../models/gpt-5.4.md)
- [`gpt-5.4-pro`](../models/gpt-5.4-pro.md)
- [`gpt-5.4-mini`](../models/gpt-5.4-mini.md)
- [`gpt-realtime-2.1`](../models/gpt-realtime-2.1.md)
- [`gpt-realtime-2.1-mini`](../models/gpt-realtime-2.1-mini.md)
- [`gpt-realtime-translate`](../models/gpt-realtime-translate.md)
- [`gpt-5.2`](../models/gpt-5.2.md)
- [`gpt-5.2-pro`](../models/gpt-5.2-pro.md)
- [`text-embedding-3-small`](../models/text-embedding-3-small.md)
- [`text-embedding-3-large`](../models/text-embedding-3-large.md)
- [`gpt-transcribe`](../models/gpt-transcribe.md)

## 2026-12-11 API 停服

OpenAI API 公告列出 GPT-5、GPT-5 mini、GPT-5 nano、GPT-5 pro、o3、o3-pro 及六个日期快照于 2026-12-11 停服。本接入移除六条原预置，并将十二个官方 ID 写入 tombstones。历史参数仍在单模型文件里。[openai-api-retirements-20261212](../SOURCES.md#openai-api-retirements-20261212)

## 2026-12-26 批次 150

移出 [`gpt-4.1-nano`](../models/gpt-4.1-nano.md)、[`o3-mini`](../models/o3-mini.md)、[`o4-mini`](../models/o4-mini.md)。原厂 API 停服表列明其与三个日期快照均已于 10 月 23 日停止服务。仅在此入口登记六个 tombstones。未改变端点、协议和币种。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
