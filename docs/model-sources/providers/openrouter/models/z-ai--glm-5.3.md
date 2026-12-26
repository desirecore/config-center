# z-ai/glm-5.3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`z-ai/glm-5.3`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/providers/openrouter.json](../access/providers--openrouter.md)

## 2026-12-26 更新

OpenRouter 2026-12-26 挂牌价，美元/百万 token。缓存读 0 仅适用于公开目录所列的 Cloudflare 报价，其他端点另计。本次只复核标识和费用，既有窗口与能力按各自证据保留。

## 批次 157 复核

**`compute/providers/openrouter.json`** 对照精确目录和 48 个公开端点。目录未标到期。 contextWindow 1048576 → 1000000。 [or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-3](../SOURCES.md#or-v157-z-ai-glm-5-3)

## 批次 158 复核

**`compute/providers/openrouter.json`** 本条是直接规格更新的相邻接入校验。保持原有正数预算，由平台精确 ID 的端点字段单独核实，公开路由最小为 131072。 [or-glm53-output-v158](../SOURCES.md#or-glm53-output-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openrouter.json","id":"z-ai/glm-5.3"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "contextWindow": 1000000,
  "capabilities": [
    "chat",
    "tool_use",
    "reasoning"
  ],
  "inputPrice": 0.45,
  "outputPrice": 2,
  "extra": {
    "cachedInputPrice": 0,
    "pricingNotes": "OpenRouter 2026-12-26 挂牌价，美元/百万 token。缓存读 0 仅适用于公开目录所列的 Cloudflare 报价，其他端点另计。"
  },
  "maxOutputTokens": 131072,
  "modelName": "z-ai/glm-5.3"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `z-ai/glm-5.3` | 1000000 / 131072 | USD：0.45 / 2 | `inputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`maxOutputTokens`→[or-glm53-output-v158](../SOURCES.md#or-glm53-output-v158)、`modelName`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`outputPrice`→[or-catalog-v157](../SOURCES.md#or-catalog-v157)、`extra.cachedInputPrice`→[or-models-20261226](../SOURCES.md#or-models-20261226)、`contextWindow`→[or-v157-z-ai-glm-5-3](../SOURCES.md#or-v157-z-ai-glm-5-3) | [openrouter-api](../SOURCES.md#openrouter-api)、[or-models-20261226](../SOURCES.md#or-models-20261226)、[or-z-ai-glm-5-3-20261226](../SOURCES.md#or-z-ai-glm-5-3-20261226)、[or-catalog-v157](../SOURCES.md#or-catalog-v157)、[or-v157-z-ai-glm-5-3](../SOURCES.md#or-v157-z-ai-glm-5-3)、[or-glm53-output-v158](../SOURCES.md#or-glm53-output-v158) | partial | `e354f676b75c2b9fcda6740f8c7a70de87b92b72cc97a9844c513fd4e9c01a00` |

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
