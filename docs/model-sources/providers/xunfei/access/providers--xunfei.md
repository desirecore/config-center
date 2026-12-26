# 讯飞星火：xunfei 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/xunfei.json](../../../../../compute/providers/xunfei.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://spark-api-open.xf-yun.com/v1`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/xunfei.json -->
<!-- source-config-fingerprint: 93724654a52fa94d91081fcb62052627ff6d6fd96ec8915007d085c61b92d93b -->

## 2026-12-26 复核

[v1 HTTP 说明](../SOURCES.md#xf-http-review-20261226) 将 Ultra 列为非思考模型。撤下独立深度推理声明，保留 chat 与函数调用能力，不更改 X2 接口。

## 关联模型

- [`4.0Ultra`](../models/4.0ultra.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xunfei",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
