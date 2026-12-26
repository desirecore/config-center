# gpt-image-2.5-sunburst：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-image-2.5-sunburst`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　Standard 文本输入、图像输入和图像输出每百万 token 分别为 5、8、30 美元。缓存文本和图像分别为 1.25、2 美元，仅适用于 Responses API 生成的图像。 [o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151) [o-pricing-v151](../SOURCES.md#o-pricing-v151) [o-image-v151](../SOURCES.md#o-image-v151)

**共享规格**　原厂列出文本与图像输入、图像生成及编辑端点。不从主对话模型继承窗口。 [o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151) [o-image-v151](../SOURCES.md#o-image-v151)

## 适用接入面

- [compute/providers/openai.json](../access/providers--openai.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 批次 161 客户端接入

原厂的图像能力与计价已分别记录。当前旧版客户端缺少此直连接入的图像适配器，因此从默认用途候选及同入口的旧图像回退中排除。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-image-2.5-sunburst"} -->
```json
{
  "serviceType": [],
  "capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering",
    "vision",
    "high_quality"
  ],
  "inputPrice": 5,
  "outputPrice": 30,
  "extra.pricingNotes": "OpenAI Standard 每百万 token 文本输入 5、图像输入 8、图像输出 30 美元。文本和图像缓存价仅适用于通过 Responses API 生成的图像，Image API 不享受该折扣。",
  "description": "图像生成与编辑模型，适合对编辑精度要求高的任务",
  "extra.verified": false
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-image-2.5-sunburst` | 未声明 / 未声明 | USD：5 / 30 | `modelName`→[o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151)、`inputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`outputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.imageInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.textCachedInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151)、`extra.imageCachedInputPrice`→[o-pricing-v151](../SOURCES.md#o-pricing-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151)、[o-pricing-v151](../SOURCES.md#o-pricing-v151)、[o-image-v151](../SOURCES.md#o-image-v151) | partial | `5fb691c708cf9c5df99ab0c0717b0fc284650ff8d215218ed78881ea91b3532a` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-image-2.5-sunburst"} -->
```json
{
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering",
    "vision",
    "high_quality"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-image-2.5-sunburst` | 未声明 / 未声明 | 非计价主数据 | `id`→[o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151)、`spec.serviceType`→[o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-image-2-5-sunburst-v151](../SOURCES.md#o-gpt-image-2-5-sunburst-v151)、[o-image-v151](../SOURCES.md#o-image-v151) | partial | `2f21291b27cb2d43b340c43d7cf7611e95d19a28b792ec0fe7f6eb736e405157` |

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
