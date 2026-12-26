# mistral-large-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistral-large-latest`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 152 核查

**共享规格**　官方 API 型号清单与工具调用矩阵均将 latest 列为 Large 4。1M 窗口按十进制取 1000000，精确整数和输出上限待核。固定 Large 3 独立匹配，不再与 latest 共用规格。 [m4-alias-v152](../SOURCES.md#m4-alias-v152) [m-model-index-v152](../SOURCES.md#m-model-index-v152) [m-tools-v152](../SOURCES.md#m-tools-v152) [m-think-v152](../SOURCES.md#m-think-v152) [m3-pin-v152](../SOURCES.md#m3-pin-v152) [m-python-card-v152](../SOURCES.md#m-python-card-v152) [m-account-v152](../SOURCES.md#m-account-v152)

函数调用示例和原厂 API 名称表互相印证。SDK 模型卡类型的缺省值不决定实际型号上限。历史固定版本独立放在 [mistral-large-2512](mistral-large-2512.md)。

**原厂接入**　直连 latest 采用 Large 4 标准每百万 token 输入 0.7 美元、缓存读 0.07 美元、输出 2.1 美元。只支持 low、medium、high，默认 high。未保留来自 Large 3 的采样值。 [m4-alias-v152](../SOURCES.md#m4-alias-v152) [m-pricing-v152](../SOURCES.md#m-pricing-v152) [m-think-v152](../SOURCES.md#m-think-v152)

## 2026-12-26 批次 151 核查

**共享规格**　官方 JSON 模式示例确认该 ID。Large 3、Large 4 型号页未证实其当前指向。256000 窗口、默认采样及旧价格待核，不能据浮动名称推定版本。 [m-json-v151](../SOURCES.md#m-json-v151) [m-large-v151](../SOURCES.md#m-large-v151) [m-current-v151](../SOURCES.md#m-current-v151) [m-life-v151](../SOURCES.md#m-life-v151)

## 2026-12-26 批次 150 核查

原厂标明固定型号 `mistral-large-2512` 于 2027-04-30 退役。当前型号页没有把 `mistral-large-latest` 列为别名，其独立解析结果待验，暂不据此下架或添加强制日期。[mistral-large-v150](../SOURCES.md#mistral-large-v150)

## 适用接入面

- [compute/providers/mistral.json](../access/providers--mistral.md)
- [compute/model-specs/mistral.json](../access/model-specs--mistral.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/mistral.json

[查看配置](../../../../../compute/providers/mistral.json) · [接入面说明](../access/providers--mistral.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/mistral.json","id":"mistral-large-latest"} -->
```json
{
  "displayName": "Mistral Large 4 (latest)",
  "serviceType": [
    "chat"
  ],
  "description": "mistral-large-latest 当前指向 Large 4，默认 high，原厂窗口 1M，精确版本可选 mistral-large-4。",
  "contextWindow": 1000000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.7,
  "outputPrice": 2.1,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high"
      ],
      "defaultEffort": "high"
    },
    "thinkingOnly": true,
    "cachedInputPrice": 0.07,
    "pricingNotes": "Mistral Standard，美元/百万 token。区域推理、Batch 与 Priority 另计。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-large-latest` | 1000000 / 未声明 | USD：0.7 / 2.1 | `modelName`→[m4-alias-v152](../SOURCES.md#m4-alias-v152)、`contextWindow`→[m4-alias-v152](../SOURCES.md#m4-alias-v152)、`inputPrice`→[m-pricing-v152](../SOURCES.md#m-pricing-v152)、`outputPrice`→[m-pricing-v152](../SOURCES.md#m-pricing-v152)、`extra.cachedInputPrice`→[m-pricing-v152](../SOURCES.md#m-pricing-v152)、`extra.thinkingOnly`→[m-think-v152](../SOURCES.md#m-think-v152)、`extra.reasoning`→[m-think-v152](../SOURCES.md#m-think-v152) | [mistral-large](../SOURCES.md#mistral-large)、[m4-alias-v152](../SOURCES.md#m4-alias-v152)、[m-pricing-v152](../SOURCES.md#m-pricing-v152)、[m-think-v152](../SOURCES.md#m-think-v152) | partial | `89e3899ccf1acac02cc2cd55db2ce5b77375c43cd2f67b277173341ff3ecea17` |

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"mistral-large-latest"} -->
```json
{
  "displayName": "Mistral Large 4 (latest)",
  "match": {
    "exact": [
      "mistral-large-latest"
    ]
  },
  "spec": {
    "contextWindow": 1000000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "Mistral Large 的浮动别名，当前指向 Large 4，原厂 1M 窗口，始终推理。",
    "extra": {
      "thinkingOnly": true
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mistral-large-latest` | 1000000 / 未声明 | 非计价主数据 | `id`→[m4-alias-v152](../SOURCES.md#m4-alias-v152)、`spec.contextWindow`→[m4-alias-v152](../SOURCES.md#m4-alias-v152)、`spec.supportsReasoning`→[m4-alias-v152](../SOURCES.md#m4-alias-v152)、`spec.extra.thinkingOnly`→[m-think-v152](../SOURCES.md#m-think-v152) | [m-json-v151](../SOURCES.md#m-json-v151)、[mistral-models](../SOURCES.md#mistral-models)、[m-large-v151](../SOURCES.md#m-large-v151)、[m-current-v151](../SOURCES.md#m-current-v151)、[m-life-v151](../SOURCES.md#m-life-v151)、[m4-alias-v152](../SOURCES.md#m4-alias-v152)、[m-model-index-v152](../SOURCES.md#m-model-index-v152)、[m-tools-v152](../SOURCES.md#m-tools-v152)、[m-think-v152](../SOURCES.md#m-think-v152)、[m3-pin-v152](../SOURCES.md#m3-pin-v152)、[m-python-card-v152](../SOURCES.md#m-python-card-v152)、[m-account-v152](../SOURCES.md#m-account-v152) | partial | `e5d0eb173a0ac6c39f45a99127f4bd387368563097748389caf5f5670098fb73` |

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
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
