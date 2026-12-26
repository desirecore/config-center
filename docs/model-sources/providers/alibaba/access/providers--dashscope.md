# 阿里云百炼 / Qwen / Wan / HappyHorse：dashscope 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/dashscope.json](../../../../../compute/providers/dashscope.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://dashscope.aliyuncs.com/compatible-mode/v1`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/dashscope.json -->
<!-- source-config-fingerprint: 56d3f061c1b35f097bffb18211b6d614efefca64235309c5a609fc5a8087a38e -->

## 2026-12-26 接入调整

按[下线清单](../SOURCES.md#ali-model-depreciation-20261226)撤下 [Qwen3 VL Flash](../models/qwen3-vl-flash.md) 和 [Qwen Omni Turbo](../models/qwen-omni-turbo.md)，在本接入登记主 ID 和北京版本快照。其余接入没有使用 omni 服务，Qwen3.8 Omni Flash 仍以 chat、vision 接入。端点、认证和币种未改。

## 2026-12-26 批次 160 清退预设

- [`qwen-long`](../models/qwen-long.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`qwen3-vl-plus`](../models/qwen3-vl-plus.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`wan2.6-t2i`](../models/wan2.6-t2i.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`wan2.2-t2i-plus`](../models/wan2.2-t2i-plus.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`wan2.6-t2v`](../models/wan2.6-t2v.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`happyhorse-1.0-t2v`](../models/happyhorse-1.0-t2v.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`happyhorse-1.0-i2v`](../models/happyhorse-1.0-i2v.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)
- [`happyhorse-1.0-r2v`](../models/happyhorse-1.0-r2v.md) · 2027-03-01 · [官方依据](../SOURCES.md#ali-eos-v160)

## 批次 161 图像接入兼容

旧客户端的图像适配器未注册这个接入的直连协议。根预设移除 image_gen 服务声明，图像型号保留官方字段并退出旧版用途选择。见[图像回退核查](../../../../source-rechecks/2026-12-26/v161.md)。

## 2026-12-27 视频生成

[万相 2.7 文生视频](../models/wan2.7-t2v.md) 可使用已有按量异步接口。[HappyWan](../SOURCES.md#ali-happywan-v163) 需要专属业务空间域名，当前公共域名接入保持原有 Wan 3.0 和新增的万相 2.7。

## 关联模型

- [`wan2.7-t2v`](../models/wan2.7-t2v.md)
- [`qwen4-35b-a3b`](../models/qwen4-35b-a3b.md)

- [`qwen4-max`](../models/qwen4-max.md)

- [`qwen-image-3.0`](../models/qwen-image-3.0.md)
- [`qwen-image-3.0-pro`](../models/qwen-image-3.0-pro.md)
- [`qwen3.7-text-rerank`](../models/qwen3.7-text-rerank.md)
- [`qwen3.7-text-embedding-flash`](../models/qwen3.7-text-embedding-flash.md)
- [`qwen3.7-text-embedding`](../models/qwen3.7-text-embedding.md)
- [`qwen3.8-omni-flash`](../models/qwen3.8-omni-flash.md)
- [`qwen3.8-max`](../models/qwen3.8-max.md)
- [`qwen3.8-flash`](../models/qwen3.8-flash.md)
- [`qwen3.7-max`](../models/qwen3.7-max.md)
- [`qwen3.7-plus`](../models/qwen3.7-plus.md)
- [`qwen3.6-flash`](../models/qwen3.6-flash.md)
- [`qwen-vl-ocr`](../models/qwen-vl-ocr.md)
- [`text-embedding-v3`](../models/text-embedding-v3.md)
- [`text-embedding-v4`](../models/text-embedding-v4.md)
- [`qwen3-rerank`](../models/qwen3-rerank.md)
- [`cosyvoice-v2`](../models/cosyvoice-v2.md)
- [`fun-asr-realtime`](../models/fun-asr-realtime.md)
- [`wan2.7-image-pro`](../models/wan2.7-image-pro.md)
- [`wan2.7-image`](../models/wan2.7-image.md)
- [`wan2.2-t2i-flash`](../models/wan2.2-t2i-flash.md)
- [`qwen-image-2.0-pro`](../models/qwen-image-2.0-pro.md)
- [`qwen-image-2.0`](../models/qwen-image-2.0.md)
- [`wan3.0-video-prime`](../models/wan3.0-video-prime.md)
- [`wan3.0-video`](../models/wan3.0-video.md)
- [`cosyvoice-clone`](../models/cosyvoice-clone.md)
- [`qwen-mt-plus`](../models/qwen-mt-plus.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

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
