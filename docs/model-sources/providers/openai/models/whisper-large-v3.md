# whisper-large-v3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`whisper-large-v3`。
- 核验日期：2026-11-01；只新增共享规格段，字段状态未提高。

## 接入合同与核验边界

官方仓库 [whisper](../SOURCES.md#whisper) 的 README 列出 `large-v3`，没有 `whisper-large-v3` 这个模型 ID，也不提供 HTTP 服务。这个 ID 是本地部署服务常用的命名，因此当时两行都保持 pending。

`extra.speech` 是本仓适配选择：要求本地服务暴露与 OpenAI 兼容的 `/v1/audio/transcriptions`。规格只描述这个开放权重型号，不继承云端 `whisper-1` 的接口、额度和停服日。Provider 声明 `credentialMode: none`，本地服务无需密钥。

## 适用接入面

- [compute/providers/local-whisper.json](../access/providers--local-whisper.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 默认用途复核

[原厂权重卡](../SOURCES.md#whisper-weights-20261226) 确认仓库名为 `openai/whisper-large-v3`，支持多语言识别。共享规格沿用权重名称。仅核对本地入口对应模型的识别能力，HTTP 服务、实际部署的模型名和认证策略由部署方决定，未宣称已验证。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/local-whisper.json

[查看配置](../../../../../compute/providers/local-whisper.json) · [接入面说明](../access/providers--local-whisper.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/local-whisper.json","id":"whisper-large-v3"} -->
```json
{
  "serviceType": [
    "asr"
  ],
  "capabilities": [
    "asr",
    "multilingual"
  ],
  "description": "本地部署的 Whisper 大模型",
  "extra": {
    "maxAudioLength": 7200,
    "supportedInputFormats": [
      "wav",
      "mp3",
      "flac",
      "ogg",
      "webm"
    ],
    "streamingSupported": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/local-whisper.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `whisper-large-v3` | 未声明 / 未声明 | USD：未声明 / 未声明 | `capabilities`→[whisper-weights-20261226](../SOURCES.md#whisper-weights-20261226) | [whisper-weights-20261226](../SOURCES.md#whisper-weights-20261226)、[openai-models](../SOURCES.md#openai-models)、[whisper](../SOURCES.md#whisper)、[o-whisper-v159](../SOURCES.md#o-whisper-v159) | partial | `f70d5b2a9f32872c27eb812a004a8d7f273b3bfaa466a907fd71ba824b2a4722` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"whisper-large-v3"} -->
```json
{
  "spec": {
    "capabilities": [
      "asr",
      "multilingual"
    ],
    "serviceType": [
      "asr"
    ],
    "description": "OpenAI 开放权重的 Whisper large-v3，需自行部署兼容 OpenAI 转写接口的服务",
    "extra": {
      "modelOrigin": {
        "vendor": "openai",
        "canonicalModelId": "whisper-large-v3",
        "family": "whisper"
      },
      "speech": {
        "protocol": "openai-audio-transcriptions",
        "protocolVersion": "1",
        "modes": [
          "batch"
        ],
        "inputFormats": [
          "webm",
          "wav",
          "mp3"
        ],
        "languageHints": true
      }
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `whisper-large-v3` | 未声明 / 未声明 | 非计价主数据 | `id`→[whisper-weights-20261226](../SOURCES.md#whisper-weights-20261226)、`spec.capabilities`→[whisper-weights-20261226](../SOURCES.md#whisper-weights-20261226) | [whisper-weights-20261226](../SOURCES.md#whisper-weights-20261226)、[whisper](../SOURCES.md#whisper) | partial | `2f1ad1b4c9ece4b077b92ba396cfa6b63eff648b82c2d69d4b68826e8840df42` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/providers/local-whisper.json`。公开权重仓库名为 whisper-large-v3，官方 CLI 的模型参数是 large-v3。本仓本地 HTTP 接入的对外请求名仍需服务实例核对。 [o-whisper-v159](../SOURCES.md#o-whisper-v159) · [whisper](../SOURCES.md#whisper)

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
