# 可灵：kling 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/kling.json](../../../../../compute/model-specs/kling.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/kling.json -->
<!-- source-config-fingerprint: 9279b6f0a7e127c60938487426329d8d0762092f431f2dbfc6fa917e02ec0949 -->

## 2026-12-26 批次 152

视频 2.0 采用 Master 标识。旧的图像短名与拼接的 PRO 模式键只作历史识别，清退对应的视频预置。剩余视频调用仍需独立适配。

## 关联模型

- [`kling-3.0-turbo`](../models/kling-3.0-turbo.md)
- [`kling-v3`](../models/kling-v3.md)
- [`kling-v2-5-turbo`](../models/kling-v2-5-turbo.md)
- [`kling-v2-5-turbo-pro`](../models/kling-v2-5-turbo-pro.md)
- [`kling-v2`](../models/kling-v2.md)
- [`kling-v2-master`](../models/kling-v2-master.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "kling",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
