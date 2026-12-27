# 蚂蚁数科 DTMaaS · 独立 API 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

[查看配置 compute/providers/antdigital.json](../../../../../compute/providers/antdigital.json)

## 2026-12-28 批次 167 文本决策

默认端点为 `https://maas-api.antdigital.com/v1`，协议为 `system-one`，按人民币计价。使用蚂蚁数科国内 DTMaaS API Key 和模型卡的 System One 示例地址。VL 仅核实文本单选，其他型号接入是非、单选和评分，未开放问题依赖编排、多选、抽取或视觉输入。标准价与阶段性优惠分开记录。

独立连接默认关闭，使用专属密钥引用。最低客户端暂按当前预览版 `10.0.234` 登记。发布前须复核实际包含适配器的发布版本及产物。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。 [lingdt-api-4b](../SOURCES.md#lingdt-api-4b) [lingdt-api-27b](../SOURCES.md#lingdt-api-27b) [lingdt-api-vl](../SOURCES.md#lingdt-api-vl) [lingdt-api-fast](../SOURCES.md#lingdt-api-fast) [lingdt-price](../SOURCES.md#lingdt-price) [lingdt-api-guide](../SOURCES.md#lingdt-api-guide)

<!-- source-config: compute/providers/antdigital.json -->
<!-- source-config-fingerprint: 49694472d74fe9708f1e6265ba8f618280b9d678ba6ca6fcd83ccbcc7e890f07 -->

## 关联模型

- [`lingdt-decision-1.1-4b`](../models/lingdt-decision-1.1-4b.md)
- [`lingdt-decision-1.1-27b`](../models/lingdt-decision-1.1-27b.md)
- [`lingdt-decision-vl-1.0-4b`](../models/lingdt-decision-vl-1.0-4b.md)
- [`lingdt-decision-fast-1.0`](../models/lingdt-decision-fast-1.0.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "antdigital",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
