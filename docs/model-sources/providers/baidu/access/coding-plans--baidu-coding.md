# 百度千帆：baidu-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/baidu-coding.json](../../../../../compute/coding-plans/baidu-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://qianfan.baidubce.com/v2/coding`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/baidu-coding.json -->
<!-- source-config-fingerprint: c4368ff1dacbce9620a8a8fa93f2c33b5ca40db2c67e5def5f63a92f0c83a77b -->

## 2026-12-26 复核

[停售通知](../SOURCES.md#bd-stop-plan-review-20261226) 明确 2026-07-13 10:00 起停止新购，原订阅可用至有效期结束。[套餐指南](../SOURCES.md#bd-plan-review-20261226) 仅列 deepseek-v4-pro 和 glm-5.1 两个固定名称。qianfan-code-latest 改由订阅控制台选型。未用按量端点的下线通知判定套餐停服，其他旧入口是否仍可使用需要核对存量账号。

## 2026-12-26 目录与源码复核（批次 152）

官方[迁移说明](../SOURCES.md#v152-bd-report)和[授权协议](../SOURCES.md#v152-bd-renewal)将有效期内存量权益与迁移后的 Token Plan 分开。公开[固定型号表](../SOURCES.md#v152-bd-oldplan)只有 deepseek-v4-pro 和 glm-5.1，控制台选型仍使用 qianfan-code-latest。其他八条入口保留给存量配置，V1 使用 `extra.deprecated`，候选 V2 同步关闭默认选择并保留显式请求资格。实际可用性按原订阅单独验证。

## 2026-12-26 批次 153

本入口只保留[控制台选型](../models/qianfan-code-latest.md)。撤下的九条固定型号均写入该入口的 `tombstones`，不涉及其他供应商或千帆按量预设。旧客户端遇到已撤下的预设时可能回退到控制台选型，实际模型与抵扣取决于订阅配置。修改配置前可先核对控制台中的当前选择。

[旧套餐指南](../SOURCES.md#v152-bd-oldplan)仍列出固定名称 `glm-5.1`，此次与其他八条旧记录一并撤下，原因是本仓统一采用控制台选型。未据[匿名目录返回的 401](../SOURCES.md#v152-bd-list)认定任何账号停服。端点仍为 `https://qianfan.baidubce.com/v2/coding`，不替换成新 Token Plan 的接入或凭据。

## 关联模型

- [`qianfan-code-latest`](../models/qianfan-code-latest.md)

## 批次 153 撤下的固定接入

- [`deepseek-v3.2`](../models/deepseek-v3.2.md)
- [`deepseek-v4-flash`](../models/deepseek-v4-flash.md)
- [`ernie-4.5-turbo-20260402`](../models/ernie-4.5-turbo-20260402.md)
- [`glm-5`](../models/glm-5.md)
- [`glm-5.1`](../models/glm-5.1.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)
- [`kimi-k2.6`](../models/kimi-k2.6.md)
- [`minimax-m2.5`](../models/minimax-m2.5.md)
- [`minimax-m2.7`](../models/minimax-m2.7.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "baidu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
