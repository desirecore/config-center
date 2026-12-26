# gpt-image-2：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-image-2`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Standard 文本输入、图像输入和图像输出每百万 token 分别为 5、8、30 美元。缓存文本和图像分别为 1.25、2 美元，仅适用于 Responses API 生成的图像。 [o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151) [o-pricing-v151](../SOURCES.md#o-pricing-v151) [o-image-v151](../SOURCES.md#o-image-v151)

**共享规格**　原厂列出文本与图像输入、图像生成及编辑端点。型号页未给出可复核的总窗口，移除原 400000 的未经证实值。 [o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151) [o-image-v151](../SOURCES.md#o-image-v151)

## 2026-12-26 批次 150 核查

型号页确认支持图像生成和编辑。图像单价沿用已有记录，未在本次重新核价。[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150)

原厂公告停服日为 2027-02-10。本批在直连接入记录日期，保留预设至后续切换核查。[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)

## 适用接入面

- 历史接入 [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-02-10，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#openai-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#openai-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/openai.json","id":"gpt-image-2"} -->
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
  "extra.pricingNotes": "OpenAI Standard 每百万 token 文本输入 5、图像输入 8、图像输出 30 美元。文本和图像缓存价仅适用于通过 Responses API 生成的图像，Image API 不享受该折扣。",
  "description": "OpenAI GPT Image 2 图像生成和编辑模型，支持文本输入、图像输入与图像输出。OpenAI API 将于 2027-02-10 停服"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `gpt-image-2` | 未声明 / 未声明 | USD：5 / 30 | `modelName`→[o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151)、`inputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`outputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.imageInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.textCachedInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.imageCachedInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150)、[o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151)、[o-pricing-v151](../SOURCES.md#o-pricing-v151)、[o-image-v151](../SOURCES.md#o-image-v151) | partial | `30cfb7e8acc6a56212c63d52c61b66efb8557563e15ed9f4f24e3fa9fbec55cb` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-image-2"} -->
```json
{
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "image_editing",
    "high_quality"
  ],
  "spec.description": "GPT Image 2 图像生成与编辑，支持文本和图像输入、图像输出",
  "match": {
    "exact": [
      "gpt-image-2",
      "gpt-image-2-2026-04-21"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-image-2` | 未声明 / 未声明 | 非计价主数据 | `id`→[o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151)、`spec.serviceType`→[o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-deprecations-20261226](../SOURCES.md#openai-deprecations-20261226)、[openai-gpt-image-2-v150](../SOURCES.md#openai-gpt-image-2-v150)、[o-gpt-image-2-v151](../SOURCES.md#o-gpt-image-2-v151)、[o-image-v151](../SOURCES.md#o-image-v151) | historical | `2b7e877341037c65d9c142877f336dac0c2bf0ae52c75de275b3d92a5be021f7` |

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
