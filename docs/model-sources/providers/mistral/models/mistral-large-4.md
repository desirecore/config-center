# mistral-large-4：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistral-large-4`。
- 核验日期：2026-10-28；仅下表列出的字段取得官网证明，未进行收费 API 或订阅账号调用。

## 2026-10-28 历史记录

Large 4 为 Public Preview。原厂模型页仅写 1M，精确窗口和输出上限保持 unknown，不把 OpenRouter 的 1048576/262144 复制成原厂硬上限。标准 USD/M 1.36/4.18/0.14，发布后两周五折已结束。本仓原生接入只暴露 none，以使用普通字符串响应；high 的 thinking/text chunk 数组尚未做客户端账号验收，不能凭通用 Chat Completions 名称宣布适配完成。OpenRouter 由平台正规化响应，独立记录其托管限额。

新型号的 tier、routingPriority、eligibleForAgent=false 与 defaultReference=false 是本仓策略；保持手动选择，未扩大默认自动路由。

## 2026-12-26 更新

10 月 29 日起 Large 4 直连不再接受 none。支持 low、medium、high，默认 high。下方按新费率记录全球 Standard 价格，原厂精确窗口与输出保持未知。流式响应在思考阶段返回数组，最终答案为字符串，客户端思考块显示仍需实测。OpenRouter 的两档列表与原厂有差异，仅向用户提供共同的 high。

## 字段级来源记录

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-large-4"} -->
```json
{
  "spec": {
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Mistral Large 4，始终推理，支持图像理解与工具调用",
    "extra": {
      "thinkingOnly": true
    }
  },
  "routing": {
    "tier": "flagship",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high"
      ],
      "defaultMode": "high"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-large-4` | 未声明 / 未声明 | 非计价主数据 | `id`→[mistral-large4](../SOURCES.md#mistral-large4)、`spec.capabilities`→[mistral-large4](../SOURCES.md#mistral-large4)、`spec.supportsReasoning`→[large4-effort-20261226](../SOURCES.md#large4-effort-20261226)、`spec.extra.thinkingOnly`→[large4-effort-20261226](../SOURCES.md#large4-effort-20261226) | [mistral-large4](../SOURCES.md#mistral-large4)、[mistral-large4-reasoning](../SOURCES.md#mistral-large4-reasoning)、[large4-effort-20261226](../SOURCES.md#large4-effort-20261226)、[mistral-think-20261226](../SOURCES.md#mistral-think-20261226) | partial | `9e8ed573857a38ac263157362e99cbe5de7c20f764b7f95142b22c66e1966224` |

### compute/providers/mistral.json

[查看配置](../../../../../compute/providers/mistral.json) · [接入面说明](../access/providers--mistral.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/mistral.json","id":"mistral-large-4"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Mistral Large 4，默认 high，最低 low，原厂流式思考块的显示待验",
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.7,
  "outputPrice": 2.1,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.07,
    "pricingNotes": "Mistral Standard，美元/百万 token。区域推理、Batch 与 Priority 另计。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-large-4` | 未声明 / 未声明 | USD：0.7 / 2.1 | `modelName`→[mistral-large4](../SOURCES.md#mistral-large4)、`capabilities`→[mistral-large4](../SOURCES.md#mistral-large4)、`inputPrice`→[mistral-price-20261226](../SOURCES.md#mistral-price-20261226)、`outputPrice`→[mistral-price-20261226](../SOURCES.md#mistral-price-20261226)、`extra.cachedInputPrice`→[mistral-price-20261226](../SOURCES.md#mistral-price-20261226)、`extra.thinkingOnly`→[large4-effort-20261226](../SOURCES.md#large4-effort-20261226)、`extra.reasoning`→[large4-effort-20261226](../SOURCES.md#large4-effort-20261226) | [mistral-large4](../SOURCES.md#mistral-large4)、[mistral-large4-reasoning](../SOURCES.md#mistral-large4-reasoning)、[mistral-price-20261226](../SOURCES.md#mistral-price-20261226)、[large4-effort-20261226](../SOURCES.md#large4-effort-20261226) | partial | `bd6a83f56e78b995bfb88c7093911f50114a694ba283122394235034117800e4` |

## 待核实项

- 未列入字段来源的参数维持待核实；本地 Schema、编译与 resolver 对照不能替代账号调用。
- 原厂、订阅、聚合平台分别复核；不能从模型名称、目录存在或 HTTP 200 推导全部协议能力。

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
