# Qwen/Qwen3.8-27B 模型来源与接入记录

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

## 2026-12-26 批次 151 复核

**接入**　硅基流动当前提供的聊天入口。256K 窗口按 1024 换算，输入、输出每百万 token 为 3、12 元，缓存与最大输出未单列。按独立平台合同手动选择，不加入自动路由。 [sf-live-v151](../SOURCES.md#sf-live-v151) [sf-price-v151](../SOURCES.md#sf-price-v151)

### compute/providers/siliconflow.json

[查看配置](../../../../../compute/providers/siliconflow.json) · [接入面](../access/providers--siliconflow.md)

<!-- source-details: {"config":"compute/providers/siliconflow.json","id":"Qwen/Qwen3.8-27B"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "硅基流动国内托管，支持文本、图片与视频输入，默认开启思考。",
  "contextWindow": 262144,
  "capabilities": [
    "chat",
    "vision",
    "video_understanding",
    "tool_use",
    "reasoning",
    "long_context"
  ],
  "inputPrice": 3,
  "outputPrice": 12
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/siliconflow.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `Qwen/Qwen3.8-27B` | 262144 / 未声明 | CNY：3 / 12 | `modelName`→[sf-live-v151](../SOURCES.md#sf-live-v151)、`contextWindow`→[sf-live-v151](../SOURCES.md#sf-live-v151)、`inputPrice`→[sf-price-v151](../SOURCES.md#sf-price-v151)、`outputPrice`→[sf-price-v151](../SOURCES.md#sf-price-v151) | [sf-live-v151](../SOURCES.md#sf-live-v151)、[sf-price-v151](../SOURCES.md#sf-price-v151) | partial | `cdee557c6e2b18727f9d445f6f693bf9d4f867025303d4e66593f6ac7805d154` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "siliconflow",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
