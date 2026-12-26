# 百度千帆：baidu 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/baidu.json](../../../../../compute/providers/baidu.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://qianfan.baidubce.com/v2`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/baidu.json -->
<!-- source-config-fingerprint: 5fe545258dbd87eb7a73546239359d7fffe3351d4226ece92329b1897dc16d7a -->

## 2026-12-26 复核

[退役表](../SOURCES.md#bd-retire-review-20261226) 与 [国内型号表](../SOURCES.md#bd-catalog-review-20261226) 已交叉核对。5 个旧型号及两条已退役预览别名登记在本入口的 tombstones，现行三款型号只允许手动选择。原有线上协议不暴露推理强度调节。

## 关联模型

- [`ernie-5.1`](../models/ernie-5.1.md)
- [`ernie-light-dt-1.0`](../models/ernie-light-dt-1.0.md)
- [`ernie-5.5-flash-preview`](../models/ernie-5.5-flash-preview.md)

## 退役记录

- [`ernie-5.0-thinking-latest`](../models/ernie-5.0-thinking-latest.md)
- [`ernie-5.0`](../models/ernie-5.0.md)
- [`ernie-4.5-turbo-128k`](../models/ernie-4.5-turbo-128k.md)
- [`ernie-4.5-turbo-20260402`](../models/ernie-4.5-turbo-20260402.md)
- [`ernie-x1.1`](../models/ernie-x1.1.md)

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
