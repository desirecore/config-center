# kimi-k3.1-pro 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 批次 150 复核

个人版套餐列明 1024K 窗口、1024K 最大输出，支持文本、图片、视频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 字段级来源记录

### compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"kimi-k3.1-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版，Kimi K3.1 Pro，按套餐额度抵扣。",
  "contextWindow": 1048576,
  "maxOutputTokens": 1048576,
  "capabilities": [
    "chat",
    "vision",
    "video_understanding",
    "long_context"
  ],
  "extra": {
    "thinkingOnly": true,
    "samplingParametersDeprecated": true
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k3.1-pro` | 1048576 / 1048576 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`contextWindow`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`maxOutputTokens`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | [ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `49877a063cead5a85929a48741e984672b512ad7954a2ef361d52d71476ca494` |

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
