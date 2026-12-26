# kimi-k2.6：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kimi-k2.6`。
- 核验日期：2026-10-03；本轮重新读取官网，逐接入面只确认下表列出的字段；其余仍待核实。

## 适用接入面

- 历史接入 [compute/providers/moonshot.json](../access/providers--moonshot.md)
- [compute/model-specs/moonshot.json](../access/model-specs--moonshot.md)

## 2026-12-26 批次 151 复核

**接入**　按量平台仅向存量账号开放，官方预计 12 月底下线，未给出具体时刻。保留预设，去掉可导致请求失败的显式采样默认值并限制强制工具选择。 [kimi-state-v151](../SOURCES.md#kimi-state-v151) [kimi-params-v151](../SOURCES.md#kimi-params-v151)

## 2026-12-26 批次 155

原厂仅向 11 月 1 日前注册的用户继续提供此型号，预计于 2026 年 12 月底全面下线。撤下国内按量预设，未虚构具体停服日。规格仅保留原有精确标识，退出 Agent 自动选择。 [原厂公告](../SOURCES.md#kimi-state-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/moonshot.json

[查看配置](../../../../../compute/providers/moonshot.json) · [接入面说明](../access/providers--moonshot.md)

撤下前的参数和来源快照仅供历史回查。

<!-- historical-source-details: {"config":"compute/providers/moonshot.json","id":"kimi-k2.6"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "kimi-k2.6，仅历史账号可用，官方预计 2026 年 12 月底下线。",
  "contextWindow": 262144,
  "maxOutputTokens": 32768,
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "tool_use",
    "agent",
    "long_context",
    "vision",
    "video_understanding",
    "image_understanding"
  ],
  "inputPrice": 6.5,
  "outputPrice": 27,
  "extra": {
    "thinking": {
      "default": "enabled",
      "disabledTemperature": 0.6
    },
    "cacheHitPrice": 1.1,
    "supportedImageFormats": [
      "png",
      "jpeg",
      "webp",
      "gif"
    ],
    "supportedVideoFormats": [
      "mp4",
      "mpeg",
      "mov",
      "avi",
      "x-flv",
      "mpg",
      "webm",
      "wmv",
      "3gpp"
    ],
    "forcedToolChoiceUnsupported": true,
    "samplingParametersDeprecated": true
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `kimi-k2.6` | 262144 / 32768 | CNY：6.5 / 27 | `modelName`→[kimi-state-v151](../SOURCES.md#kimi-state-v151)、`contextWindow`→[kimi-pricing](../SOURCES.md#kimi-pricing)、`inputPrice`→[kimi-pricing](../SOURCES.md#kimi-pricing)、`outputPrice`→[kimi-pricing](../SOURCES.md#kimi-pricing)、`extra.cacheHitPrice`→[kimi-pricing](../SOURCES.md#kimi-pricing)、`extra.thinking.default`→[kimi-k26](../SOURCES.md#kimi-k26)、`extra.thinking.disabledTemperature`→[kimi-k26](../SOURCES.md#kimi-k26)、`extra.samplingParametersDeprecated`→[kimi-params-v151](../SOURCES.md#kimi-params-v151)、`extra.forcedToolChoiceUnsupported`→[kimi-params-v151](../SOURCES.md#kimi-params-v151) | [kimi-pricing](../SOURCES.md#kimi-pricing)、[kimi-k26](../SOURCES.md#kimi-k26)、[kimi-state-v151](../SOURCES.md#kimi-state-v151)、[kimi-params-v151](../SOURCES.md#kimi-params-v151) | partial | `15a93f49be92afa9641e5e654813da83a6d326ebed88e2a088a341faa3ee1777` |

### compute/model-specs/moonshot.json

[查看配置](../../../../../compute/model-specs/moonshot.json) · [接入面说明](../access/model-specs--moonshot.md)

现有规格仅用于旧配置匹配，历史上限不代表当前可用性。

<!-- source-details: {"config":"compute/model-specs/moonshot.json","id":"kimi-k2.6"} -->
```json
{
  "match": {
    "exact": [
      "kimi-k2.6"
    ]
  },
  "spec": {
    "contextWindow": 262144,
    "maxOutputTokens": 16384,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "tool_use",
      "agent",
      "long_context",
      "vision"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 1,
    "supportsReasoning": true
  },
  "routing": {
    "tier": "balanced",
    "routingPriority": 45,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "off",
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh"
      ],
      "defaultMode": "medium"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/moonshot.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-k2.6` | 262144 / 16384 | 非计价主数据 | `id`→[kimi-pricing](../SOURCES.md#kimi-pricing)、`spec.contextWindow`→[kimi-pricing](../SOURCES.md#kimi-pricing) | [kimi-pricing](../SOURCES.md#kimi-pricing) | historical | `5260c69b31c4b1e18fd85d7cfd3b98830c1251ed684d16c859682047489b40b9` |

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
  "supplier": "moonshot",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
