# doubao-seed-2.1-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.1-pro`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

按量入口使用 doubao-seed-2-1-pro-260628。官方同时列出 256K 窗口、输入、输出和思维链，各项不能相加。输出按二进制 K 记为 262144，已有窗口 256000 仍按保守预算处理。共享规格的数值不据此提高。基准价格仅指非音频常规推理。[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

个人版套餐列明 1024K 窗口、256K 最大输出，支持文本、图片、视频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "火山方舟豆包 Seed 2.1 Pro，生产级 Coding、Agent 与多模态旗舰模型",
  "contextWindow": 256000,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "multilingual",
    "long_context",
    "tool_use",
    "agent",
    "deep_thinking"
  ],
  "inputPrice": 6,
  "outputPrice": 30,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "apiModelId": "doubao-seed-2-1-pro-260628",
  "extra": {
    "cacheHitPrice": 1.2,
    "cacheStoragePricePerMillionTokenHour": 0.017,
    "supportsResponsesApi": true,
    "supportsChatApi": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.1-pro` | 256000 / 262144 | CNY：6 / 30 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`apiModelId`→[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、`maxOutputTokens`→[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、`extra.cacheHitPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`extra.cacheStoragePricePerMillionTokenHour`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226) | [ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `10fadd132f559bb4da401bc244f00c2e190639129b1d204a1e1f461976092c54` |

### compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "火山方舟 Coding Plan，豆包 Seed 2.1 Pro，生产级 Coding 与 Agent 模型",
  "contextWindow": 1048576,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context",
    "video_understanding"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.1-pro` | 1048576 / 262144 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`contextWindow`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`maxOutputTokens`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | [ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `ab2d038ab3fa8d7d10c9a0dda9fd4f79edf2abaa260c9db85cccec428ebcf3ff` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.maxOutputTokens": 262144,
  "spec.serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "multilingual",
    "long_context",
    "tool_use",
    "agent",
    "deep_thinking"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.1-pro` | 256000 / 262144 | 非计价主数据 | `id`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | [volcengine-models](../SOURCES.md#volcengine-models)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | partial | `0f99e47b8ecba9cdbff037f8d1bc1852e8ada369754b595bfcbde49a9c8809db` |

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
