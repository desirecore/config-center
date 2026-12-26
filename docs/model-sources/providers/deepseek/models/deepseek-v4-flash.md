# deepseek-v4-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v4-flash`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 2026-12-26 接入变更

原厂已下线旧模型，原名称转发到 `deepseek-flash`（目前为 V4.1-Flash-1214），按新 Flash 分时价格结算。移除直连预置并记入 tombstones，保留共享规格供其他平台解析。[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)

## 适用接入面

- [compute/providers/deepseek.json（历史）](../access/providers--deepseek.md)
- [compute/model-specs/deepseek.json](../access/model-specs--deepseek.md)

## 2026-12-26 批次 151 复核

**共享规格**　2026 年 4 月直连发布 1M 窗口，8 月说明思考档位。旧型号现已下线，原厂 API ID 兼容转发至 V4.1 Flash。百度托管不随原厂转发而全局退役。 [ds-events-v151](../SOURCES.md#ds-events-v151) [ds-apr-v151](../SOURCES.md#ds-apr-v151) [ds-aug-v151](../SOURCES.md#ds-aug-v151)

## 批次 157 复核

**`compute/model-specs/deepseek.json`** 原厂确认 V4 Flash 已退役，旧请求名转派现行 Flash 并按现行规格和价格服务。旧规格保留精确历史匹配，退出家族匹配和自动选型。 [ds-legacy-flash-v157](../SOURCES.md#ds-legacy-flash-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/deepseek.json

[查看配置](../../../../../compute/providers/deepseek.json) · [接入面说明](../access/providers--deepseek.md)

以下为已移除预置的历史参数和核验记录。

```json
{
  "contextWindow": 1000000,
  "maxOutputTokens": 384000,
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "code",
    "reasoning",
    "deep_thinking",
    "long_context",
    "multilingual",
    "tool_use"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 1.008,
  "outputPrice": 2.016,
  "extra.reasoning": {
    "supportedEfforts": [
      "low",
      "high",
      "max"
    ],
    "defaultEffort": "high"
  },
  "extra.cacheHitPrice": 0.02016
}
```


| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-flash` | 1000000 / 384000 | CNY：1.008 / 2.016 | `modelName`→[deepseek-pricing](../SOURCES.md#deepseek-pricing) | [deepseek-pricing](../SOURCES.md#deepseek-pricing) | partial | `745285c735d07111a7469def29dca0a22b984736a2bb2d2e18b59129734c82f4` |

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-v4-flash"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 384000,
    "capabilities": [
      "chat",
      "code",
      "reasoning",
      "deep_thinking",
      "multilingual",
      "tool_use"
    ],
    "serviceType": [
      "chat",
      "reasoning"
    ],
    "defaultTemperature": 1,
    "supportsReasoning": true,
    "extra": {
      "supportsThinking": true,
      "thinkingDefault": true
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-flash` | 1000000 / 384000 | 非计价主数据 | `id`→[ds-events-v151](../SOURCES.md#ds-events-v151)、`spec.contextWindow`→[ds-apr-v151](../SOURCES.md#ds-apr-v151)、`spec.supportsReasoning`→[ds-aug-v151](../SOURCES.md#ds-aug-v151) | [deepseek-pricing](../SOURCES.md#deepseek-pricing)、[ds-events-v151](../SOURCES.md#ds-events-v151)、[ds-apr-v151](../SOURCES.md#ds-apr-v151)、[ds-aug-v151](../SOURCES.md#ds-aug-v151)、[ds-legacy-flash-v157](../SOURCES.md#ds-legacy-flash-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157) | historical | `bcc52aec1d9846eb513a7fc5d9895559ed6d14cb525c4908695c281f2a87fb44` |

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
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
