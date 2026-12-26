# Mistral Large 3 固定版本

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

2026-12-26 复核。原厂固定 API ID 为 `mistral-large-2512`，另列 `mistral-large-3-25-12` 别名。官方窗口为 256K，沿用十进制换算 256000，独立输出上限未公布。该版本已弃用，公告退役日为 2027-04-30。仅隔离共享规格，未新增入口或自动路由。[m3-pin-v152](../SOURCES.md#m3-pin-v152)

[当前 latest](mistral-large-latest.md) 已指向 Large 4。

## 字段级来源记录

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-large-2512"} -->
```json
{
  "displayName": "Mistral Large 3",
  "family": "mistral-large-2512",
  "match": {
    "exact": [
      "mistral-large-2512",
      "mistral-large-3-25-12"
    ]
  },
  "spec": {
    "contextWindow": 256000,
    "capabilities": [
      "chat",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "Mistral Large 3 固定版本，原厂 256K 窗口，官方公告将于 2027-04-30 退役。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-large-2512` | 256000 / 未声明 | 非计价主数据 | `id`→[m3-pin-v152](../SOURCES.md#m3-pin-v152)、`spec.contextWindow`→[m3-pin-v152](../SOURCES.md#m3-pin-v152) | [m3-pin-v152](../SOURCES.md#m3-pin-v152) | partial | `29464697d9bcece7866ce572c294653ad5f1e1400817445763dcebceb2dcbc1b` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
