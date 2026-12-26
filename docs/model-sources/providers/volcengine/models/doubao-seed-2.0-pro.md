# doubao-seed-2.0-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-pro`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-08-08 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

按量接入只核对常规在线推理输入不超过 32K 的非音频基础费率。更高阶梯、音频与缓存另计，短名与日期快照的映射仍待验。[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

## 2026-12-26 批次 151 复核

**共享规格**  260215 版将于 2027 年 1 月 22 日停止服务。未核实该短名是否指定此版本，不把公告日期或固定采样参数套给共享短名。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)

## 2026-12-26 批次 152 复核

**共享规格**  官方 AgentKit 配置确有该短名。其沙箱预算不能证明按量参数，未将 260215 的下线时间设置为全局退役日。 [ark-sdk-agentkit-v152](../SOURCES.md#ark-sdk-agentkit-v152)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)

**北京按量 API**  官方仍列 260215，但指定版本已进入下线周期。保留现有短名并提示 2027-01-22 14:00 北京时间下线计划，不擅自迁移或锁定版本。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-agentkit-v152](../SOURCES.md#ark-sdk-agentkit-v152)

## 2026-12-26 批次 154 复核

**北京按量** 260215 快照将于北京时间 2027-01-22 14:00 停服。提前撤下短名与日期 ID，不自动指定替换版本。移出按量预设，仅在此入口登记清退。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

**共享规格** 260215 快照将于北京时间 2027-01-22 14:00 停服。提前撤下短名与日期 ID，不自动指定替换版本。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "豆包 Seed 2.0 Pro。260215 版本计划于北京时间 2027-01-22 14:00 停服，具体接入点请核实版本。",
  "contextWindow": 256000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision"
  ],
  "inputPrice": 3.2,
  "outputPrice": 16,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32000,
        "inputPrice": 3.2,
        "outputPrice": 16
      },
      {
        "maxInputTokens": 128000,
        "inputPrice": 4.8,
        "outputPrice": 24
      },
      {
        "maxInputTokens": 256000,
        "inputPrice": 9.6,
        "outputPrice": 48
      }
    ]
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-pro` | 256000 / 128000 | CNY：3.2 / 16 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226) | [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-agentkit-v152](../SOURCES.md#ark-sdk-agentkit-v152)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `69b605947df141abb2078d33347e06087d1479344cd9bcdeddd4fbe1a7f1f316` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-pro"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "code",
    "reasoning",
    "chat",
    "long_context",
    "vision"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-pro` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models) | pending | `bca01f9e9cb8fefe1f9cc5d9538413d31e19b32580ff571a1580a7e98f9eeb6b` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-pro"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-pro` | 256000 / 128000 | 非计价主数据 | `id`→[ark-sdk-agentkit-v152](../SOURCES.md#ark-sdk-agentkit-v152) | [ark-sdk-agentkit-v152](../SOURCES.md#ark-sdk-agentkit-v152)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-chat-v151](../SOURCES.md#ark-chat-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `c52ee1a4aeac2bfc39f6be7e0b096ece2105ab075af96b3a7287378f5709f702` |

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
