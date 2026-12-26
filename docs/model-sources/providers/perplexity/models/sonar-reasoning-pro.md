# sonar-reasoning-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`sonar-reasoning-pro`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Sonar Chat Completions 自 2026-09-27 结束原支持，同步和流式仍逐步转发，异步停止。原厂建议迁移到 Agent API 的 low 档，未取得旧 ID 转发后独立费率，撤下原固定报价。 [p-mark-v151](../SOURCES.md#p-mark-v151) [p-how-v151](../SOURCES.md#p-how-v151) [p-price-v151](../SOURCES.md#p-price-v151)

**共享规格**　Sonar Chat Completions 自 2026-09-27 结束原支持，同步和流式仍逐步转发，异步停止。仅确认历史 Chat 入口和迁移关系，窗口及输出保留为兼容预算，不能套用 Agent API 参数。 [p-mark-v151](../SOURCES.md#p-mark-v151) [p-how-v151](../SOURCES.md#p-how-v151) [p-price-v151](../SOURCES.md#p-price-v151)

## 适用接入面

- [compute/providers/perplexity.json](../access/providers--perplexity.md)
- [compute/model-specs/perplexity.json](../access/model-specs--perplexity.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/perplexity.json

[查看配置](../../../../../compute/providers/perplexity.json) · [接入面说明](../access/providers--perplexity.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/perplexity.json","id":"sonar-reasoning-pro"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 8192,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "web_search",
    "reasoning",
    "deep_thinking"
  ],
  "extra.pricingNotes": "Sonar 转发后的单价、工具费用和各档请求费尚未逐项公布。按实际账单结算，未预填固定费用。",
  "description": "Sonar Reasoning Pro 兼容入口，原厂同步和流式请求按型号逐步转交 Agent API，异步请求已停止。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/perplexity.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `sonar-reasoning-pro` | 128000 / 8192 | USD：未声明 / 未声明 | `modelName`→[p-mark-v151](../SOURCES.md#p-mark-v151) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151) | partial | `aa67098b0a29a32bed235ca0a279b93373a2fcae3c12a331474904861f3968a6` |

### compute/model-specs/perplexity.json

[查看配置](../../../../../compute/model-specs/perplexity.json) · [接入面说明](../access/model-specs--perplexity.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/perplexity.json","id":"sonar-reasoning-pro"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.maxOutputTokens": 8192,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "web_search",
    "reasoning",
    "deep_thinking"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": null
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/perplexity.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `sonar-reasoning-pro` | 128000 / 8192 | 非计价主数据 | `id`→[p-mark-v151](../SOURCES.md#p-mark-v151) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151) | partial | `7336594cf9d00c11e30c9dc426e3bf051969c2b1f61116cdf144fcacc457b3ef` |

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
  "supplier": "perplexity",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
