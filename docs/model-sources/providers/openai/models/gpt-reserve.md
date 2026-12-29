# gpt-reserve：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-reserve`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-29 批次 169 移除预设

本仓撤下 Codex 订阅预设及共享规格，在该订阅入口登记原 ID 用于清理存量预设。复核 OpenAI 官方 Codex 源码，Luna Reserve 由服务端在常规额度用尽且 Reserve 可用时触发。此处记录本仓预设移除，原厂账号服务由 OpenAI 管理。此前的配置、字段证明和指纹仅作历史记录。 [额度提示](../SOURCES.md#reserve-banner-v155) · [精确 ID](../SOURCES.md#reserve-id-v152)

## 2026-12-26 批次 155 核查

**选择边界**　服务端确认线程设置后客户端才采用临时路由。会话中的“继续”操作不能用于主动申请资格。V1 借用既有弃用提示隐藏普通手选，V2 候选同时关闭选择资格。保留用户显式配置的兼容解析，未判定停服，也未证明本仓客户端可自动获得授权。

**Codex 订阅**　服务端返回额度授权提示后，Codex 才向 Reserve 分派文本对话。常规选择列表不提供该项。本仓保留显式会话 ID，关闭手选和自动路由。未验证账号资格、窗口或推理档位。 [reserve-banner-v155](../SOURCES.md#reserve-banner-v155)、[reserve-switch-v155](../SOURCES.md#reserve-switch-v155)、[reserve-input-v155](../SOURCES.md#reserve-input-v155)、[reserve-submit-v155](../SOURCES.md#reserve-submit-v155)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154)、[reserve-account-v155](../SOURCES.md#reserve-account-v155)

**共享规格**　官方测试以文本生成 UserTurn 并断言目标为 gpt-reserve。仅核实临时路由的文本对话用途。既不确认独立原厂模型，也不继承常规模型的思考档位和上限。 [reserve-input-v155](../SOURCES.md#reserve-input-v155)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154)、[reserve-scope-v155](../SOURCES.md#reserve-scope-v155)、[reserve-id-v152](../SOURCES.md#reserve-id-v152)、[reserve-picker-v152](../SOURCES.md#reserve-picker-v152)

## 2026-12-26 批次 154 核查

**订阅接入**　官方客户端测试会把排队的文本轮次交给临时 Reserve 路由。模拟额度和会话数据不能证明线上推理档或窗口，继续保留手动入口。 [reserve-turn-v154](../SOURCES.md#reserve-turn-v154) [reserve-limit-v152](../SOURCES.md#reserve-limit-v152) [reserve-session-v152](../SOURCES.md#reserve-session-v152) [o-code-v151](../SOURCES.md#o-code-v151)

**共享规格**　恢复测试在额度恢复后切回原型号。测试中的推理档来自原任务，不是 Reserve 的通用能力证明，继续保留精确匹配。 [reserve-turn-v154](../SOURCES.md#reserve-turn-v154) [reserve-picker-v152](../SOURCES.md#reserve-picker-v152) [reserve-id-v152](../SOURCES.md#reserve-id-v152)

## 2026-12-26 批次 152 核查

**Codex 订阅**　Codex 源码确认 gpt-reserve 是 Luna Reserve 临时路由，仅符合条件的账号在常规额度受限后可用。保留手选，禁止自动路由和默认参考，撤去借用的固定预算与档位。 [reserve-id-v152](../SOURCES.md#reserve-id-v152) [reserve-limit-v152](../SOURCES.md#reserve-limit-v152) [reserve-picker-v152](../SOURCES.md#reserve-picker-v152) [reserve-session-v152](../SOURCES.md#reserve-session-v152) [reserve-cloud-v152](../SOURCES.md#reserve-cloud-v152)

**共享规格**　Luna Reserve 从额度快照指向的常规模型借用展示和推理选项。元数据回退到 GPT-6 Luna 不证明固定模型身份，撤掉 GPT-5.6 Luna 的窗口、输出和静态能力。 [reserve-id-v152](../SOURCES.md#reserve-id-v152) [reserve-picker-v152](../SOURCES.md#reserve-picker-v152) [reserve-session-v152](../SOURCES.md#reserve-session-v152)

只有会话选择器借用 `normal_model_slug` 的展示信息与可选档位。常规模型不可用时，选择器尝试 `gpt-6-luna`。会话请求仍用 Reserve，不能据此继承 Luna 的窗口、输出或可选思考档。共享规格的 auto 仅表示客户端不主动发指定档位。

## 2026-12-26 批次 151 核查

**Codex 订阅**　原厂 API 和订阅候选页均返回 404，公开目录及固定版本客户端清单未列出此标识。保留既有手选兼容预算，未认定其窗口、推理或账号权限。 [o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151) [o-reserve-v151](../SOURCES.md#o-reserve-v151) [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151) [o-alias-v151](../SOURCES.md#o-alias-v151)

**共享规格**　原厂 API 和订阅候选页均返回 404，公开目录及固定版本客户端清单未列出此标识。保留既有手选兼容预算，未认定其窗口、推理或账号权限。 [o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151) [o-reserve-v151](../SOURCES.md#o-reserve-v151) [o-git-v151](../SOURCES.md#o-git-v151) [o-code-v151](../SOURCES.md#o-code-v151) [o-alias-v151](../SOURCES.md#o-alias-v151)

## 适用接入面

- [compute/providers/openai-codex.json](../access/providers--openai-codex.md)
- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 历史字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

批次 168 配置快照，仅列出此前登记的字段证明。

<!-- historical-source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-reserve"} -->
```json
{
  "displayName": "Luna Reserve",
  "serviceType": [
    "chat"
  ],
  "description": "Codex 会话的临时文本对话路由，仅普通额度耗尽且获得服务端授权后临时生效，不能作为常规手选型号。",
  "capabilities": [
    "chat"
  ],
  "extra": {
    "deprecated": true,
    "deprecationNotice": "Luna Reserve 仅在普通额度用尽且 Codex 服务授权当前会话时临时使用。请在常规模型中选型，恢复后回到原模型。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-reserve` | 未声明 / 未声明 | USD：未声明 / 未声明 | `modelName`→[reserve-id-v152](../SOURCES.md#reserve-id-v152)、`serviceType.0`→[reserve-input-v155](../SOURCES.md#reserve-input-v155)、`capabilities.0`→[reserve-turn-v154](../SOURCES.md#reserve-turn-v154) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151)、[o-reserve-v151](../SOURCES.md#o-reserve-v151)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[o-alias-v151](../SOURCES.md#o-alias-v151)、[reserve-id-v152](../SOURCES.md#reserve-id-v152)、[reserve-limit-v152](../SOURCES.md#reserve-limit-v152)、[reserve-picker-v152](../SOURCES.md#reserve-picker-v152)、[reserve-session-v152](../SOURCES.md#reserve-session-v152)、[reserve-cloud-v152](../SOURCES.md#reserve-cloud-v152)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154)、[reserve-banner-v155](../SOURCES.md#reserve-banner-v155)、[reserve-switch-v155](../SOURCES.md#reserve-switch-v155)、[reserve-input-v155](../SOURCES.md#reserve-input-v155)、[reserve-submit-v155](../SOURCES.md#reserve-submit-v155)、[reserve-account-v155](../SOURCES.md#reserve-account-v155)、[reserve-scope-v155](../SOURCES.md#reserve-scope-v155) | partial | `3ddba6c292cf13d8074244def71c9eb08df966d5566c3cfc0ff8fbdc4eda15ac` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

批次 168 配置快照，routing 记录当时的本仓策略。

<!-- historical-source-details: {"config":"compute/model-specs/openai.json","id":"gpt-reserve"} -->
```json
{
  "displayName": "Luna Reserve",
  "match": {
    "exact": [
      "gpt-reserve"
    ]
  },
  "spec": {
    "capabilities": [
      "chat"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "Luna Reserve，仅在符合条件的账号常规额度用尽时临时使用，不应固定为默认模型。可用性和推理档位由当前会话决定。"
  },
  "routing": {
    "tier": "lightweight",
    "routingPriority": 10,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto"
      ],
      "defaultMode": "auto"
    }
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-reserve` | 未声明 / 未声明 | 非计价主数据 | `id`→[reserve-id-v152](../SOURCES.md#reserve-id-v152)、`spec.serviceType.0`→[reserve-input-v155](../SOURCES.md#reserve-input-v155)、`spec.capabilities.0`→[reserve-turn-v154](../SOURCES.md#reserve-turn-v154) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151)、[o-reserve-v151](../SOURCES.md#o-reserve-v151)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[o-alias-v151](../SOURCES.md#o-alias-v151)、[reserve-id-v152](../SOURCES.md#reserve-id-v152)、[reserve-picker-v152](../SOURCES.md#reserve-picker-v152)、[reserve-session-v152](../SOURCES.md#reserve-session-v152)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154)、[reserve-input-v155](../SOURCES.md#reserve-input-v155)、[reserve-scope-v155](../SOURCES.md#reserve-scope-v155)、[reserve-banner-v155](../SOURCES.md#reserve-banner-v155)、[reserve-account-v155](../SOURCES.md#reserve-account-v155) | partial | `c05a9ed2bd0154724fa4ba3c2944c6d85a3580cf1913fba52e9ac9bc3dd66408` |

## 原核查计划存档

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->

## 原始手选策略（已由批次 155 更新）

官方模型页与检索未取得 GPT-Reserve 规格证据。沿用先前显式要求的手动配置，不删除模型；shared spec 的 eligibleForAgent 改为 false，限制自动选型。上下文与能力仍是既有假定值，状态维持 pending；需要原厂正式规格与订阅合同分别核实后才能解开门控。
