# qwen3-max-trans：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-max-trans`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

当前文本目录和两款专用翻译接口均未证明这个完整标识。公开 API 查询需鉴权，暂时只保留历史兼容说明，不继承 MT 的窗口或价格。 [v152-ali-model-list-text-generation](../SOURCES.md#v152-ali-model-list-text-generation)、[v152-ali-qwen-mt-plus](../SOURCES.md#v152-ali-qwen-mt-plus)、[v152-ali-qwen-mt-uni](../SOURCES.md#v152-ali-qwen-mt-uni)、[v152-ali-general](../SOURCES.md#v152-ali-general)

## 2026-12-26 首轮核查（批次 151）

百炼价目表与历史发布清单未找到完整调用名。Qwen-MT 翻译系列和 Qwen3 Max 主线都不能证明这个独立条目。 [ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 154 复核

**共享规格** 旧百炼翻译预设已撤下，当前 MT Plus 与 Uni 均未证实该标识为别名。仅作历史精确匹配，去掉借用的窗口、采样与能力。 [本仓移除记录](https://github.com/desirecore/config-center/commit/66113b06cf64026d9bd563eb3a26fe26fb54a468) [v152-ali-qwen-mt-plus](../SOURCES.md#v152-ali-qwen-mt-plus)、[v152-ali-qwen-mt-uni](../SOURCES.md#v152-ali-qwen-mt-uni)、[v152-ali-model-list-text-generation](../SOURCES.md#v152-ali-model-list-text-generation)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-max-trans"} -->
```json
{
  "spec.description": "旧百炼翻译预设，仅保留精确名称。未确认其与当前 Qwen MT 的版本关系。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-max-trans` | 未声明 / 未声明 | 非计价主数据 | 仅保留历史匹配 | [qwen-models](../SOURCES.md#qwen-models)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[ali-model-pricing-review-20261226](../SOURCES.md#ali-model-pricing-review-20261226)、[v152-ali-model-list-text-generation](../SOURCES.md#v152-ali-model-list-text-generation)、[v152-ali-qwen-mt-plus](../SOURCES.md#v152-ali-qwen-mt-plus)、[v152-ali-qwen-mt-uni](../SOURCES.md#v152-ali-qwen-mt-uni)、[v152-ali-general](../SOURCES.md#v152-ali-general) | historical | `106f202eff563963adea37842caa4989658b0c58fa79077892454c22784b0e60` |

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
