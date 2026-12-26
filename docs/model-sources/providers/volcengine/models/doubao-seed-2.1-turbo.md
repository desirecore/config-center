# doubao-seed-2.1-turbo：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.1-turbo`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-10-09 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

按量入口使用 doubao-seed-2-1-turbo-260628。官方同时列出 256K 窗口、输入、输出和思维链，各项不能相加。输出按二进制 K 记为 262144，已有窗口 256000 仍按保守预算处理。共享规格的数值不据此提高。基准价格仅指非音频常规推理。[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

## 2026-12-26 批次 151 复核

**共享规格**  按量配置显式绑定 260628 快照，官方为 256K 窗口、最大输出 256K，支持深度思考。更正为 262144，独立套餐合同不受影响。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)

**按量接入**  直连接入明确请求 260628 日期版本。按官方 256K 记 262144 窗口、输入与输出，输入上限仅进 V2 按量接入。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)

## 2026-12-26 批次 154 复核

**北京按量** 本仓精简按量预设。当前按量目录仍有对应版本，不表示上游停服。移出按量预设，仅在此入口登记清退。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v154](../SOURCES.md#ark-eos-v154)

**共享规格** 移出按量预设后取消 Agent 自动选择资格，保留既有版本参数。

## 2026-12-26 批次 159 复核

**compute/model-specs/volcengine.json** 按量方舟目录列 doubao-seed-2-1-turbo-260628，新增精确日期别名并保留本仓短键。旧 Coding Plan 同名套餐已经退场。 [ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、[ark-personal-eos-v159](../SOURCES.md#ark-personal-eos-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.1-turbo"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "火山方舟豆包 Seed 2.1 Turbo，高吞吐低成本生产模型，适合规模化 Agent 和 Coding 调用",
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
    "fast"
  ],
  "inputPrice": 3,
  "outputPrice": 15,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "apiModelId": "doubao-seed-2-1-turbo-260628",
  "extra": {
    "cacheHitPrice": 0.6,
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
| 旧 `doubao-seed-2.1-turbo` | 262144 / 262144 | CNY：3 / 15 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`apiModelId`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`maxOutputTokens`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`extra.cacheHitPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`extra.cacheStoragePricePerMillionTokenHour`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`contextWindow`→[ark-table-v151](../SOURCES.md#ark-table-v151) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `70031be7b192f73ef04a36b5078215c608ff53b4ea5a04cefe31bc8bcb4e0a82` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.1-turbo"} -->
```json
{
  "contextWindow": 256000,
  "maxOutputTokens": 262144,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "fast",
    "long_context"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.1-turbo` | 256000 / 262144 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models) | pending | `ebc959aff5369a94b8cbb9af265d156818367e1288d940b82f7f5d5efa867003` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.1-turbo"} -->
```json
{
  "spec": {
    "contextWindow": 262144,
    "maxOutputTokens": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "multilingual",
      "long_context",
      "tool_use",
      "vision"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 40,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "off",
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultMode": "medium"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.1-turbo` | 262144 / 262144 | 非计价主数据 | `spec.contextWindow`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`spec.maxOutputTokens`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`spec.supportsReasoning`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`match.exact.0`→[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、[ark-personal-eos-v159](../SOURCES.md#ark-personal-eos-v159) | partial | `540f3d5a24a5983a00b41e1a38116308311e893fffe0b0be70f035baed131a7d` |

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
