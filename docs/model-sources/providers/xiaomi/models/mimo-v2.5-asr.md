# mimo-v2.5-asr：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mimo-v2.5-asr`。
- 核验日期：2026-10-03；本轮重新读取官网，逐接入面只确认下表列出的字段；其余仍待核实。

## 2026-12-28 原厂按量价格复核

按实际输入音频秒数折算小时，保留原有每小时 0.5 元的说明。 [xm-cn-fees-20261228](../SOURCES.md#xm-cn-fees-20261228)

## 适用接入面

- [compute/providers/xiaomi.json](../access/providers--xiaomi.md)
- [compute/model-specs/xiaomi.json](../access/model-specs--xiaomi.md)

## 2026-12-26 批次 157

小米中国区实时 ASR 按输入音频时长计价，人民币 0.5 元/小时。海外报价与国内分开。 [官方文档](../SOURCES.md#xm-price-review-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/xiaomi.json

[查看配置](../../../../../compute/providers/xiaomi.json) · [接入面说明](../access/providers--xiaomi.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/xiaomi.json","id":"mimo-v2.5-asr"} -->
```json
{
  "contextWindow": 8192,
  "maxOutputTokens": 2048,
  "serviceType": [
    "asr"
  ],
  "capabilities": [
    "asr",
    "multilingual"
  ],
  "description": "小米 MiMo V2.5 语音转写。中国区实时 API 按输入音频时长计费，人民币 0.5 元/小时。",
  "extra.pricingNotes": "中国大陆按输入音频时长计费，每小时 0.5 元。按秒统计后折算为小时。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/xiaomi.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mimo-v2.5-asr` | 8192 / 2048 | CNY：未声明 / 未声明 | `modelName`→[xiaomi-models](../SOURCES.md#xiaomi-models)、`contextWindow`→[xiaomi-models](../SOURCES.md#xiaomi-models)、`maxOutputTokens`→[xiaomi-models](../SOURCES.md#xiaomi-models)、`description`→[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)、`extra.pricingNotes`→[xm-cn-fees-20261228](../SOURCES.md#xm-cn-fees-20261228) | [xiaomi-models](../SOURCES.md#xiaomi-models)、[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)、[xm-cn-fees-20261228](../SOURCES.md#xm-cn-fees-20261228) | partial | `3f9993e0caf8a3ea9c73a25e7a4e461ba27984fd51b3aa806d11bfb760c3b4d7` |

### compute/model-specs/xiaomi.json

[查看配置](../../../../../compute/model-specs/xiaomi.json) · [接入面说明](../access/model-specs--xiaomi.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xiaomi.json","id":"mimo-v2.5-asr"} -->
```json
{
  "spec.contextWindow": 8192,
  "spec.maxOutputTokens": 2048,
  "spec.serviceType": [
    "asr"
  ],
  "spec.capabilities": [
    "asr",
    "multilingual"
  ],
  "spec.releasedAt": "2026-06-02",
  "routing.tier": "lightweight",
  "routing.routingPriority": 123,
  "routing.eligibleForAgent": false,
  "routing.reasoning": {
    "supportedModes": [
      "auto"
    ],
    "defaultMode": "auto"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xiaomi.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mimo-v2.5-asr` | 8192 / 2048 | 非计价主数据 | `id`→[xiaomi-models](../SOURCES.md#xiaomi-models)、`spec.contextWindow`→[xiaomi-models](../SOURCES.md#xiaomi-models)、`spec.maxOutputTokens`→[xiaomi-models](../SOURCES.md#xiaomi-models) | [xiaomi-models](../SOURCES.md#xiaomi-models) | partial | `4cfb4519523407bc8baaa97d1c980885d79d65841eaec46937cacb4bdc1c0716` |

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
  "supplier": "xiaomi",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
