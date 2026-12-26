# deepseek-v4-flash-vision-exp：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v4-flash-vision-exp`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 2026-12-26 接入变更

原厂已下线旧模型，原名称转发到 `deepseek-flash`（目前为 V4.1-Flash-1214），按新 Flash 分时价格结算。移除直连预置并记入 tombstones，保留共享规格供其他平台解析。[deepseek-price-20261226](../SOURCES.md#deepseek-price-20261226)

## 适用接入面

- [compute/providers/deepseek.json（历史）](../access/providers--deepseek.md)
- [compute/model-specs/deepseek.json](../access/model-specs--deepseek.md)

## 2026-12-26 批次 151 复核

**共享规格**　8 月官方公告确认该精确实验 ID 支持图像理解和工具任务。原模型已下线，直连兼容转发，关闭实验 ID 的 Agent 自动选择。历史预算仍待证实。 [ds-events-v151](../SOURCES.md#ds-events-v151)

## 批次 157 复核

**`compute/model-specs/deepseek.json`** 原厂确认视觉实验版已退役，旧请求名转派现行 Flash 并按现行规格和价格服务。保留精确历史匹配。 [ds-legacy-flash-v157](../SOURCES.md#ds-legacy-flash-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157)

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
    "reasoning",
    "vision"
  ],
  "capabilities": [
    "chat",
    "code",
    "reasoning",
    "deep_thinking",
    "vision",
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
| `deepseek-v4-flash-vision-exp` | 1000000 / 384000 | CNY：1.008 / 2.016 | `modelName`→[deepseek-pricing](../SOURCES.md#deepseek-pricing) | [deepseek-pricing](../SOURCES.md#deepseek-pricing) | partial | `d4fdcc2e6a816ed5b77fd7db8f939c894362c81a0c200a411e34474cece46ccc` |

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-v4-flash-vision-exp"} -->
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
      "vision",
      "multilingual",
      "tool_use"
    ],
    "serviceType": [
      "chat",
      "reasoning",
      "vision"
    ],
    "defaultTemperature": 1,
    "supportsReasoning": true,
    "releasedAt": "2026-08-21",
    "extra": {
      "supportsThinking": true,
      "thinkingDefault": true
    },
    "description": "DeepSeek V4 Flash 视觉实验版，原厂已下线，旧 API ID 转发至 deepseek-flash。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v4-flash-vision-exp` | 1000000 / 384000 | 非计价主数据 | `id`→[ds-events-v151](../SOURCES.md#ds-events-v151)、`spec.capabilities.4`→[ds-events-v151](../SOURCES.md#ds-events-v151) | [deepseek-pricing](../SOURCES.md#deepseek-pricing)、[ds-events-v151](../SOURCES.md#ds-events-v151)、[ds-legacy-flash-v157](../SOURCES.md#ds-legacy-flash-v157)、[ds-pricing-v157](../SOURCES.md#ds-pricing-v157) | historical | `7c116fec00222eab9ad545b8eccc3bd2ede82a7d9b33a90d050d38b46cebea10` |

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
