# gemini-3.5-transcribe：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.5-transcribe`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　录音转写单次最长 1 小时，启用说话人区分或逐词时间戳时最长 30 分钟。按音频时长描述，不换算为 token 窗口。 [g-gemini-3-5-transcribe-v151](../SOURCES.md#g-gemini-3-5-transcribe-v151) [g-change-v151](../SOURCES.md#g-change-v151)

## 适用接入面

- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.5-transcribe"} -->
```json
{
  "spec.serviceType": [
    "asr"
  ],
  "spec.capabilities": [
    "asr"
  ],
  "spec.description": "Gemini 3.5 Transcribe，单次最长 1 小时，启用说话人区分或逐词时间戳时限 30 分钟",
  "match": {
    "exact": [
      "gemini-3.5-transcribe"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.5-transcribe` | 未声明 / 未声明 | 非计价主数据 | `id`→[g-gemini-3-5-transcribe-v151](../SOURCES.md#g-gemini-3-5-transcribe-v151)、`spec.serviceType`→[g-gemini-3-5-transcribe-v151](../SOURCES.md#g-gemini-3-5-transcribe-v151) | [google-models](../SOURCES.md#google-models)、[g-gemini-3-5-transcribe-v151](../SOURCES.md#g-gemini-3-5-transcribe-v151)、[g-change-v151](../SOURCES.md#g-change-v151) | partial | `fd85226e7e5176dee6aaefcc0cfc0cb599d4ee21b2d2c7ebe33ab10c65531b66` |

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
