# gemini-3.5-transcribe-live：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.5-transcribe-live`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　更新日志明确该 ID 的实时语音转写和语音编辑。旧型号页现转向 Gemini Transcribe Live 1，未继承新版输入输出限额，未推定原版已关闭。 [g-change-v151](../SOURCES.md#g-change-v151) [g-deprecations-v151](../SOURCES.md#g-deprecations-v151) [g-gemini-3-5-transcribe-live-v151](../SOURCES.md#g-gemini-3-5-transcribe-live-v151)

## 适用接入面

- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.5-transcribe-live"} -->
```json
{
  "spec.serviceType": [
    "asr"
  ],
  "spec.capabilities": [
    "asr",
    "realtime"
  ],
  "spec.description": "Gemini 3.5 Transcribe Live，流式语音转写，接入需适配 Live API",
  "match": {
    "exact": [
      "gemini-3.5-transcribe-live"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.5-transcribe-live` | 未声明 / 未声明 | 非计价主数据 | `id`→[g-change-v151](../SOURCES.md#g-change-v151)、`spec.serviceType`→[g-change-v151](../SOURCES.md#g-change-v151) | [google-models](../SOURCES.md#google-models)、[g-change-v151](../SOURCES.md#g-change-v151)、[g-deprecations-v151](../SOURCES.md#g-deprecations-v151)、[g-gemini-3-5-transcribe-live-v151](../SOURCES.md#g-gemini-3-5-transcribe-live-v151) | partial | `c9f1710f74fbf40e6bc4aa2228baa699ebd54c8d2bef25e3907ae3527566530f` |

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
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
