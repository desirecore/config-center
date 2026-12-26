# 腾讯混元：tencent-token 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/tencent-token.json](../../../../../compute/coding-plans/tencent-token.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.lkeap.cloud.tencent.com/plan/v3`。
- 计价币种：`套餐`。
- 访问模式：`token-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/tencent-token.json -->
<!-- source-config-fingerprint: 424745b10c9a31302fe2a1dc74565b0fbb4cfc92f9c513080e0e8ef39bd3ed05 -->

## 2026-12-26 迁移

保留存量地址和 `tc-code-latest`，旧域名的账号可用性仍待实测。移出九条停服或转发的预置，并登记 GLM、MiniMax 的四个额外别名。[tx-plan-20261226](../SOURCES.md#tx-plan-20261226) · [新通用个人套餐](coding-plans--tencent-tokenhub-plan.md)

## 兼容入口

- [`tc-code-latest`](../models/tc-code-latest.md)

## 已移出预设

- [`hunyuan-2.0-instruct`](../models/hunyuan-2.0-instruct.md)
- [`hunyuan-2.0-thinking`](../models/hunyuan-2.0-thinking.md)
- [`hunyuan-t1`](../models/hunyuan-t1.md)
- [`hunyuan-turbos`](../models/hunyuan-turbos.md)
- [`glm-5.1`](../models/glm-5.1.md)
- [`glm-5`](../models/glm-5.md)
- [`minimax-m2.7`](../models/minimax-m2.7.md)
- [`minimax-m2.5`](../models/minimax-m2.5.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "tencent",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
