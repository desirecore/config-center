# speech-2.8-hd：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`speech-2.8-hd`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。
- 2026-11-02 补核语音合成接口、输出格式、采样率与预置音色，只读官网正文，未做账号调用；`speech` 中的协议名与版本号是本仓约定，`defaultVoice` 与音色子集是本仓选择。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/coding-plans/minimax-coding.json](../access/coding-plans--minimax-coding.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 复核

同步 HTTP 接口限制为少于 10000 字符，本仓最大值为 9999。按量格式取当前语音规格与官网支持格式的交集，PCM 对应客户端 pcm16le。汉字按两个计费字符计算，其余计量规则以[官方价格表](../SOURCES.md#minimax-billing-20261226)为准。客户端使用 24000 Hz 单声道 PCM，默认音色见[系统音色列表](../SOURCES.md#minimax-voices-20261226)。此次未测试付费调用。

## 2026-12-26 批次 151 复核

**套餐**　M Plan 公布语音权益，但没有把这个旧 ID 的逐日配额与当前档位逐项对应。旧 Token Plan 的自动续费权益保留，撤去未证实的固定额度或等级承诺，账号权限待核。 [mm-sub-v151](../SOURCES.md#mm-sub-v151) [mm-legacy-v151](../SOURCES.md#mm-legacy-v151) [mm-faq-v151](../SOURCES.md#mm-faq-v151) [mm-speech-v151](../SOURCES.md#mm-speech-v151)

## 2026-12-26 批次 152 复核

**套餐**　官方 CLI 对旧语音套餐列出 Plus 档提示。若账号可用，T2A 的该型号请求必须少于 10000 字符，预设上限 9999。格式取本客户端可处理的子集。未推断当前订阅是否有权限或可用次数。 [mm-speech-v152](../SOURCES.md#mm-speech-v152) [mm-errors-v152](../SOURCES.md#mm-errors-v152) [cli-scmd-v152](../SOURCES.md#cli-scmd-v152) [mm-legacy-v152](../SOURCES.md#mm-legacy-v152) [mm-sub-v152](../SOURCES.md#mm-sub-v152) [mm-public-models-v152](../SOURCES.md#mm-public-models-v152)

## 批次 157 复核

**`compute/providers/minimax.json`** 同步 T2A 枚举及字符限制已核。按量 HD 与 Turbo 每万计费字符 3.50 元和 2.00 元。计费字符与单次长度分别处理。 [mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/coding-plans/minimax-coding.json`** 同步 T2A 枚举及字符限制已核。按量 HD 与 Turbo 每万计费字符 3.50 元和 2.00 元。旧套餐按原订阅权益。 [mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157)

**`compute/model-specs/minimax.json`** 同步 T2A 枚举及字符限制已核。按量 HD 与 Turbo 每万计费字符 3.50 元和 2.00 元。计费字符与单次长度分别处理。 [mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"speech-2.8-hd"} -->
```json
{
  "serviceType": [
    "tts"
  ],
  "capabilities": [
    "tts",
    "multilingual",
    "emotion_control",
    "voice_clone",
    "chinese_optimized"
  ],
  "description": "MiniMax 最新高清语音合成模型，支持 40+ 语言、100+ 预置音色，毫秒级延迟",
  "extra": {
    "maxTextLength": 9999,
    "supportedFormats": [
      "mp3",
      "wav",
      "pcm",
      "flac"
    ],
    "pricePerMillionCharacters": 350,
    "pricingNotes": "按量计费每万字符 3.50 元，汉字按两个字符计。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `speech-2.8-hd` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[minimax-t2a-20261226](../SOURCES.md#minimax-t2a-20261226)、`extra.maxTextLength`→[mm-speech-v157](../SOURCES.md#mm-speech-v157)、`extra.pricePerMillionCharacters`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | [minimax-t2a-20261226](../SOURCES.md#minimax-t2a-20261226)、[minimax-billing-20261226](../SOURCES.md#minimax-billing-20261226)、[minimax-models](../SOURCES.md#minimax-models)、[minimax-voices-20261226](../SOURCES.md#minimax-voices-20261226)、[mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `4b9653db59392dd92d47eb152c4bec0ed593f779acdf74235a55ce28a026c351` |

### compute/coding-plans/minimax-coding.json

[查看配置](../../../../../compute/coding-plans/minimax-coding.json) · [接入面说明](../access/coding-plans--minimax-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/minimax-coding.json","id":"speech-2.8-hd"} -->
```json
{
  "serviceType": [
    "tts"
  ],
  "description": "speech-2.8-hd，同步合成每次少于 10000 字符。可用性和额度以账号权益为准。",
  "capabilities": [
    "tts",
    "multilingual",
    "emotion_control",
    "voice_clone"
  ],
  "source": "preset",
  "extra": {
    "maxTextLength": 9999,
    "supportedFormats": [
      "mp3",
      "wav",
      "pcm",
      "flac"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/minimax-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `speech-2.8-hd` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[mm-speech-v152](../SOURCES.md#mm-speech-v152)、`extra.maxTextLength`→[mm-speech-v157](../SOURCES.md#mm-speech-v157) | [minimax-models](../SOURCES.md#minimax-models)、[mm-sub-v151](../SOURCES.md#mm-sub-v151)、[mm-legacy-v151](../SOURCES.md#mm-legacy-v151)、[mm-faq-v151](../SOURCES.md#mm-faq-v151)、[mm-speech-v151](../SOURCES.md#mm-speech-v151)、[mm-speech-v152](../SOURCES.md#mm-speech-v152)、[mm-errors-v152](../SOURCES.md#mm-errors-v152)、[cli-scmd-v152](../SOURCES.md#cli-scmd-v152)、[mm-legacy-v152](../SOURCES.md#mm-legacy-v152)、[mm-sub-v152](../SOURCES.md#mm-sub-v152)、[mm-public-models-v152](../SOURCES.md#mm-public-models-v152)、[mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157) | partial | `31fa69817d488888c3f294be663ea7395c5d6f25e238871eb097de5e4861b631` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"speech-2.8-hd"} -->
```json
{
  "spec.serviceType": [
    "tts"
  ],
  "spec.capabilities": [
    "tts",
    "multilingual",
    "emotion_control",
    "voice_clone",
    "chinese_optimized"
  ],
  "spec.extra.modelOrigin": {
    "vendor": "minimax",
    "canonicalModelId": "speech-2.8-hd",
    "family": "minimax-speech"
  },
  "spec.extra.speech": {
    "protocol": "minimax-t2a-http",
    "protocolVersion": "1",
    "modes": [
      "batch",
      "streaming"
    ],
    "outputFormats": [
      "pcm16le",
      "mp3",
      "wav",
      "flac"
    ],
    "sampleRates": [
      8000,
      16000,
      22050,
      24000,
      32000,
      44100
    ],
    "defaultVoice": "female-shaonv",
    "voices": [
      {
        "id": "female-shaonv",
        "label": "少女音色"
      },
      {
        "id": "female-yujie",
        "label": "御姐音色"
      },
      {
        "id": "female-chengshu",
        "label": "成熟女性音色"
      },
      {
        "id": "female-tianmei",
        "label": "甜美女性音色"
      },
      {
        "id": "male-qn-qingse",
        "label": "青涩青年音色"
      },
      {
        "id": "male-qn-jingying",
        "label": "精英青年音色"
      },
      {
        "id": "male-qn-badao",
        "label": "霸道青年音色"
      },
      {
        "id": "male-qn-daxuesheng",
        "label": "青年大学生音色"
      },
      {
        "id": "Chinese (Mandarin)_News_Anchor",
        "label": "新闻女声"
      },
      {
        "id": "Chinese (Mandarin)_Male_Announcer",
        "label": "播报男声"
      },
      {
        "id": "Chinese (Mandarin)_Sweet_Lady",
        "label": "甜美女声"
      },
      {
        "id": "Chinese (Mandarin)_Gentleman",
        "label": "温润男声"
      },
      {
        "id": "Chinese (Mandarin)_Warm_Girl",
        "label": "温暖少女"
      },
      {
        "id": "Chinese (Mandarin)_Radio_Host",
        "label": "电台男主播"
      },
      {
        "id": "English_Graceful_Lady",
        "label": "Graceful Lady"
      },
      {
        "id": "English_Trustworthy_Man",
        "label": "Trustworthy Man"
      }
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `speech-2.8-hd` | 未声明 / 未声明 | 非计价主数据 | `id`→[minimax-models](../SOURCES.md#minimax-models)、`spec.extra.speech.outputFormats`→[minimax-t2a-http](../SOURCES.md#minimax-t2a-http)、`spec.extra.speech.sampleRates`→[minimax-t2a-http](../SOURCES.md#minimax-t2a-http)、`spec.extra.speech.voices`→[minimax-system-voices](../SOURCES.md#minimax-system-voices) | [minimax-models](../SOURCES.md#minimax-models)、[minimax-t2a-http](../SOURCES.md#minimax-t2a-http)、[minimax-system-voices](../SOURCES.md#minimax-system-voices)、[mm-speech-v157](../SOURCES.md#mm-speech-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `fba35f56527d531ca68d5b094d3912b2b901eeca0ec8454bfd9dfb6c324c6788` |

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
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
