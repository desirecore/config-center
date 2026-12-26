# Perplexity：perplexity 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/perplexity.json](../../../../../compute/model-specs/perplexity.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/perplexity.json -->
<!-- source-config-fingerprint: ff9eac633ae62936752669aef03f3f08e161d61fe0957c88ef987ea40693e78b -->

## 2026-12-26 批次 154

三条规格均按精确 ID 识别。[变更公告](../SOURCES.md#p-release-v152)已移除 sonar-reasoning，[OpenAPI](../SOURCES.md#p-openapi-v152)单列 sonar-deep-research，均不沿用其他 Sonar 规格。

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
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
