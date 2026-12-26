# whisper-1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`whisper-1`。
- 核验日期：2026-11-01；只核对弃用公告与精确 ID，其余字段仍是 2026-10-03 迁移记录。

## 2026-12-26 批次 151 核查

**共享规格**　型号页明确录音转写，按时长计费，原厂将于 2027-02-26 停服。共享规格只登记服务类型，不写入价格。 [o-whisper-1-v151](../SOURCES.md#o-whisper-1-v151) [o-deprecations-v151](../SOURCES.md#o-deprecations-v151)

## 2026-12-26 批次 150 核查

每分钟音频 0.006 美元。V2 保留金额及输入方向，单位为 `minute`。V1 移除按 token 解释的 `inputPrice`，以现有计费说明展示每分钟价格。[openai-whisper-1-v150](../SOURCES.md#openai-whisper-1-v150)

原厂公告停服日为 2027-02-26。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 生命周期

OpenAI 于 2026-08-26 公告弃用，2027-02-26 停服，推荐替代 `gpt-transcribe`（录音）或 `gpt-live-transcribe`（实时）。预置暂留到停服，已选用的配置不受影响，描述提示新配置改选 `gpt-transcribe`；停服日写在共享规格的执行性 `lifecycle.retiredAt`。

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-02-26，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#openai-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#openai-eos-v160)

## 字段级来源记录

表中输入、输出两列只记录按 token 的报价。语音的计价单位与金额见上面的批次记录和下方配置详情。partial 仅确认列出的字段，账号调用待验。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"whisper-1"} -->
```json
{
  "serviceType": [
    "asr"
  ],
  "capabilities": [
    "asr",
    "multilingual"
  ],
  "description": "通用语音识别。OpenAI 已标记弃用，将于 2027-02-26 停服，新配置请选 GPT Transcribe",
  "extra.pricingNotes": "OpenAI Whisper 按音频时长计费，每分钟 0.006 美元。"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `whisper-1` | 未声明 / 未声明 | USD：未声明 / 未声明 | `modelName`→[openai-whisper-1-v150](../SOURCES.md#openai-whisper-1-v150)、`extra.pricingNotes`→[openai-whisper-1-v150](../SOURCES.md#openai-whisper-1-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-transcription-deprecations](../SOURCES.md#openai-transcription-deprecations)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-whisper-1-v150](../SOURCES.md#openai-whisper-1-v150) | partial | `efc5e13e53078ea8c4d3716e26976c7e0884d718b73854a228bfe2c2b3c7e479` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"whisper-1"} -->
```json
{
  "spec.serviceType": [
    "asr"
  ],
  "spec.capabilities": [
    "asr",
    "multilingual"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `whisper-1` | 未声明 / 未声明 | 非计价主数据 | `id`→[o-whisper-1-v151](../SOURCES.md#o-whisper-1-v151)、`spec.serviceType`→[o-whisper-1-v151](../SOURCES.md#o-whisper-1-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-transcription-deprecations](../SOURCES.md#openai-transcription-deprecations)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-whisper-1-v150](../SOURCES.md#openai-whisper-1-v150)、[o-whisper-1-v151](../SOURCES.md#o-whisper-1-v151)、[o-deprecations-v151](../SOURCES.md#o-deprecations-v151) | historical | `9d27f9d2e365a4d6c84848adcd695ea16d0b2abafa88f5ddfc979b9f2b52dd16` |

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
