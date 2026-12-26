# claude-sonnet：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-sonnet`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　Sonnet 仅用于该家族的本地兜底匹配，官方型号页按具体代际列出限制。Claude Code 的动态别名会滚动升级，不能据此为此短名确认统一的窗口、输出或推理合同。 [a-overview-v151](../SOURCES.md#a-overview-v151) [a-code-models-v151](../SOURCES.md#a-code-models-v151)

## 适用接入面

- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-sonnet"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "computer_use",
    "long_context"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet` | 1000000 / 128000 | 非计价主数据 | 待核实 | [claude-models](../SOURCES.md#claude-models)、[a-overview-v151](../SOURCES.md#a-overview-v151)、[a-code-models-v151](../SOURCES.md#a-code-models-v151) | pending | `bdaa3e39ce61e66080d750c4d14c9dbf68ab5be92b5295076f71b48859a44d30` |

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
