# z-ai/glm-5.3-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`z-ai/glm-5.3-flash`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/providers/openrouter.json](../access/providers--openrouter.md)

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。 top_provider 的输出上限更新为 943718，实际限制随端点变化。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 46 个公开端点。目录未标到期。 contextWindow 1048576 → 524288、maxOutputTokens 943718 → 128000。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-3-flash](../SOURCES.md#or-v157-z-ai-glm-5-3-flash)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"z-ai/glm-5.3-flash"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "contextWindow": 524288,
  "capabilities": [
    "chat",
    "vision",
    "tool_use",
    "reasoning"
  ],
  "inputPrice": 0.075,
  "outputPrice": 0.25,
  "extra": {
    "cachedInputPrice": 0.015,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。不同托管端点的实际费率可能不同。"
  },
  "maxOutputTokens": 128000,
  "modelName": "z-ai/glm-5.3-flash"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `z-ai/glm-5.3-flash` | 524288 / 128000 | USD：0.075 / 0.25 | `inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`contextWindow`→[or-v157-z-ai-glm-5-3-flash](../SOURCES.md#or-v157-z-ai-glm-5-3-flash)、`maxOutputTokens`→[or-v157-z-ai-glm-5-3-flash](../SOURCES.md#or-v157-z-ai-glm-5-3-flash) | [openrouter-api](../SOURCES.md#openrouter-api)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-3-flash](../SOURCES.md#or-v157-z-ai-glm-5-3-flash) | partial | `26e1c37e641c9e0b1fe7e73f39b18cce7e3bffbb706e1a7ee121981dd0b2bd6b` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
