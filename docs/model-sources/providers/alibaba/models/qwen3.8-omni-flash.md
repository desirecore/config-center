# qwen3.8-omni-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.8-omni-flash`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

非实时模型支持文本、图像、音视频输入，输出文本。1M 窗口按十进制记 1000000，非思考、思考的输入上限为 991808、983616，最大输出 131072。 [ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)

北京中国内地档每百万 token 输入、输出、缓存读为 0.8、2.7、0.1 元。 [ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen3.8-omni-flash"} -->
```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 131072,
  "serviceType": [
    "chat",
    "vision"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "audio_understanding",
    "video_understanding",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.8,
  "outputPrice": 2.7,
  "extra.cachedInputPrice": 0.1
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-omni-flash` | 1000000 / 131072 | CNY：0.8 / 2.7 | `contextWindow`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`extra.cachedInputPrice`→[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226)、`inputPrice`→[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226)、`maxOutputTokens`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`modelName`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`outputPrice`→[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) | [qwen-models](../SOURCES.md#qwen-models), [qwen-omni](../SOURCES.md#qwen-omni), [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) | partial | `4ceed292c08cabaf22bf8b9a8f026826d93f14c19257c57fc84b7f431f45de40` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.8-omni-flash"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 131072,
  "spec.serviceType": [
    "chat",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "vision",
    "audio_understanding",
    "video_understanding",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-omni-flash` | 1000000 / 131072 | 非计价主数据 | `id`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`spec.contextWindow`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`spec.maxOutputTokens`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226)、`spec.supportsReasoning`→[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226) | [qwen-models](../SOURCES.md#qwen-models), [qwen-omni](../SOURCES.md#qwen-omni)、[ali-qwen3-8-omni-flash-20261226](../SOURCES.md#ali-qwen3-8-omni-flash-20261226) | partial | `5d6ecfabec1d9f2f1f0bff4c7117dddbc7de5b52b96cbd1add473df700b799b4` |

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
