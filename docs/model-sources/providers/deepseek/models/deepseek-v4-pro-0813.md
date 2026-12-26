# deepseek-v4-pro-0813：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v4-pro-0813`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/model-specs/deepseek.json](../access/model-specs--deepseek.md)

## 2026-12-26 批次 151 复核

**共享规格**　官方价格页将直连 Pro 映射到 0813 版本。1M 上下文和 384K 输出按十进制，支持思考。权重最大位置数独立，不改变套餐限额。 [ds-now-v151](../SOURCES.md#ds-now-v151) [ds-0813-v151](../SOURCES.md#ds-0813-v151) [ds-aug-v151](../SOURCES.md#ds-aug-v151)

## 批次 157 复核

**`compute/model-specs/deepseek.json`** 原厂权重的最大位置数为 1048576。原厂按量对应 0813；百炼独立接入不得被原厂窗口取代。 [ds-weights-0813-v157](../SOURCES.md#ds-weights-0813-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

## 2026-12-26 批次 158 复核

**共享规格** 原厂采样取决于模型与思考模式。0813 评测参数只描述评测环境，移除共享温度。 [ds-identities-v158](../SOURCES.md#ds-identities-v158)、[ds-thinking-api-v158](../SOURCES.md#ds-thinking-api-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-v4-pro-0813"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 384000,
    "capabilities": [
      "chat",
      "reasoning",
      "deep_thinking",
      "code",
      "math",
      "science",
      "multilingual",
      "tool_use"
    ],
    "serviceType": [
      "chat",
      "reasoning"
    ],
    "supportsReasoning": true,
    "extra": {
      "supportsThinking": true,
      "thinkingDefault": true
    },
    "description": "DeepSeek V4 Pro 0813 版本，1.6T MoE 架构，100 万上下文"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-pro-0813` | 1000000 / 384000 | 非计价主数据 | `id`→[deepseek-pricing](../SOURCES.md#deepseek-pricing)、`spec.contextWindow`→[ds-now-v151](../SOURCES.md#ds-now-v151)、`spec.maxOutputTokens`→[ds-now-v151](../SOURCES.md#ds-now-v151)、`spec.supportsReasoning`→[ds-now-v151](../SOURCES.md#ds-now-v151) | [deepseek-pricing](../SOURCES.md#deepseek-pricing)、[ds-now-v151](../SOURCES.md#ds-now-v151)、[ds-0813-v151](../SOURCES.md#ds-0813-v151)、[ds-aug-v151](../SOURCES.md#ds-aug-v151)、[ds-weights-0813-v157](../SOURCES.md#ds-weights-0813-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)、[ds-identities-v158](../SOURCES.md#ds-identities-v158)、[ds-thinking-api-v158](../SOURCES.md#ds-thinking-api-v158) | partial | `aabe73ea6c0505e950690a3a1ef7e20c45c7b5f01551a154f83bf5609cbc974b` |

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
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
