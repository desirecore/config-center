# OpenAI：openai-codex 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/openai-codex.json](../../../../../compute/providers/openai-codex.json)
- 初核日期 2026-10-03。2026-12-26 增量复核范围见下文。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-codex-responses`。
- 端点：`https://chatgpt.com/backend-api`。
- 计价币种：`USD`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/openai-codex.json -->
<!-- source-config-fingerprint: 9124c1dcd330874c900a8824f317e78fdc5d96deca3fee83ea44bf01c58a14eb -->

## 2026-12-26 批次 151

[Codex 官方模型清单](../SOURCES.md#o-git-v151) 用于区分默认窗口和可选大窗口。GPT-6 系列按 272000、GPT-6.1 两款按 500000 设定，订阅不复制原厂 API 费用。按各型号支持范围与冻结枚举取交集。

## 2026-12-26 批次 152

[官方客户端源码](../SOURCES.md#reserve-limit-v152) 明确 Luna Reserve 依赖账号和普通额度状态。仅保留临时手动选择，不启用默认路由，不向服务器发送借用的固定思考档位。

## 2026-12-26 批次 155

[官方额度提示与会话分派](../SOURCES.md#reserve-banner-v155)区分临时路由和常规型号。Luna Reserve 退出常规手选，仅为具备服务端授权的会话保留显式 ID。旧版弃用标记用于隐藏选项，不表明原厂停服，配置也不授予账号权益。

## 关联模型

- [`gpt-6.3-astra`](../models/gpt-6.3-astra.md)

- [`gpt-6.2-astra`](../models/gpt-6.2-astra.md)

- [`gpt-6.2-sol`](../models/gpt-6.2-sol.md)

- [`gpt-6.1-terra`](../models/gpt-6.1-terra.md)

- [`gpt-6.1-sol`](../models/gpt-6.1-sol.md)
- [`gpt-6-sol`](../models/gpt-6-sol.md)
- [`gpt-6-luna`](../models/gpt-6-luna.md)
- [`gpt-6-astra`](../models/gpt-6-astra.md)
- [`gpt-5.6-luna`](../models/gpt-5.6-luna.md)

## 已退出订阅目录的模型

根据 OpenAI 公布的 ChatGPT 登录范围，将 GPT-5.4、GPT-5.4 mini、GPT-5.3-Codex-Spark 和 GPT-5.5 加入此接入的退役名单。导入预置更新时会移除旧的预置模型。2026-11-30，Windows 上的真实订阅请求确认 GPT-5.4 被上游拒绝，GPT-6.1 Sol 可通过原生 Responses 执行工具调用并接收结果。参见[官网退役记录](../SOURCES.md#openai-codex-retirements-20261130)。

2026-12-26 根据 [Codex 迁移公告](../SOURCES.md#codex-20261226)，从通用订阅预置中移除 [GPT-5.6 Sol](../models/gpt-5.6-sol.md) 和 [GPT-5.6 Terra](../models/gpt-5.6-terra.md)，登记两个原 ID。保留 Luna、例外账户可能用到的共享规格及 API 配置。

2026-12-29 批次 169 从本仓订阅预置撤下 `gpt-reserve`，登记同名 tombstone，供客户端同步时清理该入口的旧预设模型。OpenAI 账号服务仍按其额度规则处理临时路由。 [历史记录及源码](../models/gpt-reserve.md#2026-12-29-批次-169-移除预设)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
