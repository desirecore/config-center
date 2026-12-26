# 快手 StreamLake Coding：kwai-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/kwai-coding.json](../../../../../compute/coding-plans/kwai-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 保留的历史平台配置

- API 协议：`openai-completions`。
- 端点：`https://wanqing.streamlakeapi.com/api/gateway/coding/v1`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/kwai-coding.json -->
<!-- source-config-fingerprint: a811e05943e2e3b348213e37e9906ee17d1346f7dcc7d3af790d179648661845 -->

## 2026-12-26 批次 155

该入口曾用 `kwai-coder` 作为本地兼容名。清空其型号和服务，按受管入口登记旧键、KAT-Coder 及六个已下线版本的公开名称与小写形式。保留原地址及凭据边界，未对自选模型设置整个网关的退役规则。不能从本批证据推定国内网关关停日期或国际套餐状态。 [kwai-models-v155](../SOURCES.md#kwai-models-v155)、[kwai-pricing-v155](../SOURCES.md#kwai-pricing-v155)、[kwai-contract-v155](../SOURCES.md#kwai-contract-v155)、[kwai-code-v152](../SOURCES.md#kwai-code-v152)、[kwai-current-v152](../SOURCES.md#kwai-current-v152)

## 历史关联模型

- [`kwai-coder`](../models/kwai-coder.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "kwai",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
