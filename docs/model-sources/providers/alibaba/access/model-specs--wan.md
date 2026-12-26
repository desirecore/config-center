# 阿里云百炼 / Qwen / Wan / HappyHorse：wan 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/wan.json](../../../../../compute/model-specs/wan.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/wan.json -->
<!-- source-config-fingerprint: e7cfc4042c240e01b19720210ec7fac93acfd693700903a87bcab97f1bb426c9 -->

## 2026-12-27 视频生成

[万相 2.7 文生视频](../models/wan2.7-t2v.md) 可使用已有按量异步接口。[HappyWan](../SOURCES.md#ali-happywan-v163) 需要专属业务空间域名，当前公共域名接入保持原有 Wan 3.0 和新增的万相 2.7。

## 关联模型

- [`happywan`](../models/happywan.md)
- [`happywan-prime`](../models/happywan-prime.md)
- [`wan2.7-t2v`](../models/wan2.7-t2v.md)
- [`wan3.0-video-prime`](../models/wan3.0-video-prime.md)
- [`wan3.0-video`](../models/wan3.0-video.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
