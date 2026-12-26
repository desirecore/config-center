# qwen-omni-turbo：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen-omni-turbo`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

百炼已将该精确 ID 列入 2026-10-10 已下线清单。北京按量入口撤下旧预设并登记已公告的同型号别名与快照。共享规格仅供历史解析，原始预算与能力未重新核实。 [ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

下线前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/dashscope.json","id":"qwen-omni-turbo"} -->
```json
{
  "contextWindow": 32768,
  "maxOutputTokens": 2048,
  "serviceType": [
    "omni"
  ],
  "capabilities": [
    "chat",
    "vision",
    "tts",
    "asr",
    "multimodal",
    "tool_use"
  ],
  "defaultTemperature": 0.7,
  "defaultTopP": 0.01
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-omni-turbo` | 32768 / 2048 | CNY：未声明 / 未声明 | `modelName`→[qwen-pricing](../SOURCES.md#qwen-pricing) | [qwen-pricing](../SOURCES.md#qwen-pricing) | partial | `56ef481fe082dd0a1f804dc04d548092f30ece58f5a169227a9f4632dfd4f5aa` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen-omni-turbo"} -->
```json
{
  "spec.contextWindow": 32768,
  "spec.maxOutputTokens": 2048,
  "spec.serviceType": [
    "omni"
  ],
  "spec.capabilities": [
    "chat",
    "vision",
    "tts",
    "asr",
    "multimodal",
    "tool_use"
  ],
  "spec.defaultTemperature": 0.7
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-omni-turbo` | 32768 / 2048 | 非计价主数据 | `id`→[ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226) | historical | `801c093ebd3df7df5219d4468a32335adf74ef99c792ed6f37fc133e88226b7d` |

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
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
