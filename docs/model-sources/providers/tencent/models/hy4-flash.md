# hy4-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hy4-flash`。
- 核验日期：2026-11-16；仅下列字段取得官网证明，未执行收费 API 或订阅账号调用。

## 接入合同与核验边界

腾讯 TokenHub 原厂目录列出精确型号、图片理解、思考、结构化输出与工具调用。官网限制仅写 1M 总窗口、960k 最大输入、64k 最大输出，本仓按十进制保守换算为 1000000/960000/64000；精确整数待核。最大输入只在 V2 facts.maxInputTokens 中记录，冻结 V1 不新增键。思考档位未取得型号专属证明，保持未知，不合成推理矩阵。

这条共享规格没有声明旧 Hunyuan API 或旧 Token Plan 端点可用。新 TokenHub 套餐列表与接入地址已读取，但未迁移现有整组 Provider。原厂价格和限时折扣只保存在来源目录，不能写入共享规格，也不套用为 OpenRouter 价格；OpenRouter 精确接入若列出，以平台记录独立核实。

## 2026-12-26 更新

12 月 24 日更新后的 TokenHub 列表将 `hy4-flash` 标为 Hy4.1 flash。沿用共享 ID 及十进制预算。仅把 [OpenRouter 精确 ID](../../openrouter/models/tencent--hy4.1-flash.md) 加入匹配，托管价格与输出限制单独维护。

## 2026-12-26 批次 151 复核

**套餐接入**  个人套餐名单和积分表均确认 hy4-flash。额度按套餐抵扣，未单列独立窗口、输出和思考档位，按量数值不作为套餐证明。 [teplan-v151](../SOURCES.md#teplan-v151)、[teprice-v151](../SOURCES.md#teprice-v151)

## 2026-12-26 批次 152 复核

**套餐**　Octop Memory 明确将 hy4-flash 的 high 转为启用思考。仅确认该 ID 的推理适配能力，未将指定档位、实际窗口、计价或关闭开关作为套餐硬约束。匿名目录返回 401。 [tx-memory-v152](../SOURCES.md#tx-memory-v152) [octop-preset-v152](../SOURCES.md#octop-preset-v152) [t-campus-v152](../SOURCES.md#t-campus-v152) [thcli-tests-v152](../SOURCES.md#thcli-tests-v152) [tx-public-models-v152](../SOURCES.md#tx-public-models-v152)

## 2026-12-26 批次 158 复核

**compute/providers/tencent-tokenhub.json** 按量模型可传 high 或 no_think，默认 high。此配置的兼容客户端仅声明能发出的 high，避免把 no_think 误译为 none。 [tx-thinking-v158](../SOURCES.md#tx-thinking-v158)、[tx-models-20261226](../SOURCES.md#tx-models-20261226)、[tx-price-20261226](../SOURCES.md#tx-price-20261226)

## 2026-12-26 批次 159 复核

**compute/coding-plans/tencent-tokenhub-plan.json** Hy4.1 Flash 沿用 hy4-flash ID。 个人版公开积分刊例按百万 token 登记。按量模型目录的 1M/64k 仅用于现行套餐预算参考，套餐硬限和推理参数的同端点资料仍待核。 [tx-catalog-v159](../SOURCES.md#tx-catalog-v159)、[tx-language-wire-v159](../SOURCES.md#tx-language-wire-v159)、[tx-plan-credits-v159](../SOURCES.md#tx-plan-credits-v159)

## 字段级来源记录

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hy4-flash"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 64000,
    "capabilities": [
      "chat",
      "reasoning",
      "vision",
      "tool_use",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "腾讯混元 Hy4.1 Flash，TokenHub 继续使用 hy4-flash，支持图像理解和工具调用"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy4-flash` | 1000000 / 64000 | 非计价主数据 | `id`→[tokenhub-models-20261226](../SOURCES.md#tokenhub-models-20261226)、`spec.contextWindow`→[tokenhub-models-20261226](../SOURCES.md#tokenhub-models-20261226)、`spec.maxOutputTokens`→[tokenhub-models-20261226](../SOURCES.md#tokenhub-models-20261226)、`spec.supportsReasoning`→[tokenhub-models-20261226](../SOURCES.md#tokenhub-models-20261226) | [tokenhub-models-20261116](../SOURCES.md#tokenhub-models-20261116)、[tokenhub-models-20261226](../SOURCES.md#tokenhub-models-20261226) | partial | `94b2e2e511a4e5fb5ffa080c91b381a19aae82ef832b6706f82db1331c9cd708` |

## 2026-12-26 批次 150 的 TokenHub 接入

在独立的 TokenHub 按量和通用个人套餐分别添加此 ID。腾讯云 TokenHub 广州在线推理刊例价，人民币每百万 token。 套餐仅核实型号名单，预算沿用平台表中的 1M 总窗口、960k 输入及 64k 输出，单独的套餐上限未核实。

平台按量文档列出 high 与 no_think，默认 high。现有客户端不能表达 no_think，仅提供 high。套餐也采用 high 作为本仓保守选择。思考工具轮需要保留历史 reasoning_content。账户调用、流式回放与实际扣费待验。

### compute/providers/tencent-tokenhub.json

[查看配置](../../../../../compute/providers/tencent-tokenhub.json) · [接入面说明](../access/providers--tencent-tokenhub.md)

<!-- source-details: {"config":"compute/providers/tencent-tokenhub.json","id":"hy4-flash"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "Hy4.1 Flash，腾讯云 TokenHub 按量 API，支持图片理解、推理和工具调用。",
  "contextWindow": 1000000,
  "maxOutputTokens": 64000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 0.5,
  "outputPrice": 2,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "high"
      ],
      "defaultEffort": "high"
    },
    "cachedInputPrice": 0.02,
    "pricingNotes": "腾讯云 TokenHub 广州在线推理刊例价，人民币每百万 token。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/tencent-tokenhub.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy4-flash` | 1000000 / 64000 | CNY：0.5 / 2 | `modelName`→[tx-models-20261226](../SOURCES.md#tx-models-20261226)、`contextWindow`→[tx-models-20261226](../SOURCES.md#tx-models-20261226)、`maxOutputTokens`→[tx-models-20261226](../SOURCES.md#tx-models-20261226)、`inputPrice`→[tx-price-20261226](../SOURCES.md#tx-price-20261226)、`outputPrice`→[tx-price-20261226](../SOURCES.md#tx-price-20261226)、`extra.cachedInputPrice`→[tx-price-20261226](../SOURCES.md#tx-price-20261226)、`extra.reasoning.defaultEffort`→[tx-thinking-20261226](../SOURCES.md#tx-thinking-20261226)、`extra.reasoning.supportedEfforts`→[tx-thinking-v158](../SOURCES.md#tx-thinking-v158) | [tx-models-20261226](../SOURCES.md#tx-models-20261226)、[tx-price-20261226](../SOURCES.md#tx-price-20261226)、[tx-thinking-20261226](../SOURCES.md#tx-thinking-20261226)、[tx-thinking-v158](../SOURCES.md#tx-thinking-v158) | partial | `ac820d0bceafb45d5bfa5c523cd2c74ebe4c79cd198bb391d8067ed0e40337f7` |

### compute/coding-plans/tencent-tokenhub-plan.json

[查看配置](../../../../../compute/coding-plans/tencent-tokenhub-plan.json) · [接入面说明](../access/coding-plans--tencent-tokenhub-plan.md)

<!-- source-details: {"config":"compute/coding-plans/tencent-tokenhub-plan.json","id":"hy4-flash"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "description": "Hy4.1 Flash，腾讯云通用 Token Plan 个人版，按套餐额度抵扣。",
  "contextWindow": 1000000,
  "maxOutputTokens": 64000,
  "capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "long_context"
  ],
  "source": "preset",
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "high"
      ],
      "defaultEffort": "high"
    },
    "pricingNotes": "个人版积分刊例：每百万 token 未命中输入 10 积分、输出 40 积分、缓存命中输入 0.4 积分。活动积分优惠按当期规则，缓存写入未单列。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/tencent-tokenhub-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy4-flash` | 1000000 / 64000 | 套餐：未声明 / 未声明 | `modelName`→[teplan-v151](../SOURCES.md#teplan-v151)、`capabilities.1`→[tx-memory-v152](../SOURCES.md#tx-memory-v152)、`extra.pricingNotes`→[tx-plan-credits-v159](../SOURCES.md#tx-plan-credits-v159) | [teplan-v151](../SOURCES.md#teplan-v151)、[teprice-v151](../SOURCES.md#teprice-v151)、[tx-plan-20261226](../SOURCES.md#tx-plan-20261226)、[tx-models-20261226](../SOURCES.md#tx-models-20261226)、[tx-thinking-20261226](../SOURCES.md#tx-thinking-20261226)、[tx-memory-v152](../SOURCES.md#tx-memory-v152)、[octop-preset-v152](../SOURCES.md#octop-preset-v152)、[t-campus-v152](../SOURCES.md#t-campus-v152)、[thcli-tests-v152](../SOURCES.md#thcli-tests-v152)、[tx-public-models-v152](../SOURCES.md#tx-public-models-v152)、[tx-catalog-v159](../SOURCES.md#tx-catalog-v159)、[tx-language-wire-v159](../SOURCES.md#tx-language-wire-v159)、[tx-plan-credits-v159](../SOURCES.md#tx-plan-credits-v159) | partial | `aba178606f89d9089e41af9c604086896315f107092147036e473e8d5d917dfd` |

## 待核实项

未列出字段仍为未核实；目录、编译和 Schema 校验不能替代账号调用。不同接入面的价格、限制与协议分别核对；未加入默认自动路由。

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
