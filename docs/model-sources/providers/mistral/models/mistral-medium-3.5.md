# mistral-medium-3.5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistral-medium-3.5`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂型号为 mistral-medium-3-5，匹配本仓的点号规格。256K 窗口沿用二进制换算 262144，支持可调思考，未取得独立输出上限和默认采样值。 [m-med-v151](../SOURCES.md#m-med-v151) [m-think-v151](../SOURCES.md#m-think-v151)

## 适用接入面

- [compute/model-specs/mistral.json](../access/model-specs--mistral.md)

## 2026-12-26 批次 160

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#mistral-medium-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-medium-3.5"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-medium-3.5` | 256000 / 未声明 | 非计价主数据 | `spec.contextWindow`→[m-med-v151](../SOURCES.md#m-med-v151)、`spec.supportsReasoning`→[m-med-v151](../SOURCES.md#m-med-v151)、`match.exact.0`→[mi-med-v159](../SOURCES.md#mi-med-v159)、`match.exact.2`→[mi-med-v159](../SOURCES.md#mi-med-v159) | [mistral-models](../SOURCES.md#mistral-models)、[m-med-v151](../SOURCES.md#m-med-v151)、[m-think-v151](../SOURCES.md#m-think-v151)、[m-chat-api-v157](../SOURCES.md#m-chat-api-v157)、[mistral-m-medium-v158](../SOURCES.md#mistral-m-medium-v158)、[mi-med-v159](../SOURCES.md#mi-med-v159) | historical | `63347c844dd56cf964a7ba2c56e7ec3a0ef762a6d171328bf621d88dea7dec84` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/model-specs/mistral.json`。同一 Medium 3.5 卡覆盖 26.04 版本及原厂浮动别名，预计 2027-04-30 退役。移除固定采样值以遵循原厂动态默认。 [m-med-v151](../SOURCES.md#m-med-v151) · [m-chat-api-v157](../SOURCES.md#m-chat-api-v157)

## 2026-12-26 批次 158 复核

- `compute/model-specs/mistral.json`。本地共享键为 mistral-medium-3.5，原厂请求名为 mistral-medium-3-5 或 mistral-medium-latest。窗口 256K 按 256000 作兼容预算。 [mistral-m-medium-v158](../SOURCES.md#mistral-m-medium-v158)

## 2026-12-26 批次 159 复核

- `compute/model-specs/mistral.json`。原厂卡确认 mistral-medium-3-5 和 mistral-medium-latest。点号形式是本地共享键。公告停服日为 2027-04-30。 [mi-med-v159](../SOURCES.md#mi-med-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
