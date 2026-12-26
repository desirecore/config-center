# 可灵：kling 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/kling.json](../../../../../compute/providers/kling.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`kling-task-api`。
- 端点：`https://api.klingai.com/v1`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/kling.json -->
<!-- source-config-fingerprint: 8c3fc20b930a1f17ff4097b5194f924f9d209aef340c08d46866086e432103b7 -->

## 2026-12-26 批次 152

视频 2.0 采用 Master 标识。旧的图像短名与拼接的 PRO 模式键只作历史识别，清退对应的视频预置。剩余视频调用仍需独立适配。

## 关联模型

- [`kling-v3`](../models/kling-v3.md)
- [`kling-v2-5-turbo`](../models/kling-v2-5-turbo.md)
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
