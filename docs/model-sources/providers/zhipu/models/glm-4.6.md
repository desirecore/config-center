# glm-4.6：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-4.6`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

**按量接口** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。计费页没有单列同名文本型号，不能使用 4.6V 的价格，旧报价待核。Anthropic 协议的 131072 仅保留为既有预算。 [zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)

**共享规格** 型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。共享输出按十进制记 128000。 [zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)
- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 现行公开价表未列 GLM-4.6 的可核实标准费率，移除旧 2 / 8 / 0.5。 [glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)

**compute/model-specs/zhipu.json** 原厂平台允许按协议迁移请求。共享规格删除无法确证适用于不同入口的固定采样值；模型卡中的调用实例和建议不当作兼容 API 默认。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方标准模型最大输出是 131072、默认请求输出预算是 65536。国内 Anthropic 接入保留原 128000 保守客户端输出预算，兼容指南未公开精确硬限。国内模型总览仍保留 GLM-4.6；当前费率未公开，未取得停售或停服公告。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-4.6"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "deep_thinking",
    "long_context",
    "tool_use"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.6` | 200000 / 128000 | CNY：未声明 / 未声明 | `modelName`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`contextWindow`→[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[glm-cn-price-v158](../SOURCES.md#glm-cn-price-v158)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | partial | `84e0a6ce1d46fbffcb9393f36715fac4e82e3529c792b91cd6cc1bfe70ef9e94` |

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-4.6"} -->
```json
{
  "spec.contextWindow": 200000,
  "spec.maxOutputTokens": 128000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "deep_thinking",
    "tool_use"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.6` | 200000 / 128000 | 非计价主数据 | `id`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`spec.contextWindow`→[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、`spec.maxOutputTokens`→[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、`spec.supportsReasoning`→[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-glm-4-6-page](../SOURCES.md#zhipu-glm-4-6-page)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-4-6-review-20261226](../SOURCES.md#zhipu-glm-4-6-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226) | partial | `5d505e99d50dc7f2c651b03f571b2ff8a616614af09da98207eae6e9c77623cb` |

- 2026-10-05 工具调用核对：`spec.capabilities` 增加 `tool_use`。官网 GLM-4.6 型号页「能力支持」列有 Function Calling。依据：[zhipu-glm-4-6-page](../SOURCES.md#zhipu-glm-4-6-page)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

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
  "supplier": "zhipu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
