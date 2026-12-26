# hunyuan-turbos-vision：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hunyuan-turbos-vision`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/tencent.json](../access/providers--tencent.md)
- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  智能体平台曾使用此短名，但其公告仅限该入口。TokenHub 的 vision-video 日期型号不能证明旧混元视觉规格。 [adp-vision-v151](../SOURCES.md#adp-vision-v151)、[teapi-v151](../SOURCES.md#teapi-v151)

## 2026-12-26 批次 152 复核

**共享规格**　腾讯 WeKnora 同名种子给出 32000 窗口、8000 输出、文本和图像输入，标记非推理。按该短名修订，去掉跨系列 family，不能推断现行渠道可用。 [we-data-v152](../SOURCES.md#we-data-v152) [we-api-v152](../SOURCES.md#we-api-v152)

## 2026-12-26 批次 159 复核

**compute/model-specs/tencent.json** 腾讯 WeKnora 的旧短名配置继续独立匹配。移除无法按该旧短名和渠道确认的温度；不沿用 Vision Video 的默认值。 [we-data-v152](../SOURCES.md#we-data-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

## 2026-12-26 移出腾讯预置

腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。 旧参数与指纹仅作历史记录。[tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226)

### compute/providers/tencent.json

[查看配置](../../../../../compute/providers/tencent.json) · [接入面说明](../access/providers--tencent.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/tencent.json","id":"hunyuan-turbos-vision"} -->
```json
{
  "contextWindow": 32768,
  "maxOutputTokens": 16384,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "image_understanding",
    "fast",
    "tool_use"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 0.8,
  "outputPrice": 2
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-turbos-vision` | 32768 / 16384 | CNY：0.8 / 2 | 待核实 | [tencent](../SOURCES.md#tencent) | pending | `5918fc18e4bb8490f9e8b8f916e1d75931a381d25ae255093c0d119a10f7d2b1` |

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hunyuan-turbos-vision"} -->
```json
{
  "spec": {
    "contextWindow": 32000,
    "maxOutputTokens": 8000,
    "capabilities": [
      "chat",
      "code",
      "vision",
      "image_understanding",
      "fast",
      "tool_use"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "混元 TurboS Vision，腾讯 WeKnora 的旧版文本和图片配置，不继承 Vision Video 版本。",
    "supportsReasoning": false
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-turbos-vision` | 32000 / 8000 | 非计价主数据 | `id`→[we-data-v152](../SOURCES.md#we-data-v152)、`spec.contextWindow`→[we-data-v152](../SOURCES.md#we-data-v152)、`spec.maxOutputTokens`→[we-data-v152](../SOURCES.md#we-data-v152)、`spec.supportsReasoning`→[we-data-v152](../SOURCES.md#we-data-v152) | [adp-vision-v151](../SOURCES.md#adp-vision-v151)、[teapi-v151](../SOURCES.md#teapi-v151)、[tencent](../SOURCES.md#tencent)、[we-data-v152](../SOURCES.md#we-data-v152)、[we-api-v152](../SOURCES.md#we-api-v152) | partial | `7b63659ea109320ff0037b64aa0f6a77d4d58d6182dd64ab9824d63827cf77eb` |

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
  "supplier": "tencent",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
