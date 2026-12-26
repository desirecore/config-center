# doubao-seedream-4-0-260415 模型来源与接入记录

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

2026-12-26 核对北京火山方舟 Seedream 4.0。图片生成教程将 `doubao-seedream-4-0-260415` 列为主 ID，同时接受 `doubao-seedream-4-0-20260415`。旧版 `doubao-seedream-4-0-250828` 已下线，不登记为新版本别名。

服务端允许最多 14 张参考图，DesireCore v10.0.225 的 [Seedream 适配器](https://github.com/desirecore/desirecore/blob/v10.0.225/packages/agent-service/src/media/adapters/seedream.ts) 最多转发 10 张，因此普通预设与媒体 Beta 都保留 10。按成功输出图片数量计价，不按 token 计费。未测试账号权限及实际生成。

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seedream-4-0-260415"} -->
```json
{
  "spec": {
    "serviceType": [
      "image_gen"
    ],
    "capabilities": [
      "image_generation",
      "image_to_image",
      "multi_image_fusion"
    ],
    "description": "豆包 Seedream 4.0，支持文本、单图或多图输入及组图生成"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedream-4-0-260415` | 未声明 / 未声明 | 非计价主数据 | `id`→[ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226)、`spec.capabilities`→[ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226) | [ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226)、[ark-eos-20261226](../SOURCES.md#ark-eos-20261226) | partial | `782a7de19439f02a5f6f1c1fb85c9556965f12ca4aa34b952e31140ef8e1f517` |

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seedream-4-0-260415"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "description": "豆包 Seedream 4.0，支持文生图、图生图和多图融合，客户端最多转发 10 张参考图",
  "capabilities": [
    "image_generation",
    "image_to_image",
    "multi_image_fusion"
  ],
  "extra": {
    "endpoint": "/images/generations",
    "supportedSizes": [
      "1K",
      "2K",
      "4K"
    ],
    "maxFusionImages": 10,
    "pricePerImage": 0.2
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedream-4-0-260415` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226)、`capabilities`→[ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226)、`extra.endpoint`→[ark-image-20261226](../SOURCES.md#ark-image-20261226)、`extra.supportedSizes`→[ark-image-20261226](../SOURCES.md#ark-image-20261226)、`extra.pricePerImage`→[ark-image-price-20261226](../SOURCES.md#ark-image-price-20261226) | [ark-seedream-20261226](../SOURCES.md#ark-seedream-20261226)、[ark-image-20261226](../SOURCES.md#ark-image-20261226)、[ark-image-price-20261226](../SOURCES.md#ark-image-price-20261226)、[ark-eos-20261226](../SOURCES.md#ark-eos-20261226) | partial | `d0eb7b5a390284728b86465c5fd2a7f24976f447293198ddf77d491f537594fe` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
