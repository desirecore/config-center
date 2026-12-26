# claude-opus-4-7：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`claude-opus-4-7`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂 1M 窗口、128K 输出按十进制取 1000000 和 128000。支持自适应思考，非默认采样参数会引发 400。移除原有空温度值。 [a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151) [a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151)

## 适用接入面

- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-opus-4-7"} -->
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
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "spec.extra.adaptiveThinking": true,
  "spec.extra.samplingParametersDeprecated": true,
  "spec.description": "Anthropic 当前最强通用模型，适合复杂推理和智能体编码任务",
  "match": {
    "patterns": [
      "claude-opus-4-7*"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-opus-4-7` | 1000000 / 128000 | 非计价主数据 | `id`→[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、`spec.contextWindow`→[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、`spec.maxOutputTokens`→[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、`spec.supportsReasoning`→[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、`spec.extra.adaptiveThinking`→[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、`spec.extra.samplingParametersDeprecated`→[a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151) | [claude-models](../SOURCES.md#claude-models)、[a-opus-4-7-v151](../SOURCES.md#a-opus-4-7-v151)、[a-retire-archive-v151](../SOURCES.md#a-retire-archive-v151) | partial | `4ce11fde3dc34f4c3bed42ad14c06b72572a07d280a439b081679229fb9a290f` |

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
