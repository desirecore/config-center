# OpenAI：openai-codex 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/openai-codex.json](../../../../../compute/providers/openai-codex.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-codex-responses`。
- 端点：`https://chatgpt.com/backend-api`。
- 计价币种：`USD`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/openai-codex.json -->
<!-- source-config-fingerprint: ed09cb0c2f6efbad39226f0d935710739fd27570dac7fd37f93539c886943536 -->

## 关联模型

- [`gpt-6.3-astra`](../models/gpt-6.3-astra.md)

- [`gpt-6.2-astra`](../models/gpt-6.2-astra.md)

- [`gpt-6.2-sol`](../models/gpt-6.2-sol.md)

- [`gpt-6.1-terra`](../models/gpt-6.1-terra.md)

- [`gpt-6.1-sol`](../models/gpt-6.1-sol.md)
- [`gpt-6-sol`](../models/gpt-6-sol.md)
- [`gpt-6-luna`](../models/gpt-6-luna.md)
- [`gpt-6-astra`](../models/gpt-6-astra.md)
- [`gpt-reserve`](../models/gpt-reserve.md)
- [`gpt-5.6-sol`](../models/gpt-5.6-sol.md)
- [`gpt-5.6-terra`](../models/gpt-5.6-terra.md)
- [`gpt-5.6-luna`](../models/gpt-5.6-luna.md)

## 已退出订阅目录的模型

根据 OpenAI 公布的 ChatGPT 登录范围，将 GPT-5.4、GPT-5.4 mini、GPT-5.3-Codex-Spark 和 GPT-5.5 加入此接入的退役名单。导入预置更新时会移除旧的预置模型。2026-11-30，Windows 上的真实订阅请求确认 GPT-5.4 被上游拒绝，GPT-6.1 Sol 可通过原生 Responses 执行工具调用并接收结果。参见[官网退役记录](../SOURCES.md#openai-codex-retirements-20261130)。

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
