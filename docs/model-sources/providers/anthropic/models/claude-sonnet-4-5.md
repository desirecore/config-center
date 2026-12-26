# claude-sonnet-4-5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-sonnet-4-5`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　Sonnet 4.5 的 1M 测试窗口已撤销，最终标准窗口 200k 按十进制记为 200000。日期版和无日期版均于 2026-11-30 退役，仅保留历史规格。 [a-retirement-v151](../SOURCES.md#a-retirement-v151) [a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151)

## 适用接入面

- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-sonnet-4-5"} -->
```json
{
  "spec.contextWindow": 200000,
  "spec.maxOutputTokens": 64000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": 1,
  "spec.description": "Claude Sonnet 4.5，1M 测试窗口已撤回，原厂 API 已于 2026-11-30 停服",
  "match": {
    "patterns": [
      "claude-sonnet-4-5*"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet-4-5` | 200000 / 64000 | 非计价主数据 | `id`→[a-retirement-v151](../SOURCES.md#a-retirement-v151)、`spec.contextWindow`→[a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151) | [claude-models](../SOURCES.md#claude-models)、[a-retirement-v151](../SOURCES.md#a-retirement-v151)、[a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151) | historical | `5c5cf5bc50c8a3bd2e1c3ded8a780a1a51dd5a06499fca5d78ace1004193572b` |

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
  "supplier": "anthropic",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
