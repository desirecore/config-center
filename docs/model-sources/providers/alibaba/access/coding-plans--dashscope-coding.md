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
<!-- source-config-fingerprint: 376b6f3c152eda5d0c97d5e2b99ed7110b41f6a5e35eab47bbb3c3cba8d0c934 -->

## 2026-12-26 首轮名单复核（批次 151）

[Coding Plan 概述](../SOURCES.md#ali-coding-plan-20261226) 与 [套餐 FAQ](../SOURCES.md#ali-coding-plan-faq-20261226) 列出 Qwen3.7 Plus、Qwen3.6 Plus、Qwen3.5 Plus、Kimi K2.5、GLM-5 和 MiniMax M2.5。FAQ 单列的思维链预算与上下文窗口按不同含义记录。

旧预设中的 `qwen3-coder-plus`、`qwen3-coder-next`、`qwen3-max-2026-01-23` 和 `glm-4.7` 未见于本轮套餐表。当时尚未读取完整模型目录，保留了原记录。本轮补充结果见下文。

## 2026-12-26 目录与源码复核（批次 152）

[套餐清单](../SOURCES.md#v152-ali-coding-plan) 限定了六个精确版本。[同端点模型目录](../SOURCES.md#v152-ali-c-list) 两次 GET 响应一致，均有 6 个完整 ID 且 hasMore=false。保留这六条并为移除的四条旧标识登记本入口的 tombstones。未使用 [Qwen Code 静态窗口](../SOURCES.md#v152-ali-preset) 推定当前套餐上限。没有改动 Token Plan 或原厂按量权限。

### 本次移出通用预设的历史项

- [`glm-4.7`](../models/glm-4.7.md)
- [`qwen3-coder-next`](../models/qwen3-coder-next.md)
- [`qwen3-coder-plus`](../models/qwen3-coder-plus.md)
- [`qwen3-max-2026-01-23`](../models/qwen3-max-2026-01-23.md)

## 关联模型

- [`qwen3.7-plus`](../models/qwen3.7-plus.md)
- [`qwen3.6-plus`](../models/qwen3.6-plus.md)
- [`qwen3.5-plus`](../models/qwen3.5-plus.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)
- [`glm-5`](../models/glm-5.md)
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
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
