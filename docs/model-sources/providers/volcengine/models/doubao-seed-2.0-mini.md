# doubao-seed-2.0-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-mini`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

按量接入只核对常规在线推理输入不超过 32K 的非音频基础费率。更高阶梯、音频与缓存另计，短名与日期快照的映射仍待验。[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

个人版套餐列明 256K 窗口、128K 最大输出，支持文本、图片、视频及音频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 151 复核

**共享规格**  个人套餐确认该短名，按量另有 260428 版本。没有证据证明共享 32000 输出适用于所有版本，不以套餐上限覆盖。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)

## 2026-12-26 批次 152 复核

**共享规格**  明确绑定 doubao-seed-2-0-mini-260428，共享窗口和输出按 256K、128K 更正为 262144、131072。260215 版本单独保留历史身份。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-mini-v152](../SOURCES.md#ark-sdk-mini-v152)

**北京按量 API**  直连保留菜单短名，实际请求 doubao-seed-2-0-mini-260428。最大输入 224K 单列，常规在线非音频、音频和缓存费用分别记录。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)

按量实际版本为 260428。官方按 256K、224K、128K 分列总窗口、最大输入、最大输出，采用方舟 Chat 文档中的二进制 K 口径，分别为 262144、229376、131072。共享规格不填独立输入限制。旧 260215 版独立精确匹配，不将当前限制套给已停止的版本。

## 2026-12-26 批次 154 复核

**北京按量** 本仓精简按量预设。当前按量目录仍有对应版本，不表示上游停服。移出按量预设，仅在此入口登记清退。 [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-eos-v154](../SOURCES.md#ark-eos-v154)

**个人套餐** 按套餐收敛固定选项，移除此预设。当前套餐目录仍列该名称，未认定原厂或其他入口下线。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-eos-v154](../SOURCES.md#ark-cp-eos-v154)

## 2026-12-26 批次 159 复核

**compute/model-specs/volcengine.json** 方舟北京按量模型表列 260428 日期版，Chat API 默认 temperature 为 1.0。共享短键继续精确对应日期版本。 [ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-mini"} -->
```json
{
  "apiModelId": "doubao-seed-2-0-mini-260428",
  "serviceType": [
    "chat"
  ],
  "description": "豆包 Seed 2.0 Mini，按量请求使用 260428 长期支持版，支持文本、图像、音频和视频。",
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
    ],
    "pricingNotes": "北京方舟常规在线推理，人民币每百万 token。按 ≤32K、>32K 至 128K、>128K 至 256K 区分，音频输入 3/6/12，非音频缓存命中 0.04/0.08/0.16，音频缓存命中 0.6/1.2/2.4。缓存存储每百万 token 每小时 0.017 元。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-mini` | 262144 / 131072 | CNY：0.2 / 2 | `inputPrice`→[ark-fees-v152](../SOURCES.md#ark-fees-v152)、`outputPrice`→[ark-fees-v152](../SOURCES.md#ark-fees-v152)、`apiModelId`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`contextWindow`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`maxOutputTokens`→[ark-registry-v152](../SOURCES.md#ark-registry-v152) | [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `79cded4387d68410e7afaaff6e3bcd255610e4c282e909bc86b1bcfa180a0ce3` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-mini"} -->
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
      "video_understanding",
      "fast"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 1,
    "description": "豆包 Seed 2.0 全模态轻量模型，低延迟高并发，支持全模态理解",
    "supportsReasoning": true
  },
  "match.exact.1": "doubao-seed-2-0-mini-260428"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-mini` | 262144 / 131072 | 非计价主数据 | `id`→[ark-cp-v151](../SOURCES.md#ark-cp-v151)、`match.exact.1`→[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、`spec.contextWindow`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`spec.maxOutputTokens`→[ark-registry-v152](../SOURCES.md#ark-registry-v152)、`spec.supportsReasoning`→[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、`spec.defaultTemperature`→[ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159) | [ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-chat-params-v152](../SOURCES.md#ark-chat-params-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-sdk-mini-v152](../SOURCES.md#ark-sdk-mini-v152)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-chat-defaults-v159](../SOURCES.md#ark-chat-defaults-v159)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159) | partial | `f5de0dc569921df991795edb6c1efdba44510f0c56261a2848cf3a38b4167873` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-mini"} -->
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
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-mini` | 262144 / 131072 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`contextWindow`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、`maxOutputTokens`→[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226) | [ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `3758cca8d56eac03269edee1ef45cb3752327164f27ed962b299a3b8dc1614ce` |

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
