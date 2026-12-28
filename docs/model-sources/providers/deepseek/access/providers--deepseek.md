# DeepSeek：deepseek 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/deepseek.json](../../../../../compute/providers/deepseek.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 2026-12-28 计价复核

复核原厂人民币峰闲价格、缓存命中单价和两个高峰窗口。旧档位和基础价保留，直连接入面增加北京时间表。[原厂价格](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) · [日历口径](../../../../pricing-holidays.md)

## 2026-12-26 预置变更

V4 Flash 与 Vision Exp 两个旧 ID 现转发至 deepseek-flash，直连旧预置已移除并登记 tombstones。滚动 ID 与原厂 API 端点保持不变。[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.deepseek.com`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/deepseek.json -->
<!-- source-config-fingerprint: c0e9cf828fc7ee7685f69c49c400c61cb415bd7ef27d99a3f71168f30b781543 -->

## 关联模型

- [`deepseek-flash`](../models/deepseek-flash.md)
- [`deepseek-v4-pro`](../models/deepseek-v4-pro.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
