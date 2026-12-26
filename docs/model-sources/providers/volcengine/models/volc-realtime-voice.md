# volc-realtime-voice：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`volc-realtime-voice`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  豆包端到端语音要求独立 WebSocket 会话 /api/v3/realtime/dialogue，未证实本地短名可用或可走通用对话协议。 [ark-speech-v151](../SOURCES.md#ark-speech-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  VeADK 配置与原厂文档均要求独立实时语音 WebSocket，无法用现有对话端点替代。V1 禁止菜单选用，V2 拒绝未适配协议。 [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-voice-v152](../SOURCES.md#ark-voice-v152)

**共享规格**  VeADK 配置与原厂文档均要求独立实时语音 WebSocket，无法用现有对话端点替代。保留本地标识，不据接口说明补模型事实。 [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-voice-v152](../SOURCES.md#ark-voice-v152)

v10.0.225 的原始对话入口没有为此短名提供所需协议。V1 的 `extra.deprecated` 仅用于选择器，不能保证阻断显式调用。候选 V2 在协议层标记 `unsupported`。

## 2026-12-26 批次 154 复核

**北京按量** 实时语音使用独立的 OpenSpeech 双向会话。当前通用对话协议不能承载此接口。移出按量预设，仅在此入口登记清退。 [ark-voice-v152](../SOURCES.md#ark-voice-v152)

**共享规格** 实时语音使用独立的 OpenSpeech 双向会话。当前通用对话协议不能承载此接口。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-voice-v152](../SOURCES.md#ark-voice-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"volc-realtime-voice"} -->
```json
{
  "serviceType": [
    "realtime_voice"
  ],
  "description": "火山引擎实时语音交互",
  "capabilities": [
    "realtime",
    "speech_to_speech",
    "low_latency",
    "chinese_optimized"
  ],
  "extra": {
    "supportedModes": [
      "speech-to-speech"
    ],
    "latencyMs": 200,
    "deprecated": true,
    "deprecationNotice": "实时语音对话需要独立的 WebSocket 会话，当前接入未适配。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `volc-realtime-voice` | 未声明 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-voice-v152](../SOURCES.md#ark-voice-v152)、[ark-speech-v151](../SOURCES.md#ark-speech-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `4af1c0487fb8794cde00dfb3e90da2af823bf355aa6f684543cf5a712f01c922` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"volc-realtime-voice"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `volc-realtime-voice` | 未声明 / 未声明 | 非计价主数据 | 待核实 | [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-voice-v152](../SOURCES.md#ark-voice-v152)、[ark-speech-v151](../SOURCES.md#ark-speech-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `a08cfc657604ece4863e9aabdf293f78e7c4081833f6dfd01fa92765e43106b5` |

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
