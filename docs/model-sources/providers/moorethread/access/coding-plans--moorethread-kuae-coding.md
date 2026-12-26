# 摩尔线程夸娥云 Coding Plan

[供应商索引](../README.md) · [官方配置指南](../SOURCES.md#mt-svc-v152) · [套餐配置](../../../../../compute/coding-plans/moorethread-kuae-coding.json)

2026-12-26 核对 OpenCode 的 OpenAI 兼容入口 `https://coding-plan-endpoint.kuaecloud.net/v1`。本预设使用独立的提供方 ID 和密钥引用，默认关闭。用户在夸娥云获取套餐 Key 后自行启用，旧入口的凭据不参与迁移。

- 当前预设为 [GLM-4.7](../models/glm-4.7.md)。每五小时的使用量按套餐动态限制，实际权限和额度由账号决定。
- 未认证的模型列表返回 404，官方使用方法为显式配置。没有发起模型请求。

<!-- source-config: compute/coding-plans/moorethread-kuae-coding.json -->
<!-- source-config-fingerprint: e9c47c11fb794d8304836c021fa630b7a3b37027df7fd51d183fc4e9df40442a -->

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moorethread",
  "sourceCatalog": "../SOURCES.md",
  "checkedAt": "2026-12-26"
}
```
<!-- source-metadata:end -->
