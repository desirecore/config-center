# TypeSafe Jev：providers 接入面

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 配置文件：[compute/providers/typesafe.json](../../../../../compute/providers/typesafe.json)
- 核验日期：2026-12-18。

## 2026-12-28 计价复核

固定版本 1.16.0 的首发价和 UTC 结束时间写入附加计价表，基础报价保留常价。[原厂说明](https://docs.typesafe.ai/models)

## 平台配置

- 端点：`https://api.typesafe.ai/v1`。
- API 协议：`system-one`，Bearer API Key。
- 最低客户端为 `10.0.224`。该版本的[预发布说明](https://github.com/desirecore/desirecore/releases/tag/v10.0.224)列出 System One 支持。客户端代码与配置准入核对不代表已完成真实账号验收。
- 原厂 USD 每百万 token 标准价；首次配置由用户填写 Key 后主动启用，不改默认用途映射。
- 候选 V2 的冻结枚举尚未接纳 System One。作者 metadata.v1Connection 投影协议到 V1，V2 对应接入标为 unknown。未来 V2 切换时须检查已发布客户端 Schema，当前运行产品目录仍使用 V1。


<!-- source-config: compute/providers/typesafe.json -->
<!-- source-config-fingerprint: 2815d109de4e375284ebb4c9945b80a42b036f4b56d59e9ce2c463dd3d10c22c -->

## 关联型号

- [`jev-1.16.0`](../models/jev-1.16.0.md)
- [`jev-1.14.0`](../models/jev-1.14.0.md)
- [`jev-1.13.0`](../models/jev-1.13.0.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "typesafe",
  "checkedAt": "2026-12-18",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
