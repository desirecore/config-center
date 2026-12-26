# 无问芯穹：infini-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/infini-coding.json](../../../../../compute/coding-plans/infini-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 保留的历史平台配置

- API 协议：`openai-completions`。
- 端点：`https://cloud.infini-ai.com/maas/coding/v1`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/infini-coding.json -->
<!-- source-config-fingerprint: 763f4c66f9cde42cac44ec0fd552ff51d3197bc96e4e3401d16694e82d947a7d -->

## 2026-12-26 批次 155

清空此个人套餐预设的服务和型号，`deepseek-v3` 登记为 tombstone。[退役规则](../../../../../catalog/v2/retirements.json)仅匹配受管的 `provider-infini-coding-001` 和 `cloud.infini-ai.com/maas/coding/v1` 路径。公告按北京时间折算到 UTC。保留原凭据，不迁往普通 `/maas/v1`，不影响自定义供应商。 [infini-sunset-v155](../SOURCES.md#infini-sunset-v155)、[infini-portal-v155](../SOURCES.md#infini-portal-v155)、[infini-general-v155](../SOURCES.md#infini-general-v155)、[infini-public-models-v152](../SOURCES.md#infini-public-models-v152)

## 历史关联模型

- [`deepseek-v3`](../models/deepseek-v3.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "infini",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
