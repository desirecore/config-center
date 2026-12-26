# xAI：xai 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/xai.json](../../../../../compute/providers/xai.json)
- 初核日期 2026-10-03。2026-12-26 增量复核范围见下文。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.x.ai/v1`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/xai.json -->
<!-- source-config-fingerprint: 7c013c359aa7f627bddccb999602f2143afeabddaf7ddc136a1ff1ed66798bf0 -->

## 关联模型

- [`grok-4.7`](../models/grok-4.7.md)
- [`grok-4.3`](../models/grok-4.3.md)
- [`grok-4.20-0309-reasoning`](../models/grok-4.20-0309-reasoning.md)

## 退出直连目录的模型

2026-12-26 根据 [官方停服记录](../SOURCES.md#xai-release-20261226)，从直连移除 [Grok Build 0.1](../models/grok-build-0.1.md)，将原 ID 加入退役名单。现有三款直连的标准费率均按提示词达到 200000 token 时整次翻倍。文档站迁移不改变 API 端点。

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
