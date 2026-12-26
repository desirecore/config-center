# gpt-6.2-astra：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-6.2-astra`。
- 核验日期：2026-11-18；仅下列字段取得官网证明，未执行收费 API 或订阅账号调用。

## 接入合同与核验边界

原厂 API 确认精确 ID gpt-6.2-astra，型号页的 Model IDs 只列自身；未据此虚构日期快照或原厂 Pro 型号。Work 官方发布记录为2026-11-17，实际读取为2026-11-18。原厂为1050000总窗口、922000独立最大输入、128000最大输出；文字/图像输入与文字输出，不支持音频/视频。最大输入保留在canonical V2事实，冻结V1没有该字段，不能用总窗口代替。

两款API均明确拒none；迁移指南建议none/minimal用户改low。共享thinkingOnly与samplingParametersDeprecated根据原厂型号页/6.2迁移指南保守投影，保护只经过Spec enrich的动态精确模型，不从OpenRouter倒推。low/medium/high/xhigh/max仅是官方通用语法和现有消费者可传的保守子集；未取得独立账号的逐档调用证明，不将该tuple单独列为“完整矩阵已核”。指南推荐medium并不是硬默认，因此API和Codex都不填defaultEffort；routing.defaultMode=auto、tier/priority及不自动选型属于本仓策略。

原厂API基础Chat Completions可用，工具调用必须Responses；本批新行同时显式responsesOnly和V1实际消费的apiFormatOverride=openai-responses，保留旧Provider全局协议与旧模型。移除temperature/top_p/top_logprobs以及include中的message.output_text.logprobs。当前默认short请求不发旧retention，SDK固定store:false与6.2官方ZDR合同相容；本地协议回归不是厂商账号验收。环境变量long产生的旧24h retention、12h/显式缓存、Pro reasoning.mode、多Agent beta与Ultrafast没有在本次声明已适配，不用未来版本号代替消费证明。

Standard USD/百万token短上下文：输入8、输出40、缓存读0.4、30分钟写10、12小时写20；缓存写入不是叠加费。原页272K按十进制1000换算为272000，输入超过272000时整次请求输入/缓存费率×2、输出×1.5。Fast同窗口×2、Batch×0.5；Ultrafast截至2027-02-28为Standard×3、2027-03-01起×6（Pacific time）。这是原厂USD合同，不套用Work/Codex套餐点数，也不将可选服务层级自动启用。

Work/Codex接入只采用官网默认上下文272000；官网说可配置最多1 million（按十进制1000000记录，这是原厂客户端配置能力，不代表本客户端已提供升窗设置），本次不将API1050000冒称订阅默认或硬上限。订阅独立最大输入/输出尚无型号专属字段证据：独立最大输入canonical覆盖为null；独立订阅输出在metadata.knownContract.subscriptionMaxOutputTokens保留null未知。raw/canonical maxOutputTokens=128000仅是本仓预算规划天花板，采用同型号已核API上限并保持既有V1共享规格补缺行为；不是订阅官方上限，也不承诺Codex wire强制发送此值，因此不将该字段列为订阅官网已核。Work的消费端Light与Enterprise Medium默认有条件，CLI/各客户端的具体默认由实际账号和工作区决定，不在这里猜单一hard default。

Ultra是上层subagents编排，Ultrafast是速度层级；二者都不作为新effort枚举，Pro也不新造原厂模型ID。6.2的前缀/模型降级/账号变化可能丢弃reasoning items、影响质量/费用，但不是Fable式prefix400。当前客户端可能编辑系统/工具/历史，未声明完整保持前缀或缓存命中。原厂、订阅与聚合平台独立记录；未进行收费API、订阅账号或安装GUI验收。

## 字段级来源记录

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-6.2-astra"} -->
```json
{
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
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
    "description": "GPT-6.2 Astra，面向复杂工程、研究与长程任务的多模态推理模型",
    "extra": {
      "thinkingOnly": true,
      "samplingParametersDeprecated": true
    }
  },
  "routing": {
    "tier": "flagship",
    "routingPriority": 50,
    "eligibleForAgent": false,
    "defaultReference": false,
    "reasoning": {
      "supportedModes": [
        "auto",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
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
| `gpt-6.2-astra` | 1050000 / 128000 | 非计价主数据 | `id`→[openai-models-20261118](../SOURCES.md#openai-models-20261118)、`spec.contextWindow`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`spec.maxOutputTokens`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`spec.capabilities`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`spec.supportsReasoning`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`spec.extra.thinkingOnly`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`spec.extra.samplingParametersDeprecated`→[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118) | [openai-models-20261118](../SOURCES.md#openai-models-20261118)、[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118) | partial | `a79b87217128723b5cec281511b286a1757535dfff011f69b3df267cb35a868f` |

### compute/providers/openai.json

[查看配置](../../../../../compute/providers/openai.json) · [接入面说明](../access/providers--openai.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/providers/openai.json","id":"gpt-6.2-astra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.2 Astra，面向复杂工程、研究与长程任务的多模态推理模型",
  "contextWindow": 1050000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "inputPrice": 8,
  "outputPrice": 40,
  "extra": {
    "responsesOnly": true,
    "apiFormatOverride": "openai-responses",
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ]
    },
    "thinkingOnly": true,
    "samplingParametersDeprecated": true,
    "cachedInputPrice": 0.4,
    "pricingNotes": "USD/百万 tokens，Standard短上下文：输入8、输出40、缓存读0.4、30分钟缓存写10、12小时缓存写20。原页272K按十进制1000换算为272000；输入>272000时整次请求输入/缓存费率×2、输出×1.5；Fast同窗口×2，Batch×0.5。Ultrafast截至2027-02-28为Standard×3，2027-03-01起×6（Pacific time）。缓存写非叠加收费。默认缓存沿用上游隐式设置；不宣称旧24h retention、12h/显式缓存、Pro mode或Ultrafast已适配。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.2-astra` | 1050000 / 128000 | USD：8 / 40 | `modelName`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`contextWindow`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`maxOutputTokens`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`capabilities`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`inputPrice`→[openai-pricing62-20261118](../SOURCES.md#openai-pricing62-20261118)、`outputPrice`→[openai-pricing62-20261118](../SOURCES.md#openai-pricing62-20261118)、`extra.cachedInputPrice`→[openai-pricing62-20261118](../SOURCES.md#openai-pricing62-20261118)、`extra.responsesOnly`→[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118)、`extra.apiFormatOverride`→[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118)、`extra.thinkingOnly`→[openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、`extra.samplingParametersDeprecated`→[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118)、`extra.reasoning.supportedEfforts`→[openai-o-deploy-v158](../SOURCES.md#openai-o-deploy-v158) | [openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)、[openai-pricing62-20261118](../SOURCES.md#openai-pricing62-20261118)、[openai-latest62-20261118](../SOURCES.md#openai-latest62-20261118)、[o-price-v157](../SOURCES.md#o-price-v157)、[openai-o-deploy-v158](../SOURCES.md#openai-o-deploy-v158) | partial | `58f8a80791d7a0fd96569f07acf10823c4f794bfa1d70c2b9b0fc6a3a919696a` |

### compute/providers/openai-codex.json

[查看配置](../../../../../compute/providers/openai-codex.json) · [接入面说明](../access/providers--openai-codex.md)

当前参数详情；路由和默认选择属于本仓策略：

<!-- source-details: {"config":"compute/providers/openai-codex.json","id":"gpt-6.2-astra"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "GPT-6.2 Astra，面向复杂工程、研究与长程任务的多模态推理模型；订阅接入的独立输出上限待核",
  "contextWindow": 272000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ]
    }
  },
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/openai-codex.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-6.2-astra` | 272000 / 128000 | USD：未声明 / 未声明 | `modelName`→[openai-work-models-20261118](../SOURCES.md#openai-work-models-20261118)、`contextWindow`→[openai-work-models-20261118](../SOURCES.md#openai-work-models-20261118)、`extra.reasoning.supportedEfforts`→[o-git-v151](../SOURCES.md#o-git-v151) | [openai-work-models-20261118](../SOURCES.md#openai-work-models-20261118)、[o-git-v151](../SOURCES.md#o-git-v151)、[codex-models-v159](../SOURCES.md#codex-models-v159)、[codex-request-v159](../SOURCES.md#codex-request-v159)、[codex-model-info-v159](../SOURCES.md#codex-model-info-v159)、[o-codex-v159](../SOURCES.md#o-codex-v159) | partial | `c83f16734afe4ea850befe577bed32d520fe06ebf3da91f0d5a399fe236a728a` |

## 待核实项

未列出字段仍为未核实；目录、编译和 Schema 校验不能替代账号调用。不同接入面的价格、限制与协议分别核对；未加入默认自动路由。

## 2026-12-26 批次 157 复核

- `compute/providers/openai.json`。原厂同名 Standard 文本短档按百万 token 核对，长上下文、持久缓存、批处理和加速档单独计量。 [o-price-v157](../SOURCES.md#o-price-v157) · [openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)
- `compute/providers/openai-codex.json`。固定提交 Codex 表列默认窗口 272000、可选大窗口 872000、默认档 low。当前只登记客户端可表达的档位。表未列固定输出，现有输出为兼容预算。 [o-git-v151](../SOURCES.md#o-git-v151) · [openai-work-models-20261118](../SOURCES.md#openai-work-models-20261118)
- `compute/model-specs/openai.json`。官方型号页可比对输入或窗口 1050000、输出 128000。对话、批量及付费平台合同按来源页所列字段边界处理。 [openai-astra62-20261118](../SOURCES.md#openai-astra62-20261118)

## 2026-12-26 批次 158 复核

- `compute/providers/openai.json`。部署指南逐项确认原厂 Responses 的 low、medium、high、xhigh、max；推理指南确认拒绝 none。 [openai-o-deploy-v158](../SOURCES.md#openai-o-deploy-v158)

## 2026-12-26 批次 159 复核

- `compute/providers/openai-codex.json`。固定提交的模型目录与协议结构公开上下文、可配置上限和截断策略。Codex ResponsesApiRequest 字段未列独立 max_output_tokens。128000 继续作为本仓请求规划值，订阅上限和额度依账号与实际路由。 [codex-models-v159](../SOURCES.md#codex-models-v159) · [codex-request-v159](../SOURCES.md#codex-request-v159) · [codex-model-info-v159](../SOURCES.md#codex-model-info-v159) · [o-codex-v159](../SOURCES.md#o-codex-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-11-18",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
