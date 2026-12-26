# kimi-k3.1-pro 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 批次 150 复核

个人版套餐列明 1024K 窗口、1024K 最大输出，支持文本、图片、视频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 152 复核

**北京个人套餐**  个人套餐预算取 1024000 / 1024000。参考 Pi 与 OpenCode 的同名示例，原有更低值不扩大。字段按官方套餐 K 表与 Pi 同名示例均可支持的预算登记，不声称示例就是上游硬上限。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)

## 2026-12-26 批次 154 复核

**个人套餐** 按套餐收敛固定选项，移除此预设。当前套餐目录仍列该名称，未认定原厂或其他入口下线。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-eos-v154](../SOURCES.md#ark-cp-eos-v154)

## 字段级来源记录

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"kimi-k3.1-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版，Kimi K3.1 Pro，按套餐额度抵扣。",
  "contextWindow": 1024000,
  "maxOutputTokens": 1024000,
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
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `kimi-k3.1-pro` | 1024000 / 1024000 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`maxOutputTokens`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`contextWindow`→[ark-cp-v152](../SOURCES.md#ark-cp-v152) | [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `451062fa3f160ceb861c4f5f852be0525a757d16559a2c41e15d74faaa575b76` |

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
