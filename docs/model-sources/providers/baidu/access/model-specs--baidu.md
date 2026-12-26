# 百度千帆：baidu 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/baidu.json](../../../../../compute/model-specs/baidu.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/baidu.json -->
<!-- source-config-fingerprint: ac5b06ac896d85cb0fad7a6391c630ed9cca2f543895b80c95661f563c2603c2 -->

## 2026-12-26 复核

新型号仅使用国内型号精确匹配，避免国际、免费或预览后缀继承国内合同。已有旧接口的历史规格继续保留。

## 关联模型

- [`ernie-5.1`](../models/ernie-5.1.md)
- [`ernie-light-dt-1.0`](../models/ernie-light-dt-1.0.md)
- [`ernie-5.5-flash-preview`](../models/ernie-5.5-flash-preview.md)

## 历史规格

批次 153 撤下旧套餐固定接入后，`ernie-4.5-turbo-20260402` 已无本仓预设引用。[退役台账](../SOURCES.md#v152-bd-retired)只证明其按量退役时间。该日期版本与其他旧型号均仅作历史兼容。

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
