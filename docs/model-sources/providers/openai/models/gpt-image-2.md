# gpt-image-2：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-image-2`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

型号页确认支持图像生成和编辑。图像单价沿用已有记录，未在本次重新核价。[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150)

原厂公告停服日为 2027-02-10。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-image-2"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering",
    "vision"
  ],
  "inputPrice": 5,
  "outputPrice": 30,
  "extra.pricingNotes": "Text input is $5/M tokens, image input is $8/M tokens, image output is $30/M tokens.",
  "description": "OpenAI GPT Image 2 图像生成和编辑模型，支持文本输入、图像输入与图像输出。OpenAI API 将于 2027-02-10 停服"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-image-2` | 未声明 / 未声明 | USD：5 / 30 | `modelName`→[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150) | partial | `dbbb93c990ce2ca8cf79f3df82e9722350c3290411c94ea54ceb8e065de411e6` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-image-2"} -->
```json
{
  "spec.contextWindow": 400000,
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "image_editing",
    "high_quality"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-image-2` | 400000 / 未声明 | 非计价主数据 | `id`→[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150) | partial | `79e25b30945455348024efa9a83a0a65c5c6cf9f4c8cb80681c2f63f36acea46` |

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
