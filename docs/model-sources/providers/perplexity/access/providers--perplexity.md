# Perplexity：perplexity 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/perplexity.json](../../../../../compute/providers/perplexity.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.perplexity.ai`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/perplexity.json -->
<!-- source-config-fingerprint: 2e86809aa786094beabf698af599985f4ffcd34fec8f78c33c29ae9968081397 -->

## 2026-12-26 批次 151

[官方迁移文档](../SOURCES.md#p-mark-v151) 说明同步和流式 Chat Completions 仍可提交，按型号逐步改写到 Agent API。保留旧地址，不向 Agent API 发送 Sonar ID。移除三项预设的旧 token 和请求报价，未确认的费用不视为零。

## 2026-12-26 批次 152

[公开 OpenAPI](../SOURCES.md#p-openapi-v152) 定义了三条 Chat 标识和请求字段的校验范围。三条旧接入各自保留本仓既有预算，不再从共享规格给其他入口补全这些数字。实际账号限额仍需确认。

## 2026-12-26 批次 154

按[兼容接入说明](../SOURCES.md#p-chat-ids-v154)保留三个 Chat ID。联网和引用能力仅说明服务端检索。Sonar Pro 的多步推理与高级搜索模式相关，未设为默认能力。未将迁移目标的价格倒推到旧接口。

## 关联模型

- [`sonar-pro`](../models/sonar-pro.md)
- [`sonar-reasoning-pro`](../models/sonar-reasoning-pro.md)
- [`sonar`](../models/sonar.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "perplexity",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
