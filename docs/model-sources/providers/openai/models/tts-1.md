# tts-1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`tts-1`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　型号页确认 Speech 语音合成接口，按字符计费，原厂将于 2027-01-06 停服。共享规格只登记服务类型，不写入价格。 [o-tts-1-v151](../SOURCES.md#o-tts-1-v151) [o-deprecations-v151](../SOURCES.md#o-deprecations-v151)

## 2026-12-26 批次 150 核查

按输入字符计费，每百万字符 15 美元。V2 用 `million-characters`，V1 移除按 token 解释的 `inputPrice`，通过现有 `extra.pricePerMillionCharacters` 及计费说明列出费用。[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150)

推荐的实时语音工作流需要 Realtime API，不能向 `/v1/audio/speech` 发送实时模型 ID。[openai-speech-migration-v150](../SOURCES.md#openai-speech-migration-v150)

原厂公告停服日为 2027-01-06。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 批次 155

原厂公布的停服日期为 2027-01-06。本仓提前撤下直连预设，保留历史精确匹配。原接口与 Realtime 传输方式不同，不把旧请求直接转为实时语音。 [原厂公告](../SOURCES.md#o-deprecations-v151)

## 字段级来源记录

表中输入、输出两列只记录按 token 的报价。语音的计价单位与金额见上面的批次记录和下方配置详情。partial 仅确认列出的字段，账号调用待验。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前的参数和来源快照仅供历史回查。

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"tts-1"} -->
```json
{
  "serviceType": [
    "tts"
  ],
  "capabilities": [
    "tts"
  ],
  "description": "标准语音合成。OpenAI API 将于 2027-01-06 停服，迁移到实时语音需更换调用协议",
  "extra.pricePerMillionCharacters": 15,
  "extra.pricingNotes": "OpenAI Speech API 按文本字符计费，每百万字符 15 美元。"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `tts-1` | 未声明 / 未声明 | USD：未声明 / 未声明 | `modelName`→[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150)、`extra.pricePerMillionCharacters`→[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150)、`extra.pricingNotes`→[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-speech-migration-v150](../SOURCES.md#openai-speech-migration-v150)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150) | partial | `e2f4a0ea1b79bdf6ecb43f3508058f07440bf930f4c56eb4418f83b209a4ecf1` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

现有规格仅用于旧配置匹配，历史上限不代表当前可用性。

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"tts-1"} -->
```json
{
  "match": {
    "exact": [
      "tts-1"
    ]
  },
  "spec": {
    "capabilities": [
      "tts"
    ],
    "serviceType": [
      "tts"
    ],
    "description": "OpenAI 标准语音合成"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `tts-1` | 未声明 / 未声明 | 非计价主数据 | `id`→[o-tts-1-v151](../SOURCES.md#o-tts-1-v151)、`spec.serviceType`→[o-tts-1-v151](../SOURCES.md#o-tts-1-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-speech-migration-v150](../SOURCES.md#openai-speech-migration-v150)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-tts-1-v150](../SOURCES.md#openai-tts-1-v150)、[o-tts-1-v151](../SOURCES.md#o-tts-1-v151)、[o-deprecations-v151](../SOURCES.md#o-deprecations-v151) | historical | `76b7d81abe15736d89bebf7ad79f2258aa6ddff1aea2f10c6be52ab141c3aaa5` |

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
