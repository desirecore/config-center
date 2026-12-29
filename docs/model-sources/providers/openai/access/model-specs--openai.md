# OpenAI：openai 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/openai.json](../../../../../compute/model-specs/openai.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/openai.json -->
<!-- source-config-fingerprint: 518cc94b2423661556b4b4bd53a68aaf967c51a1c610a1fa8cef7ecb3822abc3 -->

## 2026-12-26 批次 155

对应直连接入已撤下，旧规格按精确标识保留，未将其他供应商的同名服务判定为退役。[原厂公告](../SOURCES.md#o-deprecations-v151)

## 2026-12-29 批次 169

已移除 `gpt-reserve` 的共享规格和精确匹配。 [历史来源](../models/gpt-reserve.md)

## 关联模型

- [`gpt-6.2-cyber`](../models/gpt-6.2-cyber.md)
- [`gpt-live-1.2`](../models/gpt-live-1.2.md)
- [`gpt-6.3-astra`](../models/gpt-6.3-astra.md)

- [`gpt-6.2-astra`](../models/gpt-6.2-astra.md)

- [`gpt-6.2-sol`](../models/gpt-6.2-sol.md)

- [`gpt-image-2.6-sunburst`](../models/gpt-image-2.6-sunburst.md)

- [`gpt-image-2.6-flare`](../models/gpt-image-2.6-flare.md)

- [`gpt-6.1-terra`](../models/gpt-6.1-terra.md)

- [`gpt-6.1-sol`](../models/gpt-6.1-sol.md)
- [`gpt-image-2.5-sunburst`](../models/gpt-image-2.5-sunburst.md)
- [`gpt-image-2.5-flare`](../models/gpt-image-2.5-flare.md)
- [`gpt-6-sol`](../models/gpt-6-sol.md)
- [`gpt-6-luna`](../models/gpt-6-luna.md)
- [`gpt-6-astra`](../models/gpt-6-astra.md)
- [`gpt-image-2`](../models/gpt-image-2.md)
- [`gpt-5.5`](../models/gpt-5.5.md)
- [`gpt-5.4`](../models/gpt-5.4.md)
- [`gpt-5.2`](../models/gpt-5.2.md)
- [`gpt-5.1`](../models/gpt-5.1.md)
- [`gpt-5`](../models/gpt-5.md)
- [`gpt-5-mini`](../models/gpt-5-mini.md)
- [`gpt-5-nano`](../models/gpt-5-nano.md)
- [`gpt-4.1`](../models/gpt-4.1.md)
- [`gpt-4o`](../models/gpt-4o.md)
- [`gpt-4o-mini`](../models/gpt-4o-mini.md)
- [`o3`](../models/o3.md)
- [`o3-mini`](../models/o3-mini.md)
- [`o4-mini`](../models/o4-mini.md)
- [`gpt-5.2-pro`](../models/gpt-5.2-pro.md)
- [`gpt-5-pro`](../models/gpt-5-pro.md)
- [`gpt-4.1-mini`](../models/gpt-4.1-mini.md)
- [`gpt-4.1-nano`](../models/gpt-4.1-nano.md)
- [`text-embedding-3-small`](../models/text-embedding-3-small.md)
- [`text-embedding-3-large`](../models/text-embedding-3-large.md)
- [`tts-1`](../models/tts-1.md)
- [`tts-1-hd`](../models/tts-1-hd.md)
- [`gpt-transcribe`](../models/gpt-transcribe.md)
- [`whisper-1`](../models/whisper-1.md)
- [`whisper-large-v3`](../models/whisper-large-v3.md)
- [`o3-pro`](../models/o3-pro.md)
- [`dall-e-3`](../models/dall-e-3.md)
- [`gpt-4o-realtime`](../models/gpt-4o-realtime.md)
- [`gpt-4o-realtime-preview`](../models/gpt-4o-realtime-preview.md)
- [`gpt-oss-120b`](../models/gpt-oss-120b.md)
- [`gpt-5.6-sol`](../models/gpt-5.6-sol.md)
- [`gpt-5.6-sol-pro`](../models/gpt-5.6-sol-pro.md)
- [`gpt-5.6-terra`](../models/gpt-5.6-terra.md)
- [`gpt-5.6-terra-pro`](../models/gpt-5.6-terra-pro.md)
- [`gpt-5.6-luna`](../models/gpt-5.6-luna.md)
- [`gpt-5.6-luna-pro`](../models/gpt-5.6-luna-pro.md)
- [`gpt-5.4-mini`](../models/gpt-5.4-mini.md)
- [`gpt-5.3-codex-spark`](../models/gpt-5.3-codex-spark.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
