# sonar-reasoning-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`sonar-reasoning-pro`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 154 核查

**原厂接入**　确认联网检索和多步推理，未确认可调推理档。同步和流式请求仍走旧兼容通道。转发费率和硬上限待核。 [p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154) [p-mark-v151](../SOURCES.md#p-mark-v151) [p-release-v152](../SOURCES.md#p-release-v152) [p-openapi-v152](../SOURCES.md#p-openapi-v152) [p-price-v154](../SOURCES.md#p-price-v154)

**共享规格**　确认联网检索和多步推理，未确认可调推理档。仅精确匹配，不再覆盖其他 Sonar 型号。未指定统一窗口或输出上限。 [p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154) [p-mark-v151](../SOURCES.md#p-mark-v151) [p-release-v152](../SOURCES.md#p-release-v152) [p-openapi-v152](../SOURCES.md#p-openapi-v152) [p-baselines-v154](../SOURCES.md#p-baselines-v154)

联网检索可返回来源信息。[原厂变更日志](../SOURCES.md#p-release-v152)要求迁移至 `search_results`，客户端不能依赖旧 `citations` 键。搜索由服务端提供，未声明自定义工具支持。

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

## 批次 157 复核

**`compute/providers/perplexity.json`** 官方已结束 Sonar Chat Completions 的独立支持。同步和流式请求继续兼容转派；异步已停止。公开价目未单列旧精确 ID 的转派费率与硬上限，保留已有客户端预算和同步边界。 [p-redispatch-v157](../SOURCES.md#p-redispatch-v157)、[p-current-prices-v157](../SOURCES.md#p-current-prices-v157)、[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)

**`compute/model-specs/perplexity.json`** 官方已结束 Sonar Chat Completions 的独立支持。同步和流式请求继续兼容转派；异步已停止。公开价目未单列旧精确 ID 的转派费率与硬上限，保留已有客户端预算和同步边界。 [p-redispatch-v157](../SOURCES.md#p-redispatch-v157)、[p-current-prices-v157](../SOURCES.md#p-current-prices-v157)、[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)

## 批次 158 复核

**`compute/providers/perplexity.json`** 官方说明旧 Chat 同步或流式请求仍由兼容层改写为 Agent API。迁移表里的 effort 是新接口选项，无法为该旧 ID 证明硬窗口、输出或固定费率。保留本地规划预算。 [p-compat-route-v158](../SOURCES.md#p-compat-route-v158)、[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)、[p-current-prices-v157](../SOURCES.md#p-current-prices-v157)

## 2026-12-26 批次 159 复核

**实际接入** 官方确认旧同步与流式请求继续转发，旧异步停止。现有本地输入与输出预算保留，兼容入口的逐型号上限及账单仍待核。 [p-sonar-edge-v159](../SOURCES.md#p-sonar-edge-v159)、[p-sonar-mapping-v159](../SOURCES.md#p-sonar-mapping-v159)、[p-prices-v159](../SOURCES.md#p-prices-v159)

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
| `sonar-reasoning-pro` | 128000 / 8192 | USD：未声明 / 未声明 | `modelName`→[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)、`capabilities.1`→[p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154)、`capabilities.2`→[p-release-v152](../SOURCES.md#p-release-v152) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151)、[p-openapi-v152](../SOURCES.md#p-openapi-v152)、[p-python-v152](../SOURCES.md#p-python-v152)、[p-node-v152](../SOURCES.md#p-node-v152)、[p-mapping-v152](../SOURCES.md#p-mapping-v152)、[p-migration-v152](../SOURCES.md#p-migration-v152)、[p-release-v152](../SOURCES.md#p-release-v152)、[p-account-v152](../SOURCES.md#p-account-v152)、[p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154)、[p-price-v154](../SOURCES.md#p-price-v154)、[p-redispatch-v157](../SOURCES.md#p-redispatch-v157)、[p-current-prices-v157](../SOURCES.md#p-current-prices-v157)、[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)、[p-compat-route-v158](../SOURCES.md#p-compat-route-v158)、[p-sonar-edge-v159](../SOURCES.md#p-sonar-edge-v159)、[p-sonar-mapping-v159](../SOURCES.md#p-sonar-mapping-v159)、[p-prices-v159](../SOURCES.md#p-prices-v159) | partial | `204fc07e305f3932b355e95f04d2877efe93fec5f5edb27a3393da7bda9939d2` |

### compute/model-specs/perplexity.json

[查看配置](../../../../../compute/model-specs/perplexity.json) · [接入面说明](../access/model-specs--perplexity.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/perplexity.json","id":"sonar-reasoning-pro"} -->
```json
{
  "displayName": "Sonar Reasoning Pro",
  "match": {
    "exact": [
      "sonar-reasoning-pro"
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
| `sonar-reasoning-pro` | 未声明 / 未声明 | 非计价主数据 | `id`→[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157)、`spec.supportsReasoning`→[p-release-v152](../SOURCES.md#p-release-v152)、`spec.capabilities.1`→[p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154)、`spec.capabilities.2`→[p-release-v152](../SOURCES.md#p-release-v152) | [perplexity](../SOURCES.md#perplexity)、[p-mark-v151](../SOURCES.md#p-mark-v151)、[p-how-v151](../SOURCES.md#p-how-v151)、[p-price-v151](../SOURCES.md#p-price-v151)、[p-openapi-v152](../SOURCES.md#p-openapi-v152)、[p-python-v152](../SOURCES.md#p-python-v152)、[p-node-v152](../SOURCES.md#p-node-v152)、[p-mapping-v152](../SOURCES.md#p-mapping-v152)、[p-migration-v152](../SOURCES.md#p-migration-v152)、[p-release-v152](../SOURCES.md#p-release-v152)、[p-account-v152](../SOURCES.md#p-account-v152)、[p-chat-ids-v154](../SOURCES.md#p-chat-ids-v154)、[p-baselines-v154](../SOURCES.md#p-baselines-v154)、[p-redispatch-v157](../SOURCES.md#p-redispatch-v157)、[p-current-prices-v157](../SOURCES.md#p-current-prices-v157)、[p-chat-compatible-v157](../SOURCES.md#p-chat-compatible-v157) | partial | `bf1ae7eb328e3ac74e5cafe927e1e4f130d5bd459cf5974800bc033480cf90bc` |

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
