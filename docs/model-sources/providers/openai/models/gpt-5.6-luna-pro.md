# gpt-5.6-luna-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.6-luna-pro`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂说明 Pro 是支持型号上的 reasoning.mode，独立 Pro ID 页返回 404。保留精确平台历史标识作为兼容预算，无法把基础型号的窗口、输出、可用性直接认定为该标识的合同。 [o-56pro-v151](../SOURCES.md#o-56pro-v151) [o-56-v151](../SOURCES.md#o-56-v151) [o-gpt-5-6-luna-pro-v151](../SOURCES.md#o-gpt-5-6-luna-pro-v151)

## 适用接入面

- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.6-luna-pro"} -->
```json
{
  "spec.contextWindow": 1050000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "long_context",
    "tool_use",
    "agent",
    "fast"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-07-09",
  "spec.description": "GPT-5.6 Luna Pro 为历史平台标识，未证实可直接作为原厂模型 ID。保留本仓兼容预算。",
  "match": {
    "exact": [
      "gpt-5.6-luna-pro"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-luna-pro` | 1050000 / 128000 | 非计价主数据 | 待核实 | [openai-models](../SOURCES.md#openai-models)、[o-56pro-v151](../SOURCES.md#o-56pro-v151)、[o-56-v151](../SOURCES.md#o-56-v151)、[o-gpt-5-6-luna-pro-v151](../SOURCES.md#o-gpt-5-6-luna-pro-v151) | pending | `851bb7f424db0f5bc854f6a9a71a54f0c0484f93b124c5328df0f49dd3628769` |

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
