# 硅基流动：siliconflow 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/siliconflow.json](../../../../../compute/providers/siliconflow.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.siliconflow.cn/v1`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/siliconflow.json -->
<!-- source-config-fingerprint: 783b0c5f3a3e6faecb226a47e1a71fe1720c379667cfabb1dc8a89326ada3c9b -->

## 2026-12-26 变更

下线两款旧 Qwen，改列当前可用的 Qwen3.8-27B。保留免费版向量模型。

## 2026-12-28 待发布文本决策

沿用国内站连接和凭据。仅下列型号覆盖协议为 system-one，使用 POST /v1/systemone，现有对话和向量协议不变。国内 ID 的大小写以国内文档为准。2026-12-09 20:00 前创建的旧密钥应在 2027-01-01 失效前由用户在账号内轮换，预设不分发或修改个人密钥。 [siliconflow-decision-cn](../SOURCES.md#siliconflow-decision-cn) [siliconflow-key-upgrade](../SOURCES.md#siliconflow-key-upgrade)

连接沿用原版本要求。新增决策型号各自暂设最低版本 10.0.236，正式版发布并核实逐模型协议覆盖后再下发。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

## 关联模型

- [`Kev-4b`](../models/kev-4b.md)
- [`SemIf`](../models/semif.md)
- [`Qwen/Qwen3.8-27B`](../models/qwen--qwen3.8-27b.md)

- [`BAAI/bge-m3`](../models/baai--bge-m3.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "siliconflow",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
