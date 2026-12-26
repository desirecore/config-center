# openai/gpt-6.1-terra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`openai/gpt-6.1-terra`。
- 核验日期：2026-10-28；仅下表列出的字段取得官网证明，未进行收费 API 或订阅账号调用。

## 接入合同与核验边界

只新增 gpt-6.1-terra、claude-haiku-5.5、minimax-m3.1-flash、kimi-k3.1-pro、gemini-4-argon 和 mistral-large-4-0 六个托管条目，不添加 batch 变体、Terra Pro 或本次未取得原厂精确身份证明的其他目录项。价格以 Decimal 等价十进制换算 USD/token × 1000000；不得把媒体、search 单位视为 token 费。MiniMax 平台窗口 1048576 与原厂 1000000 不同，Kimi/Argon 输出 943718 均为独立平台合同；无账号调用验收。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 5 个公开端点。目录未标到期。 已对照现有窗口、输出和已登记计价字段。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-openai-gpt-6-1-terra](../SOURCES.md#or-v157-openai-gpt-6-1-terra)

## 字段级来源记录

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前参数详情；路由、默认选择与产品策略不作为官网事实：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"openai/gpt-6.1-terra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.1 Terra，OpenRouter 独立托管入口；参数与美元计价以平台目录为准",
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 1,
  "outputPrice": 5,
  "extra": {
    "cachedInputPrice": 0.05,
    "pricingNotes": "OpenRouter 官方 Models API 2026-10-28 快照；USD/token 乘 1000000；窗口与输出是该平台独立托管合同，不反写原厂或订阅接入。长上下文价阶：[{\"min_prompt_tokens\":272000,\"prompt\":\"0.000002\",\"completion\":\"0.0000075\",\"input_cache_read\":\"0.0000001\",\"input_cache_write\":\"0.0000025\"}]"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `openai/gpt-6.1-terra` | 1050000 / 128000 | USD：1 / 5 | `modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-openai-gpt-6-1-terra](../SOURCES.md#or-v157-openai-gpt-6-1-terra)、`maxOutputTokens`→[or-v157-openai-gpt-6-1-terra](../SOURCES.md#or-v157-openai-gpt-6-1-terra)、`capabilities`→[openrouter-20261028](../SOURCES.md#openrouter-20261028)、`inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157) | [openrouter-20261028](../SOURCES.md#openrouter-20261028)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-openai-gpt-6-1-terra](../SOURCES.md#or-v157-openai-gpt-6-1-terra) | partial | `be29693d01fcce616721db3bc36f6064053d94b1f5ec48092186935050886eb8` |

## 待核实项

- 未列入字段来源的参数维持待核实；本地 Schema、编译与 resolver 对照不能替代账号调用。
- 原厂、订阅、聚合平台分别复核；不能从模型名称、目录存在或 HTTP 200 推导全部协议能力。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-10-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
