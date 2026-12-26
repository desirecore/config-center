# doubao-seed-2.0-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-mini`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

按量接入只核对常规在线推理输入不超过 32K 的非音频基础费率。更高阶梯、音频与缓存另计，短名与日期快照的映射仍待验。[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

个人版套餐列明 256K 窗口、128K 最大输出，支持文本、图片、视频及音频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 151 复核

**共享规格**  个人套餐确认该短名，按量另有 260428 版本。没有证据证明共享 32000 输出适用于所有版本，不以套餐上限覆盖。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-mini"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "火山引擎豆包 Seed 2.0 全模态轻量模型，256K上下文，低延迟高并发，支持全模态理解",
  "contextWindow": 256000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision",
    "audio_understanding",
    "video_understanding",
    "fast"
  ],
  "inputPrice": 0.2,
  "outputPrice": 2,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32000,
        "inputPrice": 0.2,
        "outputPrice": 2
      },
      {
        "maxInputTokens": 128000,
        "inputPrice": 0.4,
        "outputPrice": 4
      },
      {
        "maxInputTokens": 256000,
        "inputPrice": 0.8,
        "outputPrice": 8
      }
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-mini` | 256000 / 128000 | CNY：0.2 / 2 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226) | [ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `d23c0d95874871e1df52a7127488107dfbb7e6823434ab4906fe1429ae720e9d` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-mini"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.maxOutputTokens": 32000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision",
    "audio_understanding",
    "video_understanding",
    "fast"
  ],
  "spec.defaultTemperature": 1
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-mini` | 256000 / 32000 | 非计价主数据 | `id`→[ark-cp-v151](../SOURCES.md#ark-cp-v151) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | partial | `ed4e6b530891073e23b5a274d02fea972188c593ff3c951b1ae43d872c05b732` |

### compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-mini"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版，豆包 Seed 2.0 Mini，按套餐额度抵扣。",
  "contextWindow": 262144,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "vision",
    "video_understanding",
    "audio_understanding",
    "long_context"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-mini` | 262144 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`contextWindow`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`maxOutputTokens`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | [ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `3758cca8d56eac03269edee1ef45cb3752327164f27ed962b299a3b8dc1614ce` |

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
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
