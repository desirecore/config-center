# cosyvoice-clone：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`cosyvoice-clone`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

CosyVoice 音色复刻要求至少 5 秒连续清晰的人声，推荐 10 至 20 秒，最长 60 秒。最低时长配置改为 5 秒。样本数量限制待核。 [ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226)

本仓 `cosyvoice-clone` 仅标识声音复刻用途，不能作为原厂模型 ID。原厂通过 POST `/api/v1/services/audio/tts/customization` 调用 `voice-enrollment`，由目标合成模型驱动音色。尚未验证客户端是否正确转换服务键和请求。 [ali-voice-clone-design-http-api-20261226](../SOURCES.md#ali-voice-clone-design-http-api-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 159 复核

**compute/providers/dashscope.json** cosyvoice-clone 是本仓的声音复刻用途标识。官方 HTTP 任务名为 voice-enrollment，后续语音以具体 target_model 合成。用途标识继续用于客户端兼容，无原厂同名调用 ID。 [ali-cosy-wire-v159](../SOURCES.md#ali-cosy-wire-v159)

**compute/model-specs/qwen.json** cosyvoice-clone 是本仓的声音复刻用途标识。官方 HTTP 任务名为 voice-enrollment，后续语音以具体 target_model 合成。用途标识继续用于客户端兼容，无原厂同名调用 ID。 [ali-cosy-wire-v159](../SOURCES.md#ali-cosy-wire-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"cosyvoice-clone"} -->
```json
{
  "serviceType": [
    "voice_clone"
  ],
  "capabilities": [
    "voice_clone",
    "chinese_optimized",
    "few_shot"
  ],
  "extra.minCloneDuration": 5,
  "description": "通义声音复刻，至少需要 5 秒连续清晰的人声，建议提供 10 至 20 秒音频"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `cosyvoice-clone` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `serviceType`→[ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226)、`extra.minCloneDuration`→[ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226)、[ali-cosy-wire-v159](../SOURCES.md#ali-cosy-wire-v159) | partial | `f70fd35f813d0493fc54fe1aac643644aad54743280ef510b1455619367e6e67` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"cosyvoice-clone"} -->
```json
{
  "spec.serviceType": [
    "voice_clone"
  ],
  "spec.capabilities": [
    "voice_clone",
    "chinese_optimized",
    "few_shot"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `cosyvoice-clone` | 未声明 / 未声明 | 非计价主数据 | `spec.serviceType`→[ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-voice-cloning-user-guide-20261226](../SOURCES.md#ali-voice-cloning-user-guide-20261226)、[ali-cosy-wire-v159](../SOURCES.md#ali-cosy-wire-v159) | partial | `e621e40bc3fe6ef290c157646388562988fc8e608d565b7c2b566f34dda27335` |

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
