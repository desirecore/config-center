# doubao-seed-2.1-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.1-pro`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- 历史接入 [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

按量入口使用 doubao-seed-2-1-pro-260628。官方同时列出 256K 窗口、输入、输出和思维链，各项不能相加。输出按二进制 K 记为 262144，已有窗口 256000 仍按保守预算处理。共享规格的数值不据此提高。基准价格仅指非音频常规推理。[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

个人版套餐列明 1024K 窗口、256K 最大输出，支持文本、图片、视频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 151 复核

**共享规格**  按量配置显式绑定 260628 快照，官方为 256K 窗口、最大输出 256K，支持深度思考。更正为 262144，独立套餐合同不受影响。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)

**按量接入**  直连接入明确请求 260628 日期版本。按官方 256K 记 262144 窗口、输入与输出，输入上限仅进 V2 按量接入。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)

## 2026-12-26 批次 152 复核

**北京个人套餐**  个人套餐预算取 1024000 / 256000。独立套餐表公布 1024K / 256K，按量的 260628 不适用于个人套餐。字段按官方套餐 K 表与 Pi 同名示例均可支持的预算登记，不声称示例就是上游硬上限。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)

## 2026-12-26 批次 154 复核

**北京按量** 本仓精简按量预设。当前按量目录仍有对应版本，不表示上游停服。移出按量预设，仅在此入口登记清退。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v154](../SOURCES.md#ark-eos-v154)

**个人套餐** 按套餐收敛固定选项，移除此预设。当前套餐目录仍列该名称，未认定原厂或其他入口下线。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-eos-v154](../SOURCES.md#ark-cp-eos-v154)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "火山方舟豆包 Seed 2.1 Pro，生产级 Coding、Agent 与多模态旗舰模型",
  "contextWindow": 262144,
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
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.1-pro` | 262144 / 262144 | CNY：6 / 30 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`apiModelId`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`maxOutputTokens`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`extra.cacheHitPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`extra.cacheStoragePricePerMillionTokenHour`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`contextWindow`→[ark-table-v151](../SOURCES.md#ark-table-v151) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `da1e1002848e8af0fd25cee1be089070aa446c392815383245e55a62a74ce42d` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "火山方舟 Coding Plan，豆包 Seed 2.1 Pro，生产级 Coding 与 Agent 模型",
  "contextWindow": 1024000,
  "maxOutputTokens": 256000,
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
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.1-pro` | 1024000 / 256000 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`maxOutputTokens`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`contextWindow`→[ark-cp-v152](../SOURCES.md#ark-cp-v152) | [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `1ea7447ae286bc6aaf07189c7246fc5c0259685c991ee276bc4c64da10412ddf` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.1-pro"} -->
```json
{
  "spec": {
    "serviceType": [
      "chat",
      "reasoning",
      "vision"
    ],
    "description": "火山方舟豆包 Seed 2.1 Pro，生产级 Coding、Agent 与多模态旗舰模型",
    "contextWindow": 262144,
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
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.1-pro` | 262144 / 262144 | 非计价主数据 | `id`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`spec.contextWindow`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`spec.maxOutputTokens`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`spec.supportsReasoning`→[ark-table-v151](../SOURCES.md#ark-table-v151) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | partial | `da392ec40c85304034fd236c91c220683e06a8790fb0c3697a90fabb269c2d3a` |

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
