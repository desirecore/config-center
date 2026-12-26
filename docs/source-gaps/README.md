# 官网缺失与来源不明：独立清单

本清单只汇总当前仓内证据状态，不声称本轮重新搜索官网。数据主文件和来源状态不变；同一模型在 API、订阅、套餐与共享规格分别计数。

供应商官网入口均已登记；“没有找到供应商官网”目前没有已登记案例。能明确单列的是官网入口读取失败/页面壳、未取得型号专属规格或身份揭示证据，以及缺少字段级证明。不能把这些情况混为“没有官网”。

- 未登记官方入口：**0 条**。
- 未取得可读官网证据：**45 条**。
- 入口有读取记录，但本条模型无字段证明：**126 条**。
- 仅确认 ID，参数来源未登记：**121 条**。
- 已有部分参数证明，仍需区分未证明字段：**413 条**。
- 历史身份/参数不证明当前可用性：**3 条**。

总计 708 条：前四类需要补证；partial 类逐条列出已有数据中尚未登记证明的关键字段，不能全部当作数据已核；historical 另列。

其中 292 条尚无 ID 以外的参数证明，涉及 115 条接入和 177 条共享规格。仅凭缺证不能认定参数错误。

## 默认用途优先复核

仅统计本地预设。多个用途共用同一接入时合并一行，云端动态入口见[默认映射说明](../data-sources/policies/service-map.md)。空缺项以字段清单为限，账号可用性需另验。

| 默认用途 | 模型 | 证据状态 | 待核字段 |
| --- | --- | --- | --- |
| voice_clone | [cosyvoice-clone](../model-sources/providers/alibaba/models/cosyvoice-clone.md) | partial | `modelName` |
| translation | [qwen-mt-plus](../model-sources/providers/alibaba/models/qwen-mt-plus.md) | partial | — |
| rerank | [qwen3-rerank](../model-sources/providers/alibaba/models/qwen3-rerank.md) | partial | — |
| ocr | [qwen3-vl-plus](../model-sources/providers/alibaba/models/qwen3-vl-plus.md) | partial | `defaultTemperature`、`defaultTopP` |
| computer_use | [claude-sonnet-5](../model-sources/providers/anthropic/models/claude-sonnet-5.md) | partial | `extra.adaptiveThinking`、`extra.cachePricing.read`、`extra.cachePricing.write1h`、`extra.cachePricing.write5m`、`extra.samplingParametersDeprecated`、`extra.serverSideWebSearch.searchRequestPriceUsd` |
| reasoning | [deepseek-flash](../model-sources/providers/deepseek/models/deepseek-flash.md) | partial | `defaultTemperature`、`defaultTopP` |
| image_gen | [image-01](../model-sources/providers/minimax/models/image-01.md) | partial | — |
| video_gen | [MiniMax-Hailuo-2.3](../model-sources/providers/minimax/models/minimax-hailuo-2.3.md) | partial | — |
| music_gen | [music-2.6](../model-sources/providers/minimax/models/music-2.6.md) | partial | — |
| tts | [speech-2.8-turbo](../model-sources/providers/minimax/models/speech-2.8-turbo.md) | partial | — |
| chat、vision | [gpt-5.4-mini](../model-sources/providers/openai/models/gpt-5.4-mini.md) | partial | `extra.serverSideWebSearch.searchRequestPriceUsd` |
| fast | [gpt-5.4-nano](../model-sources/providers/openai/models/gpt-5.4-nano.md) | partial | `extra.serverSideWebSearch.searchRequestPriceUsd` |
| responses | [gpt-5.5](../model-sources/providers/openai/models/gpt-5.5.md) | partial | `extra.serverSideWebSearch.searchRequestPriceUsd` |
| omni、realtime_voice | [gpt-realtime-2.1](../model-sources/providers/openai/models/gpt-realtime-2.1.md) | partial | — |
| embedding | [text-embedding-3-small](../model-sources/providers/openai/models/text-embedding-3-small.md) | partial | `contextWindow` |
| asr | [whisper-large-v3](../model-sources/providers/openai/models/whisper-large-v3.md) | partial | `modelName` |
| simultaneous_interpret | [volc-simultaneous](../model-sources/providers/volcengine/models/volc-simultaneous.md) | pending | `modelName` |

## 各供应商清单

| 供应商清单 | 未登记入口 | 入口不可读 | 无字段证明 | 仅 ID | 参数部分已核 | 历史 |
| --- | --- | --- | --- | --- | --- | --- |
| [alibaba](providers/alibaba.md) | 0 | 0 | 4 | 11 | 111 | 2 |
| [anthropic](providers/anthropic.md) | 0 | 0 | 6 | 3 | 18 | 0 |
| [baichuan](providers/baichuan.md) | 0 | 8 | 0 | 0 | 0 | 0 |
| [baidu](providers/baidu.md) | 0 | 0 | 5 | 13 | 2 | 0 |
| [cohere](providers/cohere.md) | 0 | 0 | 0 | 9 | 8 | 0 |
| [deepseek](providers/deepseek.md) | 0 | 0 | 3 | 3 | 5 | 0 |
| [desirecore](providers/desirecore.md) | 0 | 0 | 1 | 0 | 0 | 0 |
| [github-copilot](providers/github-copilot.md) | 0 | 0 | 0 | 0 | 0 | 0 |
| [google](providers/google.md) | 0 | 0 | 2 | 8 | 41 | 0 |
| [infini](providers/infini.md) | 0 | 1 | 0 | 0 | 0 | 0 |
| [kling](providers/kling.md) | 0 | 11 | 0 | 0 | 0 | 0 |
| [kwai](providers/kwai.md) | 0 | 0 | 1 | 0 | 0 | 0 |
| [minimax](providers/minimax.md) | 0 | 0 | 9 | 18 | 36 | 0 |
| [mistral](providers/mistral.md) | 0 | 0 | 3 | 1 | 9 | 0 |
| [moonshot](providers/moonshot.md) | 0 | 0 | 14 | 0 | 15 | 0 |
| [moorethread](providers/moorethread.md) | 0 | 1 | 0 | 0 | 0 | 0 |
| [ollama](providers/ollama.md) | 0 | 0 | 1 | 0 | 0 | 0 |
| [openai](providers/openai.md) | 0 | 0 | 25 | 11 | 66 | 0 |
| [openrouter](providers/openrouter.md) | 0 | 0 | 0 | 0 | 43 | 0 |
| [perplexity](providers/perplexity.md) | 0 | 0 | 4 | 2 | 0 | 0 |
| [siliconflow](providers/siliconflow.md) | 0 | 0 | 3 | 0 | 0 | 0 |
| [stability](providers/stability.md) | 0 | 0 | 3 | 0 | 0 | 0 |
| [stealth](providers/stealth.md) | 0 | 0 | 0 | 0 | 0 | 1 |
| [tencent](providers/tencent.md) | 0 | 0 | 8 | 4 | 5 | 0 |
| [typesafe](providers/typesafe.md) | 0 | 0 | 0 | 3 | 3 | 0 |
| [volcengine](providers/volcengine.md) | 0 | 24 | 18 | 9 | 22 | 0 |
| [xai](providers/xai.md) | 0 | 0 | 3 | 1 | 4 | 0 |
| [xiaomi](providers/xiaomi.md) | 0 | 0 | 8 | 7 | 9 | 0 |
| [xunfei](providers/xunfei.md) | 0 | 0 | 2 | 0 | 2 | 0 |
| [zhipu](providers/zhipu.md) | 0 | 0 | 3 | 18 | 14 | 0 |

最新实际重检候选与统一复核说明见 [2026-12-26 来源重检](../source-rechecks/2026-12-26/README.md)。本目录计数仍依据原已登记字段证明，候选未自动提高原核验状态。

另外单列：[型号/身份专属证据缺口](identities.md)、[非模型 API 证据不足](api-contracts.md)、[本仓策略历史依据缺失](policy-origins.md)。供应商记录详见上述细分文件，不在总目录堆全部模型。

更新来源登记后运行 `npm run sources:gaps` 重新生成本目录及供应商清单；`npm run sources:gaps:check` 检查是否过期。生成器不会增加已核字段、改来源状态或写入主数据。
