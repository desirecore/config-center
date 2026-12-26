# qwen-mt-plus：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen-mt-plus`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

文本翻译支持 92 种语言。总窗口 16384，输入和输出各自上限为 8192。北京按量每百万 token 输入 1.8 元，输出 5.4 元。工具、结构化输出和缓存均不支持。增量流式行为待核。 [ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen-mt-plus"} -->
```json
{
  "contextWindow": 16384,
  "maxOutputTokens": 8192,
  "serviceType": [
    "translation"
  ],
  "capabilities": [
    "translation",
    "multilingual",
    "chinese_optimized",
    "terminology"
  ],
  "inputPrice": 1.8,
  "outputPrice": 5.4,
  "extra.supportedLanguageCount": 92
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-mt-plus` | 16384 / 8192 | CNY：1.8 / 5.4 | `modelName`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`contextWindow`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`maxOutputTokens`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`inputPrice`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`outputPrice`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`serviceType`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226)、`extra.supportedLanguageCount`→[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen-mt-plus-20261226](../SOURCES.md#ali-qwen-mt-plus-20261226) | partial | `71bd311b8e8c70b7eafac58f01d262f3a926c4fa7096f28897901942a1955356` |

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
