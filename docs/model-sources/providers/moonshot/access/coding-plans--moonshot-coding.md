# 月之暗面 Kimi：moonshot-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/moonshot-coding.json](../../../../../compute/coding-plans/moonshot-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.kimi.com/coding/v1`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/moonshot-coding.json -->
<!-- source-config-fingerprint: 922fec7b442401697bd8c9bf35a4e9408768ad12a099e347b7bd012a7f80b161 -->

## 关联模型

- [`k3.2-flash`](../models/k3.2-flash.md)
- [`k3.1-pro`](../models/k3.1-pro.md)

- [`k3.1-pro-highspeed`](../models/k3.1-pro-highspeed.md)

- [`kimi-for-coding`](../models/kimi-for-coding.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moonshot",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
