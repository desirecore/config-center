# MiniMax-H3-Image 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-28 原厂按量价格复核

标准版按实际 Token 计费。每百万 Token 的文本输入 15 元，图片输入 10 元，图片输出 25 元。文本输入含提示词增强。保留共享规格，不以示例单张费用代替实际用量。 [mm-h3-fees-20261228](../SOURCES.md#mm-h3-fees-20261228)

## 2026-12-28 复核

标准版原厂接口 `POST /v1/images/edits` 使用文字指令和 1 至 16 张参考图生成新图。JSON 请求在 `images[].image_url` 中指定图片。暂不支持蒙版编辑和透明背景。 [mm-h3-image-edits-v165](../SOURCES.md#mm-h3-image-edits-v165) · [mm-h3-image-guide-v165](../SOURCES.md#mm-h3-image-guide-v165)

本批只补充共享规格的 `image_editing` 能力。官方云首版的适配范围为单张参考图加文字指令，实际可用性由接入、客户端和账号目录决定。直连、套餐、价格与默认映射保持不变。

## 2026-12-27 复核

云端兼容入口仅声明文生图。官方文生图使用 `/v1/images/generations`。图片编辑有独立的 `/v1/images/edits` 接口，本批未开放。旧版 `/v1/image_generation` 接入仍限定原有型号。 [mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)

只登记标准版精确 ID。官方将高速版单独列出，本批未添加高速版规格或任何直连接入。价格和默认映射保持不变。 [mm-h3-image-price-v164](../SOURCES.md#mm-h3-image-price-v164)

## 字段级来源记录

已核对标准版精确 ID、文生图和基于参考图编辑的能力及限制。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-H3-Image"} -->
```json
{
  "spec": {
    "capabilities": [
      "image_generation",
      "image_editing"
    ],
    "serviceType": [
      "image_gen"
    ],
    "description": "MiniMax H3 Image 标准版。支持文生图，也可按文字指令编辑参考图。暂不支持蒙版编辑和透明背景。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-H3-Image` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-h3-image-edits-v165](../SOURCES.md#mm-h3-image-edits-v165)、`spec.serviceType`→[mm-h3-image-guide-v165](../SOURCES.md#mm-h3-image-guide-v165)、`spec.capabilities`→[mm-h3-image-guide-v165](../SOURCES.md#mm-h3-image-guide-v165)、`spec.description`→[mm-h3-image-guide-v165](../SOURCES.md#mm-h3-image-guide-v165) | [mm-h3-image-edits-v165](../SOURCES.md#mm-h3-image-edits-v165)、[mm-h3-image-guide-v165](../SOURCES.md#mm-h3-image-guide-v165)、[mm-h3-image-v164](../SOURCES.md#mm-h3-image-v164)、[mm-h3-image-price-v164](../SOURCES.md#mm-h3-image-price-v164) | partial | `200b56059c9e2447458555561f43504244330f75688c7d9f82bdd3b149054969` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
