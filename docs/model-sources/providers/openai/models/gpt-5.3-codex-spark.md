# gpt-5.3-codex-spark：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.3-codex-spark`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　发布公告列明最初 128k 文本窗口，按十进制保留 128000。Codex 已于 2026-09-14 退役 Spark，关闭自动选择，保留历史规格。通用 API 型号地址返回 404。 [o-code-v151](../SOURCES.md#o-code-v151) [o-spark-v151](../SOURCES.md#o-spark-v151) [o-gpt-5-3-codex-spark-v151](../SOURCES.md#o-gpt-5-3-codex-spark-v151)

## 适用接入面

- [ChatGPT 登录的 Codex（已退役）](../access/providers--openai-codex.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

OpenAI 已于 2026-09-14 停止通过 ChatGPT 登录的 Codex 提供此模型。下方是退役前配置快照，参数仍属当时待核实范围。参见[订阅模型退役记录](../SOURCES.md#openai-codex-retirements-20261130)。

```json
{
  "contextWindow": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "tool_use",
    "fast"
  ]
}
```

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.3-codex-spark"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "tool_use",
    "fast"
  ],
  "routing.tier": "lightweight",
  "routing.routingPriority": 30,
  "routing.eligibleForAgent": false,
  "routing.reasoning": {
    "supportedModes": [
      "auto"
    ],
    "defaultMode": "auto"
  },
  "routing": {
    "tier": "lightweight",
    "routingPriority": 30,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto"
      ],
      "defaultMode": "auto"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.3-codex-spark` | 128000 / 未声明 | 非计价主数据 | `id`→[o-code-v151](../SOURCES.md#o-code-v151)、`spec.contextWindow`→[o-spark-v151](../SOURCES.md#o-spark-v151) | [openai-models](../SOURCES.md#openai-models)、[o-code-v151](../SOURCES.md#o-code-v151)、[o-spark-v151](../SOURCES.md#o-spark-v151)、[o-gpt-5-3-codex-spark-v151](../SOURCES.md#o-gpt-5-3-codex-spark-v151) | historical | `5d7892997db6f0647d61e56504a319e02091e0d1647139abb136c6bcb892f19a` |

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
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
