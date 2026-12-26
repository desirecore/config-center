# glm-4.7-flashx：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-4.7-flashx`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

型号页列出 200K 窗口和 128K 输出。窗口按十进制换算。国内每百万 token 的输入、输出、缓存命中价（元）依次为基础价 0.5/3/0.1。缓存存储仅限时免费。Anthropic 协议的 131072 仅保留为既有预算。 [zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)

## 适用接入面

- [compute/providers/zhipu.json](../access/providers--zhipu.md)

## 2026-12-26 批次 158 复核

**compute/providers/zhipu.json** 中国 Anthropic 兼容端点由官方迁移指南确认。去除未被此端点明确证实的采样默认值，保留供应商的请求默认。当前客户端输出预算 128000 token，型号页的缩写及其他方案不会被记成此兼容端点的精确硬限。 [zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)

## 2026-12-26 批次 159 复核

**compute/providers/zhipu.json** 官方目录仍列 GLM-4.7-FlashX 200K/128K，精确整数表未列此型号；保留 128000 输出预算。输入、输出和缓存读费率依当前价表，缓存存储的 0 系限时活动，改用限时免费说明。 [glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/zhipu.json

[查看配置](../../../../../compute/providers/zhipu.json) · [接入面说明](../access/providers--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/zhipu.json","id":"glm-4.7-flashx"} -->
```json
{
  "contextWindow": 200000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat",
    "fast"
  ],
  "capabilities": [
    "chat",
    "fast",
    "long_context",
    "multilingual",
    "tool_use"
  ],
  "inputPrice": 0.5,
  "outputPrice": 3,
  "extra.cacheHitPrice": 0.1,
  "extra.pricingNotes": "智谱国内按量 API，输入、输出与缓存命中为元/百万 token。缓存存储当前限时免费，常规费率待公布。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.7-flashx` | 200000 / 128000 | CNY：0.5 / 3 | `modelName`→[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、`contextWindow`→[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、`inputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`outputPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.cacheHitPrice`→[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、`extra.pricingNotes`→[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | [glm-pricing](../SOURCES.md#glm-pricing)、[zhipu-glm-4-7-page](../SOURCES.md#zhipu-glm-4-7-page)、[zhipu-model-overview](../SOURCES.md#zhipu-model-overview)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-price-review-20261226](../SOURCES.md#zhipu-price-review-20261226)、[zhipu-cn-api-review-20261226](../SOURCES.md#zhipu-cn-api-review-20261226)、[glm-cn-messages-v159](../SOURCES.md#glm-cn-messages-v159)、[glm-cn-overview-v159](../SOURCES.md#glm-cn-overview-v159)、[glm-cn-output-matrix-v159](../SOURCES.md#glm-cn-output-matrix-v159)、[glm-cn-tariff-v159](../SOURCES.md#glm-cn-tariff-v159) | partial | `6d1d2e1ca671ad16e2a24918af2766e62ebefce7808d2a983a3c28787a651bd5` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。官网 GLM-4.7 系列页含 GLM-4.7-FlashX 页签，系列「能力支持」列有 Function Calling；模型概览的 GLM-4.7-FlashX 条目指向该页。精确 API ID 仍未单独证实，绑定方式不变。依据：[zhipu-glm-4-7-page](../SOURCES.md#zhipu-glm-4-7-page)、[zhipu-model-overview](../SOURCES.md#zhipu-model-overview)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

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
