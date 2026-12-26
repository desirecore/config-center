# qwen-vl-ocr 模型来源与接入记录

[官网证据](../SOURCES.md) · [供应商索引](../README.md)

北京兼容接口接受带文字指令的图像请求。总窗口 38192 与最大输入 30000 分列，账号默认输出限额为 4096，需申请才可提高到 8192。北京在线按量每百万 token 输入 0.3 元、输出 0.5 元。批任务、其他地区和优惠单独处理。

### compute/providers/dashscope.json

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen-vl-ocr"} -->
```json
{
  "modelName": "qwen-vl-ocr",
  "displayName": "阿里云 Qwen VL OCR",
  "serviceType": [
    "vision"
  ],
  "description": "千问 VL-OCR，北京按量图文识别。默认输出最多 4096 token。",
  "contextWindow": 38192,
  "maxOutputTokens": 4096,
  "capabilities": [
    "vision",
    "image_understanding",
    "ocr"
  ],
  "inputPrice": 0.3,
  "outputPrice": 0.5
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-vl-ocr` | 38192 / 4096 | CNY：0.3 / 0.5 | `modelName`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`contextWindow`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`maxOutputTokens`→[ali-ocr-usage-v157](../SOURCES.md#ali-ocr-usage-v157)、`inputPrice`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`outputPrice`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`capabilities.2`→[ali-ocr-usage-v157](../SOURCES.md#ali-ocr-usage-v157) | [ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、[ali-ocr-usage-v157](../SOURCES.md#ali-ocr-usage-v157)、[ali-beijing-base-v157](../SOURCES.md#ali-beijing-base-v157) | partial | `7d31c9a4c3caca1f540d0ed2248313ee4b79504657876a7ffe58f07c6894ce38` |

### compute/model-specs/qwen.json

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen-vl-ocr"} -->
```json
{
  "match": {
    "exact": [
      "qwen-vl-ocr",
      "qwen-vl-ocr-2025-11-20"
    ]
  },
  "spec": {
    "contextWindow": 38192,
    "maxOutputTokens": 8192,
    "capabilities": [
      "vision",
      "image_understanding",
      "ocr"
    ],
    "serviceType": [
      "vision"
    ],
    "description": "千问 VL-OCR。支持图片文字提取，输出文本。默认 API 输出限制为 4096，获批后最高 8192。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-vl-ocr` | 38192 / 8192 | 非计价主数据 | `id`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`spec.contextWindow`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`spec.maxOutputTokens`→[ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、`spec.capabilities.2`→[ali-ocr-usage-v157](../SOURCES.md#ali-ocr-usage-v157) | [ali-ocr-model-v157](../SOURCES.md#ali-ocr-model-v157)、[ali-ocr-usage-v157](../SOURCES.md#ali-ocr-usage-v157)、[ali-beijing-base-v157](../SOURCES.md#ali-beijing-base-v157) | partial | `261a1fb02e335254c6ecdf3a6cb49b13d370eb02f5c704a70f487690bf5e918f` |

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
