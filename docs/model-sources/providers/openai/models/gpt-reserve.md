# gpt-reserve：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-reserve`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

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

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-reserve"} -->
```json
{
  "displayName": "Luna Reserve",
  "serviceType": [
    "chat"
  ],
  "description": "Luna Reserve，仅在符合条件的账号常规额度用尽时临时使用，不应固定为默认模型。可用性和推理档位由当前会话决定。",
  "capabilities": [
    "chat"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-reserve` | 未声明 / 未声明 | USD：未声明 / 未声明 | `modelName`→[reserve-id-v152](../SOURCES.md#reserve-id-v152) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151)、[o-reserve-v151](../SOURCES.md#o-reserve-v151)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[o-alias-v151](../SOURCES.md#o-alias-v151)、[reserve-id-v152](../SOURCES.md#reserve-id-v152)、[reserve-limit-v152](../SOURCES.md#reserve-limit-v152)、[reserve-picker-v152](../SOURCES.md#reserve-picker-v152)、[reserve-session-v152](../SOURCES.md#reserve-session-v152)、[reserve-cloud-v152](../SOURCES.md#reserve-cloud-v152)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154) | partial | `f413282f50967a9000f767f76058a2dc15598398f01acb0e3c56458d989e38d5` |

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-reserve"} -->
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
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-reserve` | 未声明 / 未声明 | 非计价主数据 | `id`→[reserve-id-v152](../SOURCES.md#reserve-id-v152) | [openai-models](../SOURCES.md#openai-models)、[o-gpt-reserve-v151](../SOURCES.md#o-gpt-reserve-v151)、[o-reserve-v151](../SOURCES.md#o-reserve-v151)、[o-git-v151](../SOURCES.md#o-git-v151)、[o-code-v151](../SOURCES.md#o-code-v151)、[o-alias-v151](../SOURCES.md#o-alias-v151)、[reserve-id-v152](../SOURCES.md#reserve-id-v152)、[reserve-picker-v152](../SOURCES.md#reserve-picker-v152)、[reserve-session-v152](../SOURCES.md#reserve-session-v152)、[reserve-turn-v154](../SOURCES.md#reserve-turn-v154) | partial | `c05a9ed2bd0154724fa4ba3c2944c6d85a3580cf1913fba52e9ac9bc3dd66408` |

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
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->

## 临时规格的路由边界

官方模型页与检索未取得 GPT-Reserve 规格证据。沿用先前显式要求的手动配置，不删除模型；shared spec 的 eligibleForAgent 改为 false，限制自动选型。上下文与能力仍是既有假定值，状态维持 pending；需要原厂正式规格与订阅合同分别核实后才能解开门控。
