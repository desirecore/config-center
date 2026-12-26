# MiniMax-Internal-Model 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

核验日期 2026-12-26。仅核对表中所列字段，未使用付费账号实测。路由与默认选择由本仓配置决定。

支持文本、图像和视频输入。上下文为 1000000，模型表以 128K/256K 表示默认和最大输出，按既有 M4 的二进制 K 记作 131072/262144，思考计入输出。仅支持 adaptive，effort 为 low、medium、high、xhigh、max，默认 max。采样固定为 1 和 0.95，工具选择限 auto。

Internal 返回思考摘要和加密签名，多轮请求须原样回传 signature。当前未核实客户端能否保留该签名，仅登记规格，不创建预置接入。

## 批次 157 复核

**`compute/model-specs/minimax.json`** 对照国内矩阵的兼容协议、原厂上限、思考与固定采样。按量价格与模型规格分别核对。 [mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 批次 158 复核

**`compute/model-specs/minimax.json`** 国内现行模型参数矩阵按精确型号说明 Anthropic Messages 的 adaptive 思考形态，强制状态与思考档分别记录。 [mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158)

## 字段级来源记录

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-Internal-Model"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context",
      "code",
      "video_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "MiniMax 内部模型，支持文本、图片和视频输入，多轮会话须保留思考签名",
    "extra": {
      "adaptiveThinking": true,
      "thinkingOnly": true
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-Internal-Model` | 1000000 / 262144 | 非计价主数据 | `id`→[minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、`spec.contextWindow`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.supportsReasoning`→[minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、`spec.maxOutputTokens`→[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、`spec.extra.thinkingOnly`→[minimax-table-20261226](../SOURCES.md#minimax-table-20261226)、`spec.extra.adaptiveThinking`→[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158) | [minimax-anthropic-20261226](../SOURCES.md#minimax-anthropic-20261226)、[minimax-table-20261226](../SOURCES.md#minimax-table-20261226)、[mm-matrix-v157](../SOURCES.md#mm-matrix-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-adaptive-mode-v158](../SOURCES.md#mm-adaptive-mode-v158)、[mm-messages-contract-v158](../SOURCES.md#mm-messages-contract-v158) | partial | `c452d9e84a1ba32191d3915ec92b6ff6bff6b908285ffd8cb8ad8bd074a56172` |

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
