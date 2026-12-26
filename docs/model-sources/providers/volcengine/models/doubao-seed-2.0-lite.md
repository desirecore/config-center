# doubao-seed-2.0-lite：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-lite`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-10-09 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

按量接入只核对常规在线推理输入不超过 32K 的非音频基础费率。更高阶梯、音频与缓存另计，短名与日期快照的映射仍待验。[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

## 2026-12-26 批次 151 复核

**共享规格**  官方 260428 版与已退役的 260215 版限制按日期区分，仍缺该短名与日期 ID 的固定关系，暂不覆盖共享 32000 输出。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)

## 2026-12-26 批次 152 复核

**共享规格**  明确绑定 doubao-seed-2-0-lite-260428，共享窗口和输出按 256K、128K 更正为 262144、131072。260215 版本单独保留历史身份。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-mini-v152](../SOURCES.md#ark-sdk-mini-v152)

**北京按量 API**  直连保留菜单短名，实际请求 doubao-seed-2-0-lite-260428。最大输入 224K 单列，常规在线非音频、音频和缓存费用分别记录。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)

按量实际版本为 260428。官方按 256K、224K、128K 分列总窗口、最大输入、最大输出，采用方舟 Chat 文档中的二进制 K 口径，分别为 262144、229376、131072。共享规格不填独立输入限制。旧 260215 版独立精确匹配，不将当前限制套给已停止的版本。

## 2026-12-26 批次 154 复核

**北京按量** 本仓精简按量预设。当前按量目录仍有对应版本，不表示上游停服。移出按量预设，仅在此入口登记清退。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v154](../SOURCES.md#ark-eos-v154)

## 2026-12-26 批次 159 复核

**compute/model-specs/volcengine.json** 方舟北京按量模型表列 260428 日期版，Chat API 默认 temperature 为 1.0。共享短键继续精确对应日期版本。 [ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-lite"} -->
```json
{
  "apiModelId": "doubao-seed-2-0-lite-260428",
  "serviceType": [
    "chat"
  ],
  "description": "豆包 Seed 2.0 Lite，按量请求使用 260428 长期支持版，支持文本、图像、音频和视频。",
  "contextWindow": 262144,
  "maxOutputTokens": 131072,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision",
    "audio_understanding",
    "video_understanding"
  ],
  "inputPrice": 0.6,
  "outputPrice": 3.6,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32000,
        "inputPrice": 0.6,
        "outputPrice": 3.6
      },
      {
        "maxInputTokens": 128000,
        "inputPrice": 0.9,
        "outputPrice": 5.4
      },
      {
        "maxInputTokens": 256000,
        "inputPrice": 1.8,
        "outputPrice": 10.8
      }
    ],
    "pricingNotes": "北京方舟常规在线推理，人民币每百万 token。按 ≤32K、>32K 至 128K、>128K 至 256K 区分，音频输入 9/13.5/27，非音频缓存命中 0.12/0.18/0.36，音频缓存命中 1.8/2.7/5.4。缓存存储每百万 token 每小时 0.017 元。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-lite` | 262144 / 131072 | CNY：0.6 / 3.6 | `inputPrice`→[ark-fees-v152](../SOURCES.md#ark-fees-v152)、`outputPrice`→[ark-fees-v152](../SOURCES.md#ark-fees-v152)、`apiModelId`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`contextWindow`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`maxOutputTokens`→[ark-registry-v152](../SOURCES.md#ark-registry-v152) | [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `035e0ea8778db1d3aae8601dda238e4c831ea7f2e03b716e11da4aaad7894df2` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-lite"} -->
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
| 旧 `doubao-seed-2.0-lite` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models) | pending | `1b2641bdca614aea9f263b5ba9765a0b956a20298767a2749fd5f70e09c1210d` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-lite"} -->
```json
{
  "spec": {
    "contextWindow": 262144,
    "maxOutputTokens": 131072,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "multilingual",
      "long_context",
      "tool_use",
      "vision",
      "audio_understanding",
      "video_understanding"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 1,
    "description": "豆包 Seed 2.0 全模态均衡模型，支持视频/图像/音频/文本统一理解",
    "supportsReasoning": true
  },
  "match.exact.1": "doubao-seed-2-0-lite-260428"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-lite` | 262144 / 131072 | 非计价主数据 | `match.exact.1`→[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、`spec.contextWindow`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`spec.maxOutputTokens`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`spec.supportsReasoning`→[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、`spec.defaultTemperature`→[ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159) | [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-mini-v152](../SOURCES.md#ark-sdk-mini-v152)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159) | partial | `52740570306a786dabd31f391cd1b01e9b7cb84242635161ca2e15bea853472b` |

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
