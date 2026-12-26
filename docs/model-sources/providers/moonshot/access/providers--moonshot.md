# 月之暗面 Kimi：moonshot 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/moonshot.json](../../../../../compute/providers/moonshot.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.moonshot.cn/v1`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/moonshot.json -->
<!-- source-config-fingerprint: d06e2eaab63037ab43a22bba3bda8746ebf7d9e5ae5cbd1c86df20f69769444c -->

## 2026-12-26 批次 151 变更

按原厂退役表撤下 K2.5 和六款 V1，登记旧别名及自动入口。K2.6 与两款 K2.7 仍仅供存量用户使用。

## 2026-12-26 批次 155

K2.6、K2.7 Code 和 K2.7 Code Highspeed 已停止向新注册账号提供，预计 2026 年 12 月底全面下线。仅撤下国内按量预设，订阅动态路由和第三方服务独立管理。 [原厂公告](../SOURCES.md#kimi-state-v151)

### 本批撤下的原厂预设

- [`kimi-k2.6`](../models/kimi-k2.6.md)
- [`kimi-k2.7-code`](../models/kimi-k2.7-code.md)
- [`kimi-k2.7-code-highspeed`](../models/kimi-k2.7-code-highspeed.md)

## 关联模型

- [`kimi-k3.1-pro-highspeed`](../models/kimi-k3.1-pro-highspeed.md)

- [`kimi-k3.1-pro`](../models/kimi-k3.1-pro.md)

- [`kimi-k3`](../models/kimi-k3.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moonshot",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
