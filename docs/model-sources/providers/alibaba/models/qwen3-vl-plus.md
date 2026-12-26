# qwen3-vl-plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-vl-plus`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 262144，单次输出上限 32768。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。北京支持图文和视频输入、函数调用和结构化输出，不支持联网搜索。北京按量基础价每百万 token 输入 1 元，输出 10 元。按输入 32000、128000、256000 三档，整单适用 1/10、1.5/15、3/30 元，输出含思考和回答。计费表未说明超过 256000 输入的处理方式。 [ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) [ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)

百炼按量 API 公告列入 2027-03-01 计划下线名单，2026-12-30 停止新购，时间以实际变更为准。此处仅记录预告，不延伸到套餐。 [ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226)

## 适用接入面

- 历史接入 [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/providers/dashscope.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-03-01，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#ali-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#ali-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/dashscope.json","id":"qwen3-vl-plus"} -->
```json
{
  "contextWindow": 262144,
  "maxOutputTokens": 32768,
  "serviceType": [
    "vision"
  ],
  "capabilities": [
    "chat",
    "vision",
    "image_understanding",
    "ocr",
    "chart_analysis",
    "tool_use"
  ],
  "inputPrice": 1,
  "outputPrice": 10,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 32000,
      "inputPrice": 1,
      "outputPrice": 10,
      "thinkingOutputPrice": 10
    },
    {
      "maxInputTokens": 128000,
      "inputPrice": 1.5,
      "outputPrice": 15,
      "thinkingOutputPrice": 15
    },
    {
      "maxInputTokens": 256000,
      "inputPrice": 3,
      "outputPrice": 30,
      "thinkingOutputPrice": 30
    }
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `qwen3-vl-plus` | 262144 / 32768 | CNY：1 / 10 | `modelName`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`contextWindow`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`maxOutputTokens`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`inputPrice`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`outputPrice`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`extra.pricingTiers`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[bailian-qwen3-vl-plus-caps](../SOURCES.md#bailian-qwen3-vl-plus-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)、[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226) | partial | `44f2892c3f7e0874ec3fa9708e46220daf8a5f6c92075b7115d2686e577c3b5b` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。随共享规格继承。本接入是华北 2（北京）兼容端点，型号页北京地域 Function Calling 支持。依据：[bailian-qwen3-vl-plus-caps](../SOURCES.md#bailian-qwen3-vl-plus-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-vl-plus"} -->
```json
{
  "spec.contextWindow": 262144,
  "spec.maxOutputTokens": 32768,
  "spec.serviceType": [
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "vision",
    "image_understanding",
    "ocr",
    "chart_analysis",
    "tool_use"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-vl-plus` | 262144 / 32768 | 非计价主数据 | `id`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`spec.contextWindow`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、`spec.maxOutputTokens`→[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[bailian-qwen3-vl-plus-caps](../SOURCES.md#bailian-qwen3-vl-plus-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)、[ali-qwen3-vl-plus-20261226](../SOURCES.md#ali-qwen3-vl-plus-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | historical | `8d7bc60bff082d11b0c1d4122ff5c73b13cd2608fbdda825a18dedc1cc2e3639` |

- 2026-10-05 工具调用核对：`spec.capabilities` 增加 `tool_use`。百炼型号页模型能力表：华北 2（北京）Function Calling 支持，新加坡、法兰克福、弗吉尼亚、中国香港不支持；Function Calling 指南的支持清单列有 Qwen3-VL-Plus 系列。标签按北京地域记，其他地域接入不适用。依据：[bailian-qwen3-vl-plus-caps](../SOURCES.md#bailian-qwen3-vl-plus-caps)、[bailian-function-calling](../SOURCES.md#bailian-function-calling)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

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
