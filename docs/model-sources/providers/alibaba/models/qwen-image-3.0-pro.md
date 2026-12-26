# qwen-image-3.0-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen-image-3.0-pro`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

支持图像生成。北京按量输入每张 0.02 元，1K 和 2K 输出分别为每张 0.25 元和 0.5 元。 [ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226)

Token Plan 个人版表列出该 ID 和图片生成。套餐独立限额未从按量接口推定。 [ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/coding-plans/dashscope-token-plan.json](../access/coding-plans--dashscope-token-plan.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 批次 161 客户端接入

原厂的图像能力与计价已分别记录。当前旧版客户端缺少此直连接入的图像适配器，因此从默认用途候选及同入口的旧图像回退中排除。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"qwen-image-3.0-pro"} -->
```json
{
  "serviceType": [],
  "capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering"
  ],
  "extra.pricingNotes": "按图片计费，北京：输入 0.02 元/张；Pro 输出 1K 0.25 元、2K 0.5 元；普通版输出 0.18 元/张。",
  "extra.verified": false
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-image-3.0-pro` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226)、`extra.pricingNotes`→[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226)、`capabilities.0`→[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226)、[ali-model-pricing-20261226](../SOURCES.md#ali-model-pricing-20261226) | partial | `569131c5c2204c61da37097b3b5a975d021ffc3ad99d5ce60142a4ceeee9ad1d` |

### compute/coding-plans/dashscope-token-plan.json

[查看配置](../../../../../compute/coding-plans/dashscope-token-plan.json) · [接入面说明](../access/coding-plans--dashscope-token-plan.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/dashscope-token-plan.json","id":"qwen-image-3.0-pro"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/dashscope-token-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-image-3.0-pro` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226)、`serviceType`→[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-token-plan-personal-overview-20261226](../SOURCES.md#ali-token-plan-personal-overview-20261226) | partial | `99bc9c6ed48d087f40d8fc0c5e4dd4a7be67b838b1928ee9d7bc9bb0af118656` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen-image-3.0-pro"} -->
```json
{
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "image_editing",
    "text_rendering"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen-image-3.0-pro` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226)、`spec.serviceType`→[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226) | [qwen-models](../SOURCES.md#qwen-models)、[ali-qwen-image-3-0-pro-20261226](../SOURCES.md#ali-qwen-image-3-0-pro-20261226) | partial | `ffd3bdfd1f922b773782c2a1e9260ccf98dfebec13e76cdd4b425482bd01d638` |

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
