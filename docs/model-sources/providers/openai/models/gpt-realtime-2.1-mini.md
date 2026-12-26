# gpt-realtime-2.1-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-realtime-2.1-mini`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/providers/openai.json](../access/providers--openai.md)

## 2026-12-26 默认用途复核

原厂支持图像、文本、音频输入和文本、音频输出。文本、音频、图片的每百万 token 费率分开记录。模型的实时会话需要专用适配，不能用普通文本或 Speech API 替代。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-realtime-2.1-mini"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 32000,
  "serviceType": [
    "realtime_voice"
  ],
  "capabilities": [
    "chat",
    "vision",
    "tts",
    "asr",
    "realtime",
    "speech_to_speech",
    "fast"
  ],
  "inputPrice": 0.6,
  "outputPrice": 2.4,
  "description": "OpenAI 低成本实时语音模型，适合实时语音交互",
  "extra": {
    "textCachedInputPrice": 0.06,
    "imageInputPrice": 0.8,
    "imageCachedInputPrice": 0.08,
    "audioInputPrice": 10,
    "audioCachedInputPrice": 0.3,
    "audioOutputPrice": 20
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-realtime-2.1-mini` | 128000 / 32000 | USD：0.6 / 2.4 | `modelName`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`contextWindow`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`maxOutputTokens`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`inputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`outputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.textCachedInputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.imageInputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.imageCachedInputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.audioInputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.audioCachedInputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`extra.audioOutputPrice`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226) | [realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、[openai-models](../SOURCES.md#openai-models) | partial | `7ac9cf494f393bee751fef43a156e03e736d7b415ea5d9a01d2f181a0eaee123` |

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
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->

## compute/model-specs/openai.json：精确绑定

官方规格页本轮核实窗口与输出；未扩大自动路由资格。

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-realtime-2.1-mini"} -->
```json
{
  "spec.contextWindow": 128000,
  "spec.maxOutputTokens": 32000,
  "spec.description": "官方精确型号与窗口/输出已核；独立实时协议适配与账号验收由接入面决定，不继承通用Chat合同。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-realtime-2.1-mini` | 128000 / 32000 | 非计价主数据 | `id`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`spec.contextWindow`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、`spec.maxOutputTokens`→[realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226) | [realtime-21-mini-20261226](../SOURCES.md#realtime-21-mini-20261226)、[realtime21mini-spec](../SOURCES.md#realtime21mini-spec) | partial | `8483f11c3358f3850450c28725fdc9164005a3e17b8f9e9755a11020a7590d18` |
