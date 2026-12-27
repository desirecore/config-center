# 博查 AI · 决策 · 独立 API 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

[查看配置 compute/providers/bocha-jev.json](../../../../../compute/providers/bocha-jev.json)

## 2026-12-28 批次 167 文本决策

默认端点为 `https://jev.bocha.cn/v1`，协议为 `system-one`，按人民币计价。博查专用 System One 地址。使用博查 API Key 调用 /v1/systemone，/v1/models 可查询授权模型。兼容别名 jev-latest 指向博查模型，不与 TypeSafe 预设混用。

独立连接默认关闭，使用专属密钥引用。最低客户端暂按当前预览版 `10.0.234` 登记。发布前须复核实际包含适配器的发布版本及产物。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。 [bocha-jev-api](../SOURCES.md#bocha-jev-api)

<!-- source-config: compute/providers/bocha-jev.json -->
<!-- source-config-fingerprint: 8570f7f3fb72af4acefd85c0e36ed71778ae702f302a70c2e7167d37bd83a2a6 -->

## 关联模型

- [`bocha-jev-v1`](../models/bocha-jev-v1.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "bocha",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
