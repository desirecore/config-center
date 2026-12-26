# 智谱：zhipu-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/zhipu-coding.json](../../../../../compute/coding-plans/zhipu-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`anthropic-messages`。
- 端点：`https://api.z.ai/api/anthropic`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/zhipu-coding.json -->
<!-- source-config-fingerprint: e9610cb6052d404bb0efbe9693294862d5b87ce250958025508653fef41ef34c -->

## 2026-12-26 目录与源码复核（批次 152）

[ZCode 官方配置](../SOURCES.md#v152-glm-builtin)的 zai-api 模板使用同一 Anthropic 端点和 Coding Plan 凭据，内置 5.4、5.3、5.3 Flash。旧模板、Start Plan 和用户自定义列表都不能证明当前账号权限。没有取得 GLM-4.7 或 GLM-5-Turbo 的正式停服公告，未改入口与默认策略。

## 2026-12-26 批次 157

国际套餐 FAQ 明确 `https://api.z.ai/api/anthropic` 接入只可调用 GLM-5.4、GLM-5.3、GLM-5.3-Flash。国内按量与其他接入独立核对。[套餐 FAQ](../SOURCES.md#zhipu-context-review-20261226) · [套餐权益](../SOURCES.md#zhipu-coding-review-20261226)

### 本批撤下的预设

- [`glm-4.7`](../models/glm-4.7.md)
- [`glm-5-turbo`](../models/glm-5-turbo.md)
- [`glm-5.2`](../models/glm-5.2.md)

## 关联模型

- [`glm-5.4`](../models/glm-5.4.md)

- [`glm-5.3`](../models/glm-5.3.md)
- [`glm-5.3-flash`](../models/glm-5.3-flash.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "zhipu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
