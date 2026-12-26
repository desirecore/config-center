# 阿里云百炼 / Qwen / Wan / HappyHorse：dashscope-token-plan 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/dashscope-token-plan.json](../../../../../compute/coding-plans/dashscope-token-plan.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`。
- 计价币种：`套餐`。
- 访问模式：`token-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->
<!-- source-config-fingerprint: a4517035e94ede2f49888aad4d5468d72dfb9c59dd035f4ecd6ade1700545815 -->

## 2026-12-26 套餐名单复核

[团队版](../SOURCES.md#ali-token-plan-team-overview-20261226) 列出 `qwen3.6-plus`、`kimi-k2.5`、`glm-5`、`MiniMax-M2.5`，本次读取的[个人版](../SOURCES.md#ali-token-plan-personal-overview-20261226) 未列出这四款。应以实际订阅权限为准。两个名单均未列出 `glm-4.7`，缺少明确的套餐下线日期，暂留原记录。套餐窗口、单次输出、工具与账号可用性均需独立核实。

## 2026-12-26 批次 155

更正上轮暂留结论。按北京 Token Plan 的完整支持清单和接口校验要求，移除从 Coding Plan 继承的 `glm-4.7` 预设，按本入口登记 tombstone。保留现有端点和密钥归属，无跨套餐迁移。[ali-plan-validation-v155](../SOURCES.md#ali-plan-validation-v155)、[ali-plan-personal-v155](../SOURCES.md#ali-plan-personal-v155)、[ali-plan-team-v155](../SOURCES.md#ali-plan-team-v155)、[ali-extension-split-v155](../SOURCES.md#ali-extension-split-v155)

## 2026-12-27 视频入口

[套餐专属视频文档](../SOURCES.md#ali-plan-video-v163) 列出 `happywan`、`wan3.0-video`、`happyhorse-1.1-t2v`、`happyhorse-1.1-i2v`、`happyhorse-1.1-r2v`。该清单未列出优速版。视频提交与查询均需使用套餐凭据和 `https://token-plan.cn-beijing.maas.aliyuncs.com/api/v1`，分别访问 `/services/aigc/video-generation/video-synthesis` 和 `/tasks/{task_id}`。

当前套餐预设面向聊天协议。只有实现专属视频请求与查询的客户端才可使用上述型号，旧版预设继续关闭视频服务，避免误发至聊天路径或切换为按量付费。

## 关联模型

- [`deepseek-v4.1-flash-1214`](../models/deepseek-v4.1-flash-1214.md)
- [`glm-5.4`](../models/glm-5.4.md)
- [`qwen4-35b-a3b`](../models/qwen4-35b-a3b.md)
- [`qwen4-max`](../models/qwen4-max.md)

- [`deepseek-v4.1-flash`](../models/deepseek-v4.1-flash.md)
- [`wan2.7-image-pro`](../models/wan2.7-image-pro.md)
- [`wan2.7-image`](../models/wan2.7-image.md)
- [`qwen-image-3.0-pro`](../models/qwen-image-3.0-pro.md)
- [`happyhorse-1.1-t2v`](../models/happyhorse-1.1-t2v.md)
- [`happyhorse-1.1-r2v`](../models/happyhorse-1.1-r2v.md)
- [`happyhorse-1.1-i2v`](../models/happyhorse-1.1-i2v.md)
- [`glm-5.3`](../models/glm-5.3.md)
- [`glm-5.2`](../models/glm-5.2.md)
- [`deepseek-v4-pro-0813`](../models/deepseek-v4-pro-0813.md)
- [`deepseek-v4-pro`](../models/deepseek-v4-pro.md)
- [`deepseek-v4-flash-0731`](../models/deepseek-v4-flash-0731.md)
- [`qwen3.8-max`](../models/qwen3.8-max.md)
- [`qwen3.8-flash`](../models/qwen3.8-flash.md)
- [`qwen3.7-max`](../models/qwen3.7-max.md)
- [`qwen3.7-plus`](../models/qwen3.7-plus.md)
- [`qwen3.6-plus`](../models/qwen3.6-plus.md)
- [`qwen3.6-flash`](../models/qwen3.6-flash.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)
- [`glm-5`](../models/glm-5.md)
- [`MiniMax-M2.5`](../models/minimax-m2.5.md)

## 本次撤下的预设

- [`glm-4.7`](../models/glm-4.7.md)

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
