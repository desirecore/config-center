# 阿里云百炼 / Qwen / Wan / HappyHorse：dashscope-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/dashscope-coding.json](../../../../../compute/coding-plans/dashscope-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://coding.dashscope.aliyuncs.com/v1`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/dashscope-coding.json -->
<!-- source-config-fingerprint: b61da7cd6059c8fb0c92352a6c21d6f25e0a3dba202be1ca4d41d1633c8d0d29 -->

## 2026-12-26 套餐名单复核

[Coding Plan 概述](../SOURCES.md#ali-coding-plan-20261226) 与 [套餐 FAQ](../SOURCES.md#ali-coding-plan-faq-20261226) 列出 Qwen3.7 Plus、Qwen3.6 Plus、Qwen3.5 Plus、Kimi K2.5、GLM-5 和 MiniMax M2.5。FAQ 单列的思维链预算与上下文窗口按不同含义记录。

旧预设中的 `qwen3-coder-plus`、`qwen3-coder-next`、`qwen3-max-2026-01-23` 和 `glm-4.7` 未见于本轮套餐表。本轮未取得这些 ID 的套餐下线日期，保留原记录，需核实存量账号权限。既有凭据和接入地址未改。

## 关联模型

- [`qwen3.7-plus`](../models/qwen3.7-plus.md)
- [`qwen3.6-plus`](../models/qwen3.6-plus.md)
- [`qwen3.5-plus`](../models/qwen3.5-plus.md)
- [`qwen3-coder-plus`](../models/qwen3-coder-plus.md)
- [`qwen3-coder-next`](../models/qwen3-coder-next.md)
- [`qwen3-max-2026-01-23`](../models/qwen3-max-2026-01-23.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)
- [`glm-5`](../models/glm-5.md)
- [`glm-4.7`](../models/glm-4.7.md)
- [`MiniMax-M2.5`](../models/minimax-m2.5.md)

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
