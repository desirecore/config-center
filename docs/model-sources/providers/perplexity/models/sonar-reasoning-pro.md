# sonar-reasoning-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`sonar-reasoning-pro`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 152 核查

**原厂接入**　保留 128000 / 8192 作为旧直连的本地窗口和输出预算。OpenAPI 只列 max_tokens 请求上界 128000，Python 和 Node SDK 均未证明该型号的实际窗口或输出上限。 [p-openapi-v152](../SOURCES.md#p-openapi-v152) [p-python-v152](../SOURCES.md#p-python-v152) [p-node-v152](../SOURCES.md#p-node-v152) [p-mapping-v152](../SOURCES.md#p-mapping-v152) [p-migration-v152](../SOURCES.md#p-migration-v152) [p-release-v152](../SOURCES.md#p-release-v152) [p-account-v152](../SOURCES.md#p-account-v152)

原厂旧接口枚举了这一精确 ID。Python 与 Node 的生成客户端均使用 `/chat/completions`，该路径与 `/v1/sonar` 对应。请求约束 `0 < max_tokens ≤ 128000` 只校验请求值。通用的 `reasoning_effort` 选项不能证明此型号支持各档。网页搜索、引用和外部工具调用各自独立。

**共享规格**　SDK 和 OpenAPI 未单列转发后的硬上限，移出共享窗口与输出值。旧标识的预算仅在兼容入口保留。厂商日志单独确认多步推理能力，未推定思考档位。 [p-openapi-v152](../SOURCES.md#p-openapi-v152) [p-python-v152](../SOURCES.md#p-python-v152) [p-node-v152](../SOURCES.md#p-node-v152) [p-mapping-v152](../SOURCES.md#p-mapping-v152) [p-migration-v152](../SOURCES.md#p-migration-v152) [p-release-v152](../SOURCES.md#p-release-v152) [p-account-v152](../SOURCES.md#p-account-v152)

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
  "displayName": "Sonar Reasoning Pro",
  "serviceType": [
    "chat"
  ],
  "description": "Sonar Reasoning Pro 兼容接入。仅支持同步和流式转发，窗口与输出数值为本地规划预算。",
  "contextWindow": 128000,
  "maxOutputTokens": 8192,
  "capabilities": [
    "chat",
    "web_search",
    "reasoning",
    "deep_thinking"
  ],
  "extra": {
    "pricingNotes": "Sonar 转发后的单价、工具费用和各档请求费尚未逐项公布。按实际账单结算，未预填固定费用。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/perplexity.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `sonar-reasoning-pro` | 128000 / 8192 | USD：未声明 / 未声明 | `modelName`→[p-openapi-v152](../SOURCES.md#p-openapi-v152) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151)、[p-openapi-v152](../SOURCES.md#p-openapi-v152)、[p-python-v152](../SOURCES.md#p-python-v152)、[p-node-v152](../SOURCES.md#p-node-v152)、[p-mapping-v152](../SOURCES.md#p-mapping-v152)、[p-migration-v152](../SOURCES.md#p-migration-v152)、[p-release-v152](../SOURCES.md#p-release-v152)、[p-account-v152](../SOURCES.md#p-account-v152) | partial | `204fc07e305f3932b355e95f04d2877efe93fec5f5edb27a3393da7bda9939d2` |

### compute/model-specs/perplexity.json

[查看配置](../../../../../compute/model-specs/perplexity.json) · [接入面说明](../access/model-specs--perplexity.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/perplexity.json","id":"sonar-reasoning-pro"} -->
```json
{
  "displayName": "Sonar Reasoning Pro",
  "family": "sonar-reasoning",
  "match": {
    "exact": [
      "sonar-reasoning-pro"
    ],
    "patterns": [
      "sonar-reasoning*"
    ]
  },
  "spec": {
    "capabilities": [
      "chat",
      "web_search",
      "reasoning",
      "deep_thinking"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Sonar Reasoning Pro 兼容标识，具体窗口与输出上限取决于接入端。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/perplexity.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `sonar-reasoning-pro` | 未声明 / 未声明 | 非计价主数据 | `id`→[p-openapi-v152](../SOURCES.md#p-openapi-v152)、`spec.supportsReasoning`→[p-release-v152](../SOURCES.md#p-release-v152) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151)、[p-openapi-v152](../SOURCES.md#p-openapi-v152)、[p-python-v152](../SOURCES.md#p-python-v152)、[p-node-v152](../SOURCES.md#p-node-v152)、[p-mapping-v152](../SOURCES.md#p-mapping-v152)、[p-migration-v152](../SOURCES.md#p-migration-v152)、[p-release-v152](../SOURCES.md#p-release-v152)、[p-account-v152](../SOURCES.md#p-account-v152) | partial | `e0a149b3dd0c2280f71b315275dc89ca98cf3f6b78480b940728b823206bb00f` |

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
