# 博查 AI · 决策 · 核查记录

[来源导航](README.md) · [官网证据](SOURCES.md) · [逐字段缺口](../../../source-gaps/providers/bocha.md)

## 2026-12-28 批次 167 文本决策

博查专用 System One 地址。使用博查 API Key 调用 /v1/systemone，/v1/models 可查询授权模型。兼容别名 jev-latest 指向博查模型，不与 TypeSafe 预设混用。

独立连接默认关闭，使用专属密钥引用。最低客户端暂按当前预览版 `10.0.234` 登记。发布前须复核实际包含适配器的发布版本及产物。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。
