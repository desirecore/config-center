# MiniMax-H3-Image 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-27 复核

云端兼容入口仅声明文生图。官方文生图使用 `/v1/images/generations`。图片编辑有独立的 `/v1/images/edits` 接口，本批未开放。旧版 `/v1/image_generation` 接入仍限定原有型号。 [mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)

只登记标准版精确 ID。官方将高速版单独列出，本批未添加高速版规格或任何直连接入。价格和默认映射保持不变。 [mm-h3-image-price-v164](../SOURCES.md#mm-h3-image-price-v164)

## 字段级来源记录

本次仅复核精确 ID 和文生图能力。实际访问权限由服务端目录和账号决定。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-H3-Image"} -->
```json
{
  "spec": {
    "capabilities": [
      "image_generation"
    ],
    "serviceType": [
      "image_gen"
    ],
    "description": "MiniMax H3 Image 标准版。云端兼容入口支持根据文字提示生成图片。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-H3-Image` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)、`spec.serviceType`→[mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)、`spec.capabilities`→[mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164) | [mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)、[mm-h3-image-price-v164](../SOURCES.md#mm-h3-image-price-v164) | partial | `a245e715544780a44525464ccd5b568cf613ec02ee7f36fe904c8bf5b9fac38f` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-27",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
