# 摩尔线程：moorethread-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/moorethread-coding.json](../../../../../compute/coding-plans/moorethread-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.mthreads.com/v1`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/moorethread-coding.json -->
<!-- source-config-fingerprint: 574c418fc8c3570934e6f9bd84ddba874d2f97e136398120b29023d6c99ed454 -->

## 2026-12-26 批次 155

旧地址 `https://api.mthreads.com/v1` 与 [夸娥云独立入口](coding-plans--moorethread-kuae-coding.md)分开。既有 `mt-coder` 仅保留兼容，V1 用弃用提示隐藏，V2 不参与常规选择和自动路由。两端均不新增固定预算或价格，未向其他主机转移密钥。显式指定这一旧标识仍可能发出请求。 [mt-offers-v155](../SOURCES.md#mt-offers-v155)、[mt-portal-v155](../SOURCES.md#mt-portal-v155)、[mt-svc-v152](../SOURCES.md#mt-svc-v152)、[mt-legacy-console-v155](../SOURCES.md#mt-legacy-console-v155)、[mt-public-models-v152](../SOURCES.md#mt-public-models-v152)

## 2026-12-26 批次 156

旧套餐已无预设型号或服务。仅在该入口登记 `mt-coder` 清退标识，不停用自定义连接，不迁移密钥。[夸娥云 GLM-4.7](../models/glm-4.7.md)保持独立。尚无原厂停服公告，记录为本仓移除。

## 历史模型

- [`mt-coder`](../models/mt-coder.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moorethread",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
