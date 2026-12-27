# OpenAI：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### openai-models

- 入口：[openai-models](https://developers.openai.com/api/docs/models)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`OpenAI 直连 API 模型目录；价格为 USD，订阅可用性另核`。
### openai-sol61

- 入口：[openai-sol61](https://developers.openai.com/api/docs/models/gpt-6.1-sol.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`OpenAI 直连 API；标准 USD token 计价；内在规格可跨接入面参考`。
### whisper

- 入口：[whisper](https://github.com/openai/whisper)
- 类型：`official-repository`；当前读取状态：`fetched`；地域/接入面：`OpenAI 官方开源仓库；本地模型安装与实际服务另核`。

### gpt-5-5-api

- 入口：[gpt-5-5-api](https://developers.openai.com/api/docs/models/gpt-5.5.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### gpt-5-5-pro-api

- 入口：[gpt-5-5-pro-api](https://developers.openai.com/api/docs/models/gpt-5.5-pro.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### gpt-5-4-api

- 入口：[gpt-5-4-api](https://developers.openai.com/api/docs/models/gpt-5.4.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### gpt-5-4-pro-api

- 入口：[gpt-5-4-pro-api](https://developers.openai.com/api/docs/models/gpt-5.4-pro.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### gpt-5-4-mini-api

- 入口：[gpt-5-4-mini-api](https://developers.openai.com/api/docs/models/gpt-5.4-mini.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### gpt-5-4-nano-api

- 入口：[gpt-5-4-nano-api](https://developers.openai.com/api/docs/models/gpt-5.4-nano.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性。

### openai-gpt-5-nano-tools

- 入口：[openai-gpt-5-nano-tools](https://developers.openai.com/api/docs/models/gpt-5-nano.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况。

### openai-gpt-4-1-nano-tools

- 入口：[openai-gpt-4-1-nano-tools](https://developers.openai.com/api/docs/models/gpt-4.1-nano.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况。

### openai-gpt-5-4-nano-tools

- 入口：[openai-gpt-5-4-nano-tools](https://developers.openai.com/api/docs/models/gpt-5.4-nano.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况。

### openai-gpt-oss-120b-tools

- 入口：[openai-gpt-oss-120b-tools](https://developers.openai.com/api/docs/models/gpt-oss-120b.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：OpenAI 开放权重型号页；直连只有 Responses 端点，其他托管平台另核；2026-10-05 只核对 function_calling。

## 已知边界与核验说明

GPT-6.1 Sol 的窗口、输出、推理档位与直连计价已再次核对。API 参数不能自动套用到订阅后端；订阅的档位限制保留接入面记录。其他旧型号尚未在本次逐字段复核。

2026-10-05 工具调用核对：以上 `openai-gpt-5-nano-tools`、`openai-gpt-4-1-nano-tools`、`openai-gpt-5-4-nano-tools`、`openai-gpt-oss-120b-tools` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

`extra.responsesOnly` 是为工具调用采用的保守协议收紧。官网要求工具调用走 Responses；普通无工具的 Chat Completions 仍支持，不能把此配置理解为原厂完全不支持 Chat Completions。

### realtime21-spec

- 入口：[realtime21-spec](https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md)
- 读取状态：`fetched`；只确认精确型号、总窗口与最大输出；不证明接入协议已验收。

### realtime21mini-spec

- 入口：[realtime21mini-spec](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md)
- 读取状态：`fetched`；只确认精确型号、总窗口与最大输出；不证明接入协议已验收。

### realtimetranslate-spec

- 入口：[realtimetranslate-spec](https://developers.openai.com/api/docs/models/gpt-realtime-translate.md)
- 读取状态：`fetched`；只确认精确型号、总窗口与最大输出；不证明接入协议已验收。

### openai-deprecations

- 入口：[openai-deprecations](https://developers.openai.com/api/docs/deprecations.md)；本轮读取正文，Nano停止日2027-04-01，当前只deprecated。

## 2026-10-28 新型号核对

Terra 原厂 API 明确窗口 1050000、最大输入 922000、最大输出 128000。最大输入保存在 V2 facts.maxInputTokens，冻结 V1 契约没有新增键。原厂启用已有 responsesOnly；Codex 不声明 none 档，保留原订阅协议，不把 CLI 0.159.0 写成 DesireCore 版本门槛。长上下文倍率、缓存写入与不同服务层级记录在计价说明。

### openai-terra61

- 入口：[openai-terra61](https://developers.openai.com/api/docs/models/gpt-6.1-terra.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-6.1-terra.md。
- 适用范围：OpenAI API 原厂 GPT-6.1 Terra；精确窗口、输入与输出上限、模态、Responses 工具合同和 USD Standard 计价。

### openai-terra61-codex

- 入口：[openai-terra61-codex](https://developers.openai.com/codex/models.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://learn.chatgpt.com/docs/models.md。
- 适用范围：Work/Codex 官方型号目录；仅证明订阅产品列出 Terra，不证明订阅账号、独立窗口或每个推理档位。

## 2026-11-01 语音转写核对

核对转写模型的弃用公告、新模型 ID、端点、格式、语言参数与计价，未进行收费 API 调用。同日重读官方仓库 [whisper](#whisper) 的 README：列出 `large-v3`，没有 `whisper-large-v3` 这个 ID，也不提供 HTTP 服务。

### openai-gpt-transcribe

- 入口：[openai-gpt-transcribe](https://developers.openai.com/api/docs/models/gpt-transcribe.md)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-transcribe.md。
- 适用范围：OpenAI API 原厂 gpt-transcribe 型号页；精确 ID、模态、端点支持与按音频分钟计价。

### openai-file-transcription

- 入口：[openai-file-transcription](https://developers.openai.com/api/docs/guides/speech-to-text.md)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/speech-to-text.md。
- 适用范围：OpenAI 文件转写指南；推荐模型、输入格式、25 MB 上限、languages 取代 language、流式输出。

### openai-audio-transcriptions-api

- 入口：[openai-audio-transcriptions-api](https://developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create.md)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create.md。
- 适用范围：OpenAI Audio Transcriptions 请求与响应字段；language、languages、text。

### openai-transcription-deprecations

- 入口：[openai-transcription-deprecations](https://developers.openai.com/api/docs/deprecations.md)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/deprecations.md。
- 适用范围：OpenAI 弃用公告的 2026-08-26 转写模型段；whisper-1 等 2027-02-26 停服及推荐替代。

## 2026-11-16 新型号核对

新增 Image 2.6 Flare/Sunburst 官方 Images API 规格。两者仅支持 images/generations 与 images/edits，不支持 Responses/Chat Completions；本批只记录共享规格，未向无媒体适配的文本 Provider 新增可调用条目。USD/M：文字输入5/缓存1.25，图像输入8/缓存2、输出30。contextWindow/maxOutputTokens 官网未声明，保持 unknown；价格不进入共享规格。

### openai-image26-flare

- 入口：[openai-image26-flare](https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md。
- 适用范围：OpenAI Images API Flare 2.6；精确ID、文字/图像输入、图像输出、端点及USD token价格。

### openai-image26-sunburst

- 入口：[openai-image26-sunburst](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md。
- 适用范围：OpenAI Images API Sunburst 2.6；精确ID、文字/图像输入、图像输出、端点及USD token价格。

### openai-image26-guide

- 入口：[openai-image26-guide](https://developers.openai.com/api/docs/guides/image-generation.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/image-generation.md。
- 适用范围：OpenAI Images API 2.6；complexity、图像生成/编辑等请求合同，当前客户端适配另核。

## 2026-11-18 GPT-6.2 增量核对

本轮读取两款精确 API 型号页、API 总目录、迁移/推理/计价/缓存/前缀指南，以及 Work/Codex 的型号和发布记录。正式发布记录为 2026-11-17，实际读取日期为 2026-11-18；不将读取日期当作发布日期。公开型号页各只列 `gpt-6.2-sol`、`gpt-6.2-astra`，没有据此虚构日期快照或 6.2 Pro 原厂 ID。

原厂两款均为 1050000 总窗口、922000 独立最大输入、128000 最大输出；文字/图像输入、文字输出。基础 Chat Completions 仍支持，工具调用必须使用 Responses。新原厂接入同时声明 `responsesOnly` 和实际被 V1 消费的 `apiFormatOverride=openai-responses`，不改 Provider 全局协议或旧模型。API 明确拒绝 none，迁移指南建议原 none/minimal 用户改用 low。共享规格据两原厂型号页及 6.2 迁移指南保守投影 thinkingOnly 与 samplingParametersDeprecated，保护只经过 Spec enrich 的动态精确模型；这是原厂接口硬约束，不从 OpenRouter 反推，也不冒称完整的推理档位矩阵。仅列出现有消费者可传且官方通用配置语法覆盖的 low/medium/high/xhigh/max 子集，不宣称逐模型全部档位或账号已验收；指南中的 medium 是集成建议，不冒充硬默认值，因此不写 defaultEffort。shared routing 的 auto 是本仓策略。

原厂 Responses 请求应移除 temperature/top_p/top_logprobs 及 include 中的 message.output_text.logprobs；Pro 模式、Multi-agent beta、Ultrafast 与显式缓存均不因官网支持便声明本仓已适配。6.2 支持符合资格的 ZDR，迁移指南明确此时 Responses 将 store 视作 false，不能把“store 键含 false 一律拒绝”当作事实。默认缓存请求与设置 `PI_CACHE_RETENTION=long` 的旧 24h retention 路径分别审计；官网要求迁移到 prompt_cache_options.ttl=30m，当前没有据此声称旧 long 或 12h 缓存已适配。缓存写入不是在正常输入价之上叠加收费。前缀、模型降级、用户或组织变更可能令 reasoning items 被服务端丢弃，影响质量、用量与缓存；不是 Fable 5.2 的 prefix 400 合同。

Work/Codex 独立记录：Sol 默认上下文 500000，Astra 默认 272000；官网说可配置最多 1 million，不把原厂 1050000 改称订阅默认值。未取得订阅独立最大输入/输出的型号专属证明，独立最大输入 canonical 为 null；独立订阅输出上限继续在 metadata.knownContract 中记为 unknown。raw/canonical 的 maxOutputTokens=128000 仅是本仓预算规划天花板，采用同型号已核 API 上限并保持既有 V1 共享规格补缺行为；不是订阅官方上限，也不承诺 Codex wire 强制发送此上限，不把该字段列为订阅官网已核。Work 消费端 Light/Enterprise Medium、CLI 或客户端默认各自有条件，不填单一 defaultEffort。五档只作兼容子集，none/minimal/ultra 不加入；Ultra 的多智能体编排、Ultrafast 的服务速度与原厂 reasoning.mode=pro 分别记录。未执行收费 API、真实订阅账号或已安装客户端验收。


数值换算：原厂长输入价格阈值272K按十进制1000换算为272000；Work可配置的1 million按十进制1000000记录。二者不当作官网给出不同接入面相同的硬输入/输出限制，OR的min_prompt_tokens原字段另行保存。

### openai-sol62-20261118

- 入口：[openai-sol62-20261118](https://developers.openai.com/api/docs/models/gpt-6.2-sol.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-6.2-sol.md。
- 适用范围：OpenAI API GPT-6.2 Sol；精确ID、模态、上下文1050000、独立输入922000/输出128000、端点与USD Standard价。

### openai-astra62-20261118

- 入口：[openai-astra62-20261118](https://developers.openai.com/api/docs/models/gpt-6.2-astra.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models/gpt-6.2-astra.md。
- 适用范围：OpenAI API GPT-6.2 Astra；精确ID、模态、上下文1050000、独立输入922000/输出128000、端点与USD Standard价。

### openai-models-20261118

- 入口：[openai-models-20261118](https://developers.openai.com/api/docs/models.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/models.md。
- 适用范围：OpenAI原厂公共API目录；确认两条6.2精确ID，不作为ChatGPT订阅预算证明。

### openai-latest62-20261118

- 入口：[openai-latest62-20261118](https://developers.openai.com/api/docs/guides/latest-model.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/latest-model.md。
- 适用范围：6.2原厂迁移指南；工具调用要求Responses、采样/logprobs限制、缓存迁移和ZDR的store:false边界。

### openai-reasoning62-20261118

- 入口：[openai-reasoning62-20261118](https://developers.openai.com/api/docs/guides/reasoning.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/reasoning.md。
- 适用范围：OpenAI API推理参数语法与6.2 none拒绝；通用effort列表不是逐模型全档账号验收；pro是reasoning.mode。

### openai-pricing62-20261118

- 入口：[openai-pricing62-20261118](https://developers.openai.com/api/docs/pricing.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/pricing.md。
- 适用范围：OpenAI API Standard/Batch/Fast/Ultrafast按服务层及长短上下文独立计价，USD每百万tokens。

### openai-cache62-20261118

- 入口：[openai-cache62-20261118](https://developers.openai.com/api/docs/guides/prompt-caching.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/prompt-caching.md。
- 适用范围：OpenAI API缓存合同；30m/12h、cache-write非叠加收费与prompt_cache_key账户分组；旧retention迁移另核。

### openai-prefix62-20261118

- 入口：[openai-prefix62-20261118](https://developers.openai.com/api/docs/guides/keep-prefix-unchanged.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://developers.openai.com/api/docs/guides/keep-prefix-unchanged.md。
- 适用范围：OpenAI API多轮前缀变更；6.2会丢弃不匹配的reasoning items，不冒称Fable式400拒绝。

### openai-work-models-20261118

- 入口：[openai-work-models-20261118](https://developers.openai.com/codex/models.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://learn.chatgpt.com/docs/models.md。
- 适用范围：Work/Codex官网型号目录；6.2 Sol默认上下文500000、Astra272000；不证明API128000输出是订阅上限。

### work-whatsnew62-20261118

- 入口：[work-whatsnew62-20261118](https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol.md。
- 适用范围：OpenAI Work官方2026-11-17发布记录；6.2两款在Work/Codex/API推出、套餐与工作区门控。

### work-prompt62-20261118

- 入口：[work-prompt62-20261118](https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra.md。
- 适用范围：Work/Codex 6.2官方提示指南；Ultra使用subagents编排，不等同单模型effort或原厂独立Pro模型ID。

### work-speed62-20261118

- 入口：[work-speed62-20261118](https://learn.chatgpt.com/docs/agent-configuration/speed.md)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://learn.chatgpt.com/docs/agent-configuration/speed.md。
- 适用范围：Work/Codex 6.2 Fast/Ultrafast可用性与额外额度，Ultra编排与Ultrafast服务速度是不同功能。

### openai-codex-retirements-20261130

- 入口：[openai-codex-retirements-20261130](https://learn.chatgpt.com/docs/models)。
- 读取日期：2026-11-30。原入口 developers.openai.com/codex/models 跳转至 learn.chatgpt.com/docs/models，已核对退役段正文。
- 适用范围：ChatGPT 登录的 Codex。GPT-5.4 和 GPT-5.4 mini 于 2026-08-31 退出此接入，GPT-5.3-Codex-Spark 于 2026-09-14 退出，GPT-5.5 于 2026-10-14 19:00 UTC 退出。

## 2026-12-12 增量核查

### openai-astra63-20261212

- 入口：[openai-astra63-20261212](https://developers.openai.com/api/docs/models/gpt-6.3-astra.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://developers.openai.com/api/docs/models/gpt-6.3-astra.md。
- 适用范围：原厂 API 精确 ID、模态、独立限制、固定推理档位与 Standard 计价。

### openai-astra63-migration-20261212

- 入口：[openai-astra63-migration-20261212](https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md。
- 适用范围：Responses 迁移、Persistent 与固定档位、Pro 和 Ultrafast 的可用范围。

### openai-codex63-20261212

- 入口：[openai-codex63-20261212](https://learn.chatgpt.com/docs/models.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://learn.chatgpt.com/docs/models.md。
- 适用范围：ChatGPT 登录的 Codex 型号与默认上下文，账号、CLI 和套餐权限有条件。

### openai-api-retirements-20261212

- 入口：[openai-api-retirements-20261212](https://developers.openai.com/api/docs/deprecations.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://developers.openai.com/api/docs/deprecations.md。
- 适用范围：OpenAI API 六个基础 ID 与六个日期快照的 2026-12-11 停服表。

## 2026-12-26 增量核查

下列官方文档均于 2026-12-26 读取到正文。订阅预置的调整不改变 API 模型状态。[OpenAI 模型发布说明](https://help.openai.com/en/articles/9624314-model-release-notes) 的 12 月 23 日条目进一步说明，GPT-5.6 Luna 仍可用，Daybreak Blue 保留两款的既有权限，UAE 推理驻留工作区暂时保留 Terra。未测试付费账号。

### codex-20261226

[官方文档](https://learn.chatgpt.com/docs/models.md)。ChatGPT 登录的 Codex 自 12 月 23 日起为符合条件的对话自动切换 GPT-5.6 Sol、Terra，分别迁往 GPT-6.2 Sol 和 GPT-6.1 Terra。

### openai-api-20261226

[官方文档](https://developers.openai.com/api/docs/changelog.md)。OpenAI API 于 12 月 18 日发布 GPT-Live-1.2，12 月 21 日发布需单独审批的 GPT-6.2 Cyber。

### openai-cyber62

[官方文档](https://developers.openai.com/api/docs/models/gpt-6.2-cyber.md)。GPT-6.2 Cyber 的文本输入输出、上下文、独立输入限制、权限条件、Responses 接口与两档美元费率。

### openai-live12

[官方文档](https://developers.openai.com/api/docs/models/gpt-live-1.2.md)。GPT-Live-1.2 的视频、音频与文本输入，音频及文本输出，Live 会话端点及每分钟费用。

### openai-deprecations-20261226

[官方文档](https://developers.openai.com/api/docs/deprecations.md)。API 已停服表与未来计划分列。tts-1、tts-1-hd 的 2027-01-06 及 GPT-4.1、GPT-4o 系列的 2027-01-14 仍是未来日期，本轮保留。

## 批次 150 增量核查

2026-12-26 按原厂单模型页复核下列字段，均成功取得正文。对照 [OpenAI 停服表](#openai-deprecations-20261226) 移出 2026-10-23 已停服的三条原厂预置。十条原厂预置记录未来停服日期，保留现有可用性。语音按字符或分钟计费，文本按百万 token 计费。订阅、聚合及账号可用性另行核对。

### openai-gpt-4-1-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-4.1.md)。`gpt-4.1` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-4-1-mini-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-4.1-mini.md)。`gpt-4.1-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-4o-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-4o.md)。`gpt-4o` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-4o-mini-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-4o-mini.md)。`gpt-4o-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-1-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.1.md)。`gpt-5.1` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。

### openai-gpt-5-2-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.2.md)。`gpt-5.2` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。

### openai-gpt-5-2-pro-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.2-pro.md)。`gpt-5.2-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。

### openai-gpt-5-4-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.4.md)。`gpt-5.4` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-4-pro-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.4-pro.md)。`gpt-5.4-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-4-mini-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.4-mini.md)。`gpt-5.4-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-4-nano-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.4-nano.md)。`gpt-5.4-nano` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-5-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.5.md)。`gpt-5.5` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-5-5-pro-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-5.5-pro.md)。`gpt-5.5-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-6-sol-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-6-sol.md)。`gpt-6-sol` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-6-luna-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-6-luna.md)。`gpt-6-luna` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-6-astra-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-6-astra.md)。`gpt-6-astra` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-6-1-sol-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-6.1-sol.md)。`gpt-6.1-sol` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-gpt-6-1-terra-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-6.1-terra.md)。`gpt-6.1-terra` 原厂型号、窗口、输出限制及每百万 token 的标准费率。

### openai-text-embedding-3-small-v150

[官方文档](https://developers.openai.com/api/docs/models/text-embedding-3-small.md)。`text-embedding-3-small` 的原厂 Embeddings 接口、模型 ID 和每百万输入 token 费率。

### openai-text-embedding-3-large-v150

[官方文档](https://developers.openai.com/api/docs/models/text-embedding-3-large.md)。`text-embedding-3-large` 的原厂 Embeddings 接口、模型 ID 和每百万输入 token 费率。

### openai-gpt-image-2-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-image-2.md)。GPT Image 2 原厂模型 ID、图像输入输出能力和弃用状态。

### openai-tts-1-v150

[官方文档](https://developers.openai.com/api/docs/models/tts-1.md)。`tts-1` 的 Speech 接口、弃用状态和每百万输入字符 15 美元的费率。

### openai-tts-1-hd-v150

[官方文档](https://developers.openai.com/api/docs/models/tts-1-hd.md)。`tts-1-hd` 的 Speech 接口、弃用状态和每百万输入字符 30 美元的费率。

### openai-whisper-1-v150

[官方文档](https://developers.openai.com/api/docs/models/whisper-1.md)。Whisper 录音转写的公开模型 ID、弃用状态和每分钟 0.006 美元的价格。

### openai-gpt-4-1-nano-v150

[官方文档](https://developers.openai.com/api/docs/models/gpt-4.1-nano.md)。`gpt-4.1-nano` 与日期快照的停服状态、原窗口和最大输出。

### openai-o3-mini-v150

[官方文档](https://developers.openai.com/api/docs/models/o3-mini.md)。`o3-mini` 与日期快照的停服状态、原窗口和最大输出。

### openai-o4-mini-v150

[官方文档](https://developers.openai.com/api/docs/models/o4-mini.md)。`o4-mini` 与日期快照的停服状态、原窗口和最大输出。

### openai-speech-migration-v150

[官方文档](https://developers.openai.com/api/docs/guides/text-to-speech.md)。2027-01-06 停服及迁移到 Realtime API 的流程，实时语音型号无法在 Speech 端点直接调用。

## 批次 150 默认用途复核

实时会话与文件转写的接口和计量方式不同。仅核对厂商资料，未将 Realtime 接入注册为普通 TTS。

### whisper-weights-20261226

[官方正文](https://huggingface.co/openai/whisper-large-v3) · 2026-12-26。OpenAI 公开的 Whisper Large V3 权重与多语言语音识别。部署接口独立配置。

### realtime-21-20261226

[官方正文](https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md) · 2026-12-26。Realtime 2.1 的输入输出模态、上下文、输出上限以及文本、图像和音频价格。

### realtime-21-mini-20261226

[官方正文](https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md) · 2026-12-26。Realtime 2.1 mini 的独立限额和分模态计价。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### o-dall-e-3-v151

[官方入口](https://developers.openai.com/api/docs/models/dall-e-3.md) · `fetched`。dall-e-3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-deprecations-v151

[官方入口](https://developers.openai.com/api/docs/deprecations.md) · `fetched`。OpenAI API 过去与未来的停服时间，区分原厂 API 及 Codex 订阅。

### o-gpt-4o-realtime-preview-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-4o-realtime-preview.md) · `fetched`。gpt-4o-realtime-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-4o-realtime-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-4o-realtime.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-4o-realtime 的独立参数，不能作为字段级证明。

### o-gpt-5-mini-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5-mini.md) · `fetched`。gpt-5-mini 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-5-nano-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5-nano.md) · `fetched`。gpt-5-nano 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-5-pro-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5-pro.md) · `fetched`。gpt-5-pro 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-code-v151

[官方入口](https://learn.chatgpt.com/docs/models.md) · `fetched`。Codex 与 ChatGPT 登录方式的型号可用性、Spark 退役和 6.1 Sol 默认窗口。

### o-spark-v151

[官方入口](https://openai.com/index/introducing-gpt-5-3-codex-spark/) · `fetched`。Spark 研究预览发布时的 128k 文本窗口，当前可用性参看订阅公告。

### o-gpt-5-3-codex-spark-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.3-codex-spark.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-5.3-codex-spark 的独立参数，不能作为字段级证明。

### o-56pro-v151

[官方入口](https://developers.openai.com/api/docs/guides/reasoning.md) · `fetched`。Responses API 上的 reasoning.mode 和 reasoning.effort 的区别。

### o-56-v151

[官方入口](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md) · `fetched`。GPT-5.6 系列官方型号与 Pro 请求模式。不能据此提供独立 Pro slug。

### o-gpt-5-6-luna-pro-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-luna-pro.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-5.6-luna-pro 的独立参数，不能作为字段级证明。

### o-git-v151

[官方入口](https://github.com/openai/codex/blob/219674a394f68f29af6b2a10225c5bd176c9b74c/codex-rs/models-manager/models.json) · `fetched`。OpenAI Codex 官方仓库提交 219674a 的 models.json，核对默认窗口、推理档位和默认值。摘要取同一固定版本 Raw 文件，不含 GitHub 网页包装。客户端内置目录不保证账号实时可用。

### o-gpt-5-6-luna-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-luna.md) · `fetched`。gpt-5.6-luna 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-5-6-sol-pro-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-sol-pro.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-5.6-sol-pro 的独立参数，不能作为字段级证明。

### o-gpt-5-6-sol-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-sol.md) · `fetched`。gpt-5.6-sol 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-5-6-terra-pro-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-terra-pro.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-5.6-terra-pro 的独立参数，不能作为字段级证明。

### o-gpt-5-6-terra-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.6-terra.md) · `fetched`。gpt-5.6-terra 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-5-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-5.md) · `fetched`。gpt-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-image-2-5-flare-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-image-2.5-flare.md) · `fetched`。gpt-image-2.5-flare 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-pricing-v151

[官方入口](https://developers.openai.com/api/docs/pricing.md) · `fetched`。原厂 Standard 文字和图片的输入、输出和缓存价格，语音时长费用单列。

### o-image-v151

[官方入口](https://developers.openai.com/api/docs/guides/image-generation.md) · `fetched`。Image API 和 Responses API 图像工具、缓存单价适用范围及编辑能力。

### o-gpt-image-2-5-sunburst-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst.md) · `fetched`。gpt-image-2.5-sunburst 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-image-2-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-image-2.md) · `fetched`。gpt-image-2 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-oss-120b-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-oss-120b.md) · `fetched`。gpt-oss-120b 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-realtime-translate-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-realtime-translate.md) · `fetched`。gpt-realtime-translate 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-gpt-reserve-v151

[官方入口](https://developers.openai.com/api/docs/models/gpt-reserve.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-reserve 的独立参数，不能作为字段级证明。

### o-reserve-v151

[官方入口](https://learn.chatgpt.com/docs/models/gpt-reserve.md) · `unreadable`。候选型号地址 HTTP 404，未取得 gpt-reserve 的独立参数，不能作为字段级证明。

### o-alias-v151

[官方入口](https://developers.openai.com/api/docs/models.md) · `fetched`。原厂公开型号目录。未列出的标识不能由相近型号补证。

### o-o3-pro-v151

[官方入口](https://developers.openai.com/api/docs/models/o3-pro.md) · `fetched`。o3-pro 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-o3-v151

[官方入口](https://developers.openai.com/api/docs/models/o3.md) · `fetched`。o3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-embeddings-v151

[官方入口](https://developers.openai.com/api/docs/guides/embeddings.md) · `fetched`。Text Embedding 3 的 small 和 large 两款单条输入上限。

### o-embedding-limit-v151

[官方入口](https://developers.openai.com/api/reference/resources/embeddings/methods/create.md) · `fetched`。嵌入请求的单条 token 限制与整次请求合计限制分开。

### o-tts-1-hd-v151

[官方入口](https://developers.openai.com/api/docs/models/tts-1-hd.md) · `fetched`。tts-1-hd 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-tts-1-v151

[官方入口](https://developers.openai.com/api/docs/models/tts-1.md) · `fetched`。tts-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### o-whisper-1-v151

[官方入口](https://developers.openai.com/api/docs/models/whisper-1.md) · `fetched`。whisper-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

## 批次 152 复核

2026-12-26 逐条复核。三款 5.6 Pro 的窗口和输出来自对应 OpenRouter 端点。原厂 API 和 Codex 不继承托管条目的参数。 GitHub 链接固定到本次读取的提交，摘要对文件原文计算。未进行付费调用。

### o-rt-deprecation-v152

[官方入口](https://developers.openai.com/api/docs/deprecations.md) · `fetched`。退役表将无后缀 gpt-4o-realtime 与 preview 的停服日期分开。

### o-rt-page-v152

[官方入口](https://developers.openai.com/api/docs/models/gpt-4o-realtime) · `unreadable`。无后缀的型号页直接访问返回 404，不支持复用 Preview 的规格。

### o-rt-types-v152

[官方源码](https://github.com/openai/openai-python/blob/feea9da036222246eecef6fcdd8778c57734be6b/src/openai/types/realtime/realtime_session_create_request_param.py) · `fetched`。Realtime 会话创建的 SDK 类型列出 Preview 及快照，没有提供无后缀标识的独立限额。

### o-rt-api-v152

[官方入口](https://api.openai.com/v1/models/gpt-4o-realtime) · `unreadable`。无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。

### o-56-mode-v152

[官方入口](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md) · `fetched`。OpenAI API 请求保持 GPT-5.6 的基础 ID，在 Responses API 里用 reasoning.mode 选择 Pro。

### o-56-regions-v152

[官方入口](https://developers.openai.com/api/docs/guides/data-residency.md) · `fetched`。原厂数据驻留指南的 /v1/responses 表按基础模型和处理地域区分可用快照。托管端点另查。

### or-56-sol-pro-v152

[官方入口](https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints) · `fetched`。openai/gpt-5.6-sol-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。

### or-56-terra-pro-v152

[官方入口](https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints) · `fetched`。openai/gpt-5.6-terra-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。

### or-56-luna-pro-v152

[官方入口](https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints) · `fetched`。openai/gpt-5.6-luna-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。

### reserve-id-v152

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/model_catalog.rs) · `fetched`。官方 Codex 将 gpt-reserve 显示为 Luna Reserve，常规模型常量为 gpt-6-luna，Reserve 不参加持久目标迁移。

### reserve-limit-v152

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-protocol/src/protocol/v2/account.rs) · `fetched`。账号额度请求的 supports_luna_reserve 面向符合条件的 ChatGPT CLI 用户，普通用量受限后才可能触发。

### reserve-picker-v152

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/luna_reserve_model.rs) · `fetched`。会话选择器借用 normal_model_slug 指定的常规模型元数据，找不到时尝试 Luna，保留 Reserve 路由。

### reserve-session-v152

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/model_popups.rs) · `fetched`。选择推理档仅作用于活动任务，不持久化为用户默认模型。

### reserve-cloud-v152

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-client/src/cloud_backend/model_defaults.rs) · `fetched`。桌面云端任务读取默认模型时排除 gpt-reserve。

## 2026-12-26 批次 154 复核

重读[退役表](#o-rt-deprecation-v152)、[价目](#o-pricing-v151)和[Codex 公开型号表](#o-code-v151)。旧 Realtime 标识与 Preview 分列。Reserve 是特定额度条件下的临时路由。两者均未获得单独的窗口或输出上限。

### o-realtime-contract-v154

[官方入口](https://developers.openai.com/api/docs/guides/realtime.md) · `fetched`。Realtime API 的连接方式及当前模型。不能据此为旧无后缀标识确定参数。

### reserve-turn-v154

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/tests/luna_reserve_recovery_tests.rs) · `fetched`。Codex 回归测试在模拟额度状态下检查排队的用户轮次和线程设置。用例中的模型数据来自测试构造，不能据此核实线上窗口、推理档位或账号权限。

## 2026-12-26 批次 155 Codex 临时会话

对照同一提交的官方客户端分派、账号声明、[排队轮次测试](#reserve-turn-v154)和[型号常量](#reserve-id-v152)。测试明确以文本发起 UserTurn 并断言路由为 gpt-reserve。仅核实授权会话内的文本对话用途，原厂常规型号页仍未取得独立规格。

### reserve-banner-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L127-L155) · `fetched`。Codex 的账号提示确认普通额度用尽且具备 Reserve 使用资格，才可选择 gpt-reserve 作为替补。该型号不在常规手选列表，恢复需要同一账号及后端许可。

### reserve-switch-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/backend_banner_fallback.rs#L59-L101) · `fetched`。临时切换先向当前线程提交设置，仅在服务确认更新后改变本地会话。客户端本地登记 ID 不会授予账号权限。

### reserve-input-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L239-L296) · `fetched`。临时路由更新当前会话，待提交的 UserTurn 仅换模型及相关选项，保留原用户输入。结合官方文本回归用例核对对话分类。

### reserve-submit-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app_server_session/user_message_submission.rs#L338-L357) · `fetched`。线程提交路径将用户输入与当前模型同时交给 turn_start。这是客户端请求构造逻辑，未实测线上账号或响应能力。

### reserve-scope-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/session_model_selection.rs#L94-L103) · `fetched`。Reserve 的选择仅限当前会话，不能把恢复操作解释为常规型号选择或永久默认设置。

### reserve-account-v155

[官方源码](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server/tests/suite/v2/luna_reserve.rs#L29-L48) · `fetched`。模拟不同登录方式的账号额度读取，认证方式和客户端声明共同决定是否请求 Reserve 支持。该测试不证明任一真实账号可用。

## 2026-12-26 批次 157 来源复核

### o-price-v157

OpenAI API 美元价目，区分原厂 Standard、长上下文及 Responses 内置搜索。 [官方资料](https://developers.openai.com/api/docs/pricing.md)

### o-embed-limit-v157

Embeddings 每条输入 8192 token，累计每次请求 300000。旧接入 contextWindow 在本库用作单条预算。 [官方资料](https://developers.openai.com/api/reference/resources/embeddings/methods/create.md)

## 2026-12-26 批次 158 复核

### openai-o-reason-v158

原厂 API 推理指南，区分 Chat Completions 与 Responses。 [官方资料](https://developers.openai.com/api/docs/guides/reasoning.md)

### openai-o-life-v158

OpenAI API 历史快照和生命周期。 [官方资料](https://developers.openai.com/api/docs/deprecations.md)

### openai-o-resp-v158

Responses 采样通用 schema，模型特定行为单独适用。 [官方资料](https://developers.openai.com/api/reference/resources/responses/methods/create.md)

### openai-o-codex-v158

Codex 官方模型与账号可用范围。独立输出限额按实际路由。 [官方资料](https://learn.chatgpt.com/docs/models)

### openai-o-gpt-6-astra-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6-astra.md)

### openai-o-gpt-6-luna-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6-luna.md)

### openai-o-gpt-6-sol-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6-sol.md)

### openai-o-gpt-6.2-astra-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6.2-astra.md)

### openai-o-gpt-6.2-sol-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6.2-sol.md)

### openai-o-gpt-6.3-astra-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6.3-astra.md)

### openai-o-gpt-5.1-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-5.1.md)

### openai-o-gpt-5.2-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-5.2.md)

### openai-o-gpt-5.2-pro-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-5.2-pro.md)

### openai-o-gpt-5.4-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-5.4.md)

### openai-o-gpt-5.5-v158

精确原厂 API 型号、能力和公开费率。 [官方资料](https://developers.openai.com/api/docs/models/gpt-5.5.md)

### openai-o-deploy-v158

直接 Responses 的 GPT-6.2 Astra 和 Sol 支持 low、medium、high、xhigh、max。 [官方资料](https://developers.openai.com/api/docs/guides/deployment-checklist.md)

## 2026-12-26 批次 159 复核

### codex-models-v159

固定提交中的 Codex 模型目录，分别核对基础上下文、可配置上限、显示状态、退场日期和客户端支持档位。 [官方资料](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/models-manager/models.json)

### codex-request-v159

Codex ResponsesApiRequest 原厂请求结构，公开序列化字段没有 max_output_tokens。 [官方资料](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/codex-api/src/common.rs#L419-L449)

### codex-model-info-v159

Codex ModelInfo 把默认上下文、最大上下文、自动压缩阈值和截断策略分列。 [官方资料](https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/protocol/src/openai_models.rs#L441-L517)

### o-codex-v159

Codex 官方选型和退役安排，区分订阅路由与按量 API。 [官方资料](https://learn.chatgpt.com/docs/models)

### o-astra-v159

GPT-6 Astra 官方模型卡列出五档请求 effort 与原厂输出上限。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6-astra.md)

### o-astra63-v159

GPT-6.3 Astra 原厂 Responses 固定推理档位及 persistent 的请求区别。 [官方资料](https://developers.openai.com/api/docs/models/gpt-6.3-astra.md)

### o-deploy-v159

OpenAI 部署清单列出 GPT-6.3 Astra Responses 档位并给出推理启用时省略采样参数的合同。 [官方资料](https://developers.openai.com/api/docs/guides/deployment-checklist.md)

### o-whisper-v159

OpenAI 发布的 whisper-large-v3 权重仓库，仓库名称适用于权重识别。 [官方资料](https://huggingface.co/openai/whisper-large-v3)

### or56luna-v159

OpenRouter 精确 GPT-5.6 Luna Pro slug、路由及上限。 [官方资料](https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints)

### or56sol-v159

OpenRouter 精确 GPT-5.6 Sol Pro slug、路由及上限。 [官方资料](https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints)

### or56terra-v159

OpenRouter 精确 GPT-5.6 Terra Pro slug、路由及上限。 [官方资料](https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints)

## 2026-12-26 批次 160

### openai-eos-v160

[官方原文](https://developers.openai.com/api/docs/deprecations.md) · `fetched`。通知日与停服日分列，精确核对 GPT Image 2、Whisper-1、GPT-5.1、GPT-5.4 Nano 及列明日期版本。

### openai-api-fees-20261228

[官方原文](https://developers.openai.com/api/docs/pricing.md) · 2026-12-28 · `fetched`。OpenAI 直连美元价。短上下文含缓存输入不超过 272000 Token，长上下文整次请求按高档价。按型号区分标准与 Fast、30 分钟和 12 小时写入。

### openai-luna-chat-20261228

[官方原文](https://developers.openai.com/api/docs/models/gpt-6-luna) · 2026-12-28 · `fetched`。Luna 的 Chat Completions 仅在 reasoning_effort 为 none 时支持函数调用。此约束沿用原备注。

### openai-54-context-20261228

[官方原文](https://developers.openai.com/api/docs/models/gpt-5.4) · 2026-12-28 · `fetched`。GPT-5.4 输入超过 272K 时的标准价长上下文规则。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "openai-codex-retirements-20261130",
      "url": "https://learn.chatgpt.com/docs/models",
      "kind": "official-doc",
      "scope": "使用 ChatGPT 登录的 Codex 官方模型目录及退役说明",
      "retrieval": "fetched",
      "checkedAt": "2026-11-30",
      "contentSha256": "2ca411d02af5e803e25d60eedcac752c7a6153c2c6dffafdbd854aff61f4277c",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models"
    },
    {
      "id": "openai-models",
      "url": "https://developers.openai.com/api/docs/models",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API 模型目录；价格为 USD，订阅可用性另核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f67d25aba18df1639fa04c9f56d4c06a22bc374a1b2251b5a7d6506ee4197edc",
      "resolvedUrl": "https://developers.openai.com/api/docs/models"
    },
    {
      "id": "openai-sol61",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-sol.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；标准 USD token 计价；内在规格可跨接入面参考",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "972f4265295eea723d5332016dc22cde03f46173fafcbcba5c23b24c8cee90c6",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.1-sol.md"
    },
    {
      "id": "whisper",
      "url": "https://github.com/openai/whisper",
      "kind": "official-repository",
      "scope": "OpenAI 官方开源仓库；本地模型安装与实际服务另核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "00141f69ddad540f79bf3c2e89420f204a3350a940848574d6c26879a261a925",
      "resolvedUrl": "https://github.com/openai/whisper"
    },
    {
      "id": "gpt-5-5-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.5.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "fdb0fc8fe9ea7f276716c2a5b49b902e7e676ff262bb8adfdf2d5b8911bad3ba",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.5.md"
    },
    {
      "id": "gpt-5-5-pro-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.5-pro.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "a61a55e1d58cfbbf56fa075936c77fbfd59e41df4463f41056f9c6a7461f1b57",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.5-pro.md"
    },
    {
      "id": "gpt-5-4-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "c30e86b38bc6ceacb3d6db269aa6ba4a09c3c5e1322bfaf90f924fddce4013a5",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4.md"
    },
    {
      "id": "gpt-5-4-pro-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-pro.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "7d4e6f56440cf9cebd56c7384118be317d30d3d2f0c33e1254c4b906fb972e22",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-pro.md"
    },
    {
      "id": "gpt-5-4-mini-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-mini.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "97dbda29af4009ed275112e92037a5b46f313caf0d1232ff9b54b899b4fb65a7",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-mini.md"
    },
    {
      "id": "gpt-5-4-nano-api",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API；USD 每百万 token，不能证明 Codex 订阅窗口或可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "3dd20e2c95f09f3efb19c6255387a4e07d4d7c213367cca0a015e162a8f5b4e0",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md"
    },
    {
      "id": "realtime21-spec",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md",
      "kind": "official-doc",
      "scope": "原厂精确模型、窗口与输出；接入协议独立验收",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "4ab3318598ef8f29b919a3da13125b84b54c463ad71e67dee644aa6adc78a408",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md"
    },
    {
      "id": "realtime21mini-spec",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md",
      "kind": "official-doc",
      "scope": "原厂精确模型、窗口与输出；接入协议独立验收",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "bec9dbe2d4ea92540cbc688f85a935916dbe6b0f3605405dc8ae2bc034e1094b",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md"
    },
    {
      "id": "realtimetranslate-spec",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-translate.md",
      "kind": "official-doc",
      "scope": "原厂精确模型、窗口与输出；接入协议独立验收",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "a95860e250772faa38ba78b08834abde51619679962f081c9c3b1b2f0636ab13",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-translate.md"
    },
    {
      "id": "openai-deprecations",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "原厂宣布deprecated与正式停止服务日期分开；不把未来停止日当当前退役",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "ac78c7daedd9543728f7a2c6ed453afce3bcbdcf590535fb4b65a7d2e7c43481",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md"
    },
    {
      "id": "openai-gpt-5-nano-tools",
      "url": "https://developers.openai.com/api/docs/models/gpt-5-nano.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "81508b2800ec4c9da22cf057ad4d6c2ba9237d98ec6a3915b5bc1df0ce45d131",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5-nano.md"
    },
    {
      "id": "openai-gpt-4-1-nano-tools",
      "url": "https://developers.openai.com/api/docs/models/gpt-4.1-nano.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "b7bd756c48509d7eaa8187100fc682537c78eec6c3ff099ad6d3e28ace1a86eb",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4.1-nano.md"
    },
    {
      "id": "openai-gpt-5-4-nano-tools",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连 API 型号页；2026-10-05 只核对 Supported features 是否含 function_calling 与端点支持情况",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "3dd20e2c95f09f3efb19c6255387a4e07d4d7c213367cca0a015e162a8f5b4e0",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md"
    },
    {
      "id": "openai-gpt-oss-120b-tools",
      "url": "https://developers.openai.com/api/docs/models/gpt-oss-120b.md",
      "kind": "official-doc",
      "scope": "OpenAI 开放权重型号页；直连只有 Responses 端点，其他托管平台另核；2026-10-05 只核对 function_calling",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "2b57ea5a172afd293be49e3acb3d270c060a31ade355f04a4b7c4f45d37fae72",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-oss-120b.md"
    },
    {
      "id": "openai-terra61",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra.md",
      "kind": "official-doc",
      "scope": "OpenAI API 原厂 GPT-6.1 Terra；精确窗口、输入与输出上限、模态、Responses 工具合同和 USD Standard 计价",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "cd34faa8904d85961ab5fe270f079b8be45a9c876af6c809b38b2c069f687a7a",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.1-terra.md"
    },
    {
      "id": "openai-terra61-codex",
      "url": "https://developers.openai.com/codex/models.md",
      "kind": "official-doc",
      "scope": "Work/Codex 官方型号目录；仅证明订阅产品列出 Terra，不证明订阅账号、独立窗口或每个推理档位",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "87a2915f285b10cafd7e5bc8875edd640d273fe63a4ec0cd13a62866e75828fb",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models.md"
    },
    {
      "id": "openai-gpt-transcribe",
      "url": "https://developers.openai.com/api/docs/models/gpt-transcribe.md",
      "kind": "official-doc",
      "scope": "OpenAI API 原厂 gpt-transcribe 型号页；精确 ID、模态、端点支持与按音频分钟计价",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "b17461ab4c993823ab8eb6f12e44a7bec3f54ce34ddceb84ad52fb0048de01bb",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-transcribe.md"
    },
    {
      "id": "openai-file-transcription",
      "url": "https://developers.openai.com/api/docs/guides/speech-to-text.md",
      "kind": "official-doc",
      "scope": "OpenAI 文件转写指南；推荐模型、输入格式、25 MB 上限、languages 取代 language、流式输出",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "bffa0b8c1fca2ac545a311cb32f7ae082898853a1347700f149462119017e4bb",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/speech-to-text.md"
    },
    {
      "id": "openai-audio-transcriptions-api",
      "url": "https://developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create.md",
      "kind": "official-doc",
      "scope": "OpenAI Audio Transcriptions 请求与响应字段；language、languages、text",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "a33a451c88abac5d50e63f24ba12011def2b4d834b6334d63b4350773c759f30",
      "resolvedUrl": "https://developers.openai.com/api/reference/resources/audio/subresources/transcriptions/methods/create.md"
    },
    {
      "id": "openai-transcription-deprecations",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "OpenAI 弃用公告的 2026-08-26 转写模型段；whisper-1 等 2027-02-26 停服及推荐替代",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "3fddf4c625d689e43e559c236bcdd675de8a3b3d035070ba205827d8ad0a2fc2",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md"
    },
    {
      "id": "openai-image26-flare",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md",
      "kind": "official-doc",
      "scope": "OpenAI Images API Flare 2.6；精确ID、文字/图像输入、图像输出、端点及USD token价格",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "f3fe213ed849fda17ef940665c5acd3ac5f105e08982a2547a6f7abf1c4a5f28",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.6-flare.md"
    },
    {
      "id": "openai-image26-sunburst",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md",
      "kind": "official-doc",
      "scope": "OpenAI Images API Sunburst 2.6；精确ID、文字/图像输入、图像输出、端点及USD token价格",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "d2cd79c636d6dba6ed0dbf1cc5bc9b6dada80a5c7cf25ebbfdc1af3606f8c27f",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst.md"
    },
    {
      "id": "openai-image26-guide",
      "url": "https://developers.openai.com/api/docs/guides/image-generation.md",
      "kind": "official-doc",
      "scope": "OpenAI Images API 2.6；complexity、图像生成/编辑等请求合同，当前客户端适配另核",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "5194462789c0348f288a68e50aa3ba6d69058bddcea5cf0be6379484acbb2e36",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/image-generation.md"
    },
    {
      "id": "openai-sol62-20261118",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol.md",
      "kind": "official-doc",
      "scope": "OpenAI API GPT-6.2 Sol；精确ID、模态、上下文1050000、独立输入922000/输出128000、端点与USD Standard价",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "3c1aa626387fc854be2560f16620f0c913f4a2aa97e8208d4239efd3279fe913",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.2-sol.md"
    },
    {
      "id": "openai-astra62-20261118",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra.md",
      "kind": "official-doc",
      "scope": "OpenAI API GPT-6.2 Astra；精确ID、模态、上下文1050000、独立输入922000/输出128000、端点与USD Standard价",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "89611cfc6a48262e6e73d2bca8e9aed9c6694b9ae2955a12d16f0d949081d639",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.2-astra.md"
    },
    {
      "id": "openai-models-20261118",
      "url": "https://developers.openai.com/api/docs/models.md",
      "kind": "official-doc",
      "scope": "OpenAI原厂公共API目录；确认两条6.2精确ID，不作为ChatGPT订阅预算证明",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "c9d3616bd43cdc89b7f0794cc26a1c8e02645190e0077a4f99173b904da5b399",
      "resolvedUrl": "https://developers.openai.com/api/docs/models.md"
    },
    {
      "id": "openai-latest62-20261118",
      "url": "https://developers.openai.com/api/docs/guides/latest-model.md",
      "kind": "official-doc",
      "scope": "6.2原厂迁移指南；工具调用要求Responses、采样/logprobs限制、缓存迁移和ZDR的store:false边界",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "2b61930a36a6d9631e6c304c9f9eea5ebc2121e68e5b7fe389ca417bdf67e5b5",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/latest-model.md"
    },
    {
      "id": "openai-reasoning62-20261118",
      "url": "https://developers.openai.com/api/docs/guides/reasoning.md",
      "kind": "official-doc",
      "scope": "OpenAI API推理参数语法与6.2 none拒绝；通用effort列表不是逐模型全档账号验收；pro是reasoning.mode",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "41279ffe43e21d54f1a3a76117f20e95bb7737644a26623ab424d176689e0d54",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/reasoning.md"
    },
    {
      "id": "openai-pricing62-20261118",
      "url": "https://developers.openai.com/api/docs/pricing.md",
      "kind": "official-doc",
      "scope": "OpenAI API Standard/Batch/Fast/Ultrafast按服务层及长短上下文独立计价，USD每百万tokens",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "427698a0c4f1cf4abb2569cb0f9a4ca7fcacfa2f45d61a75f221f0b590ac5114",
      "resolvedUrl": "https://developers.openai.com/api/docs/pricing.md"
    },
    {
      "id": "openai-cache62-20261118",
      "url": "https://developers.openai.com/api/docs/guides/prompt-caching.md",
      "kind": "official-doc",
      "scope": "OpenAI API缓存合同；30m/12h、cache-write非叠加收费与prompt_cache_key账户分组；旧retention迁移另核",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "248c29075e1790bf644f6c40ffe1df6ad71f30dc036c0632e06e467e7556cf30",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/prompt-caching.md"
    },
    {
      "id": "openai-prefix62-20261118",
      "url": "https://developers.openai.com/api/docs/guides/keep-prefix-unchanged.md",
      "kind": "official-doc",
      "scope": "OpenAI API多轮前缀变更；6.2会丢弃不匹配的reasoning items，不冒称Fable式400拒绝",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "7f7ec10168698229e05d4206562410aff0773fd84a2b7a8769b24796fd399c12",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/keep-prefix-unchanged.md"
    },
    {
      "id": "openai-work-models-20261118",
      "url": "https://developers.openai.com/codex/models.md",
      "kind": "official-doc",
      "scope": "Work/Codex官网型号目录；6.2 Sol默认上下文500000、Astra272000；不证明API128000输出是订阅上限",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "56dc4b791e918727a0ad69386c2781e7f530ccf083766f8e14ac368abf7fec23",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models.md"
    },
    {
      "id": "work-whatsnew62-20261118",
      "url": "https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol.md",
      "kind": "official-doc",
      "scope": "OpenAI Work官方2026-11-17发布记录；6.2两款在Work/Codex/API推出、套餐与工作区门控",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "334568dfedf5ebea74a844fcc7af862cbb4af15995d2681555e8448b3dec8e32",
      "resolvedUrl": "https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol.md"
    },
    {
      "id": "work-prompt62-20261118",
      "url": "https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra.md",
      "kind": "official-doc",
      "scope": "Work/Codex 6.2官方提示指南；Ultra使用subagents编排，不等同单模型effort或原厂独立Pro模型ID",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "aa56ad6955220a6e7aeccd980a18ccb94fd144e3f7e8bcdb91f33be9dc6041bf",
      "resolvedUrl": "https://learn.chatgpt.com/guides/prompting-gpt-6-2-astra.md"
    },
    {
      "id": "work-speed62-20261118",
      "url": "https://learn.chatgpt.com/docs/agent-configuration/speed.md",
      "kind": "official-doc",
      "scope": "Work/Codex 6.2 Fast/Ultrafast可用性与额外额度，Ultra编排与Ultrafast服务速度是不同功能",
      "retrieval": "fetched",
      "checkedAt": "2026-11-18",
      "contentSha256": "ea46b8409f45d012b23bf385f7f515e4c99785ccb852ce4b000dd26eb3d623ce",
      "resolvedUrl": "https://learn.chatgpt.com/docs/agent-configuration/speed.md"
    },
    {
      "id": "openai-astra63-20261212",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md",
      "kind": "official-doc",
      "scope": "原厂 API 精确 ID、模态、独立限制、固定推理档位与 Standard 计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "7589e60720ede6414e2bd41992c65ad3dcaffd1eb187bd08d5818e5c9ae832eb",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md"
    },
    {
      "id": "openai-astra63-migration-20261212",
      "url": "https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md",
      "kind": "official-doc",
      "scope": "Responses 迁移、Persistent 与固定档位、Pro 和 Ultrafast 的可用范围。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "a48c75fc37493033c36fad902bbbaf249e618638607bf10e95785b25bd9df709",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/latest-model/gpt-6.3-astra.md"
    },
    {
      "id": "openai-codex63-20261212",
      "url": "https://learn.chatgpt.com/docs/models.md",
      "kind": "official-doc",
      "scope": "ChatGPT 登录的 Codex 型号与默认上下文，账号、CLI 和套餐权限有条件。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "06a26a7b5cceb379316b3acee52f7df074326d3f08fcd14a4846bf29803ddf19",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models.md"
    },
    {
      "id": "openai-api-retirements-20261212",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "OpenAI API 六个基础 ID 与六个日期快照的 2026-12-11 停服表。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "bd6a30aac0a8baed79aaeebe4d941fc73c938455a6a3008614e1de47fd322541",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md"
    },
    {
      "id": "codex-20261226",
      "url": "https://learn.chatgpt.com/docs/models.md",
      "kind": "official-doc",
      "scope": "ChatGPT 登录的 Codex 自 12 月 23 日起为符合条件的对话自动切换 GPT-5.6 Sol、Terra，分别迁往 GPT-6.2 Sol 和 GPT-6.1 Terra。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "56d3b7ae1dac1e8545cc143a48ccb1422c38939953afd160f6adec44e0e81aab",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models.md"
    },
    {
      "id": "openai-api-20261226",
      "url": "https://developers.openai.com/api/docs/changelog.md",
      "kind": "official-doc",
      "scope": "OpenAI API 于 12 月 18 日发布 GPT-Live-1.2，12 月 21 日发布需单独审批的 GPT-6.2 Cyber。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5762a5c37a4f7bded701db606318d7e7c09b123712aeb728a3c5a265e3747af3",
      "resolvedUrl": "https://developers.openai.com/api/docs/changelog.md"
    },
    {
      "id": "openai-cyber62",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-cyber.md",
      "kind": "official-doc",
      "scope": "GPT-6.2 Cyber 的文本输入输出、上下文、独立输入限制、权限条件、Responses 接口与两档美元费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5685b4b1a1671160d56354cfbae9afd0fb05e4baa12dd7b19fcf499685c7ab1c",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.2-cyber.md"
    },
    {
      "id": "openai-live12",
      "url": "https://developers.openai.com/api/docs/models/gpt-live-1.2.md",
      "kind": "official-doc",
      "scope": "GPT-Live-1.2 的视频、音频与文本输入，音频及文本输出，Live 会话端点及每分钟费用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5e97c7865cbabc05abfdb27eac595db243a73bcb771b7c37b083e9478f826de0",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-live-1.2.md"
    },
    {
      "id": "openai-deprecations-20261226",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "API 已停服表与未来计划分列。tts-1、tts-1-hd 的 2027-01-06 及 GPT-4.1、GPT-4o 系列的 2027-01-14 仍是未来日期，本轮保留。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d9477b42ab042273cd0858d244334b8bbff9ad12f014c39b851a16bd45346573",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md"
    },
    {
      "id": "openai-gpt-4-1-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-4.1.md",
      "kind": "official-doc",
      "scope": "`gpt-4.1` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1f4c84d1375134d60524b689c58d67f326c660b0f3ab35fde8a36f42f0b6d87c",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4.1.md"
    },
    {
      "id": "openai-gpt-4-1-mini-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-4.1-mini.md",
      "kind": "official-doc",
      "scope": "`gpt-4.1-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e6d83a044f56069b12357eeded3e828cc1ce199ce49d085a36ef9aca6ac79299",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4.1-mini.md"
    },
    {
      "id": "openai-gpt-4o-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-4o.md",
      "kind": "official-doc",
      "scope": "`gpt-4o` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4f8cb637f5daf531213cb3b7533ed64326ca9b89eae1ae0a1556b20f97ca080f",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4o.md"
    },
    {
      "id": "openai-gpt-4o-mini-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-4o-mini.md",
      "kind": "official-doc",
      "scope": "`gpt-4o-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f47a879d27125461710181b4af33ff3755fc1113780ab4862efe0cb972222808",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4o-mini.md"
    },
    {
      "id": "openai-gpt-5-1-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.1.md",
      "kind": "official-doc",
      "scope": "`gpt-5.1` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ae3b6b9f838f3facb3cf55e8dccf8dfebd3b0cbca6086fc9ea3c8d427ec1588b",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.1.md"
    },
    {
      "id": "openai-gpt-5-2-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.2.md",
      "kind": "official-doc",
      "scope": "`gpt-5.2` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd3f043557df283f937ae230f76db1aaf2cf6bb7fd1c5235ea5e726997fd4270",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.2.md"
    },
    {
      "id": "openai-gpt-5-2-pro-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.2-pro.md",
      "kind": "official-doc",
      "scope": "`gpt-5.2-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。同时核对原厂支持的推理档位与端点。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "22650ac81c0621c2fe3f8b9aff49e905275001b48be6145e3d068a786bf19339",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.2-pro.md"
    },
    {
      "id": "openai-gpt-5-4-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4.md",
      "kind": "official-doc",
      "scope": "`gpt-5.4` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a80a314220696f48201cefd34839abf04d275f579bf78fe531b50f888e066b0d",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4.md"
    },
    {
      "id": "openai-gpt-5-4-pro-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-pro.md",
      "kind": "official-doc",
      "scope": "`gpt-5.4-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cac68dc26c4a0d6ae27c036b891a94ea14f665f2f36cab723751deb894cfb0ac",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-pro.md"
    },
    {
      "id": "openai-gpt-5-4-mini-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-mini.md",
      "kind": "official-doc",
      "scope": "`gpt-5.4-mini` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c63957463b8a9e5499d3e48bff4dd60f7bc91caf07b7ca75b4854806ce45439b",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-mini.md"
    },
    {
      "id": "openai-gpt-5-4-nano-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md",
      "kind": "official-doc",
      "scope": "`gpt-5.4-nano` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1478dfb0485afb54037906e3d96b3e83f2623f72e2e48e598ccfc63e7ab86697",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4-nano.md"
    },
    {
      "id": "openai-gpt-5-5-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.5.md",
      "kind": "official-doc",
      "scope": "`gpt-5.5` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7c71cbe86ce883129128daf640cad6063043fbecc10c29506393f9d0b6f0351f",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.5.md"
    },
    {
      "id": "openai-gpt-5-5-pro-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.5-pro.md",
      "kind": "official-doc",
      "scope": "`gpt-5.5-pro` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "96fd21404c38f99f5be5dd11bc817ccf2eb5df3105013e37c3eb7a38b5f89fea",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.5-pro.md"
    },
    {
      "id": "openai-gpt-6-sol-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-sol.md",
      "kind": "official-doc",
      "scope": "`gpt-6-sol` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ba1dfacd4d5a2725cceb6aa7ef5b353b5fdc6bc54194c793f274e39476a2d21d",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-sol.md"
    },
    {
      "id": "openai-gpt-6-luna-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna.md",
      "kind": "official-doc",
      "scope": "`gpt-6-luna` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d9ca7ed2544fb392016a6527e404ccf1148c593ef79d91511665164e6c48cde8",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-luna.md"
    },
    {
      "id": "openai-gpt-6-astra-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-astra.md",
      "kind": "official-doc",
      "scope": "`gpt-6-astra` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "00102d1e23258124cc870f5215d85335c54b5f62ce90f26d9c2d598489f9bac3",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-astra.md"
    },
    {
      "id": "openai-gpt-6-1-sol-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-sol.md",
      "kind": "official-doc",
      "scope": "`gpt-6.1-sol` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2e2fc3ea4d5f7d5cb89ebf93e5445275d43d97db5aceecf8cf0d0c5cd52342f3",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.1-sol.md"
    },
    {
      "id": "openai-gpt-6-1-terra-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra.md",
      "kind": "official-doc",
      "scope": "`gpt-6.1-terra` 原厂型号、窗口、输出限制及每百万 token 的标准费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3eb28c6585b046ab96d4349f2bd828ed0e2caf050417f450bcd8d0c0f1935ad0",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.1-terra.md"
    },
    {
      "id": "openai-text-embedding-3-small-v150",
      "url": "https://developers.openai.com/api/docs/models/text-embedding-3-small.md",
      "kind": "official-doc",
      "scope": "`text-embedding-3-small` 的原厂 Embeddings 接口、模型 ID 和每百万输入 token 费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3e3021a2eb258ef3c5ec22ec870cb0448699ebd725637030400afe6efe343fa3",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/text-embedding-3-small.md"
    },
    {
      "id": "openai-text-embedding-3-large-v150",
      "url": "https://developers.openai.com/api/docs/models/text-embedding-3-large.md",
      "kind": "official-doc",
      "scope": "`text-embedding-3-large` 的原厂 Embeddings 接口、模型 ID 和每百万输入 token 费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "09518321037d8f0dbf49eb8759350fb43ec28f431a807aa47e8da9ef432e8292",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/text-embedding-3-large.md"
    },
    {
      "id": "openai-gpt-image-2-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.md",
      "kind": "official-doc",
      "scope": "GPT Image 2 原厂模型 ID、图像输入输出能力和弃用状态。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "743d5da01fce32c5890c693ac54828e6a36115f71c73cbe0d0fd12034efe2da4",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.md"
    },
    {
      "id": "openai-tts-1-v150",
      "url": "https://developers.openai.com/api/docs/models/tts-1.md",
      "kind": "official-doc",
      "scope": "`tts-1` 的 Speech 接口、弃用状态和每百万输入字符 15 美元的费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3a404adf080f56e893312298125dea8edfe9446c8f98e6795cda6ebe5a360e2f",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/tts-1.md"
    },
    {
      "id": "openai-tts-1-hd-v150",
      "url": "https://developers.openai.com/api/docs/models/tts-1-hd.md",
      "kind": "official-doc",
      "scope": "`tts-1-hd` 的 Speech 接口、弃用状态和每百万输入字符 30 美元的费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3c886318281b4a9a4811ee880c33f799b6ec9945646a28b708f2a455cecdf069",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/tts-1-hd.md"
    },
    {
      "id": "openai-whisper-1-v150",
      "url": "https://developers.openai.com/api/docs/models/whisper-1.md",
      "kind": "official-doc",
      "scope": "Whisper 录音转写的公开模型 ID、弃用状态和每分钟 0.006 美元的价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4c9550c82ce7b7ac67ed804567ad6b5cf2ce74829bafdd08e717a4d1830a063c",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/whisper-1.md"
    },
    {
      "id": "openai-gpt-4-1-nano-v150",
      "url": "https://developers.openai.com/api/docs/models/gpt-4.1-nano.md",
      "kind": "official-doc",
      "scope": "`gpt-4.1-nano` 与日期快照的停服状态、原窗口和最大输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e002dd668063663d0de96c98d70ea3cc8695e38bc2047d4aa8e5fd17eb7a8ddb",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4.1-nano.md"
    },
    {
      "id": "openai-o3-mini-v150",
      "url": "https://developers.openai.com/api/docs/models/o3-mini.md",
      "kind": "official-doc",
      "scope": "`o3-mini` 与日期快照的停服状态、原窗口和最大输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "424eb719b5015dafed031b83f3001aa927ff603f8ca7c9b83be80d0ed24c491b",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/o3-mini.md"
    },
    {
      "id": "openai-o4-mini-v150",
      "url": "https://developers.openai.com/api/docs/models/o4-mini.md",
      "kind": "official-doc",
      "scope": "`o4-mini` 与日期快照的停服状态、原窗口和最大输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3cfa6e56dfc53e163157a39bec403f2ae243b71f900168551e489e3c5167079e",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/o4-mini.md"
    },
    {
      "id": "openai-speech-migration-v150",
      "url": "https://developers.openai.com/api/docs/guides/text-to-speech.md",
      "kind": "official-doc",
      "scope": "2027-01-06 停服及迁移到 Realtime API 的流程，实时语音型号无法在 Speech 端点直接调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3d11e5a76d96906d1d3aedf78aad72f87e8b3ca5d079ccfa32c6403097b3e775",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/text-to-speech.md"
    },
    {
      "id": "whisper-weights-20261226",
      "url": "https://huggingface.co/openai/whisper-large-v3",
      "resolvedUrl": "https://huggingface.co/openai/whisper-large-v3",
      "kind": "official-repository",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "1ae2f54ebe60fafb4764435e1fc6448da90bf6ae8a99c27ce255d163cca97c67",
      "scope": "OpenAI 公开的 Whisper Large V3 权重与多语言语音识别。部署接口独立配置。"
    },
    {
      "id": "realtime-21-20261226",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5e5ebd80ddabddebf048fe2aa901f68081b3233399ba5e2991a5d2e275c4e2dc",
      "scope": "Realtime 2.1 的输入输出模态、上下文、输出上限以及文本、图像和音频价格。"
    },
    {
      "id": "realtime-21-mini-20261226",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-2.1-mini.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "92b9a00bd0ce2397d15b8be5a9caabf701b0889b24df3c119afdf522a0868998",
      "scope": "Realtime 2.1 mini 的独立限额和分模态计价。"
    },
    {
      "id": "o-dall-e-3-v151",
      "url": "https://developers.openai.com/api/docs/models/dall-e-3.md",
      "kind": "official-doc",
      "scope": "dall-e-3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/dall-e-3.md",
      "contentSha256": "090e8e51303307aa99bbebe4d86c61a51e430486e69eb87e1776c0047f7c2c91"
    },
    {
      "id": "o-deprecations-v151",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "OpenAI API 过去与未来的停服时间，区分原厂 API 及 Codex 订阅。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md",
      "contentSha256": "d9477b42ab042273cd0858d244334b8bbff9ad12f014c39b851a16bd45346573"
    },
    {
      "id": "o-gpt-4o-realtime-preview-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-4o-realtime-preview.md",
      "kind": "official-doc",
      "scope": "gpt-4o-realtime-preview 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4o-realtime-preview.md",
      "contentSha256": "b9d3dc2499f4a5494cb8ed54bdb6d57d208859a88cdbf6e73d85f5ce81948576"
    },
    {
      "id": "o-gpt-4o-realtime-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-4o-realtime.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-4o-realtime 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4o-realtime.md"
    },
    {
      "id": "o-gpt-5-mini-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5-mini.md",
      "kind": "official-doc",
      "scope": "gpt-5-mini 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5-mini.md",
      "contentSha256": "fa7e2b9f87e0433d5ecefbeb5a0067edf6e2d0ef306130eb6ed3714c633f9b2b"
    },
    {
      "id": "o-gpt-5-nano-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5-nano.md",
      "kind": "official-doc",
      "scope": "gpt-5-nano 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5-nano.md",
      "contentSha256": "d2190ed14f1a84239752bf8bb27c5c31d703c7ca55bf4173e9573a69a6a34622"
    },
    {
      "id": "o-gpt-5-pro-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5-pro.md",
      "kind": "official-doc",
      "scope": "gpt-5-pro 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5-pro.md",
      "contentSha256": "3b915f6d24a1ce7af5f6b5706456af5fa2dea7e37b6ca36d84f8504463d5c16b"
    },
    {
      "id": "o-code-v151",
      "url": "https://learn.chatgpt.com/docs/models.md",
      "kind": "official-doc",
      "scope": "Codex 与 ChatGPT 登录方式的型号可用性、Spark 退役和 6.1 Sol 默认窗口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models.md",
      "contentSha256": "56d3b7ae1dac1e8545cc143a48ccb1422c38939953afd160f6adec44e0e81aab"
    },
    {
      "id": "o-spark-v151",
      "url": "https://openai.com/index/introducing-gpt-5-3-codex-spark/",
      "kind": "official-doc",
      "scope": "Spark 研究预览发布时的 128k 文本窗口，当前可用性参看订阅公告。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openai.com/index/introducing-gpt-5-3-codex-spark/",
      "contentSha256": "bce2a1600e2871b32d5d24cdb00076c8d548c5a01306ffc054447d58c8626c34"
    },
    {
      "id": "o-gpt-5-3-codex-spark-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.3-codex-spark.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-5.3-codex-spark 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.3-codex-spark.md"
    },
    {
      "id": "o-56pro-v151",
      "url": "https://developers.openai.com/api/docs/guides/reasoning.md",
      "kind": "official-doc",
      "scope": "Responses API 上的 reasoning.mode 和 reasoning.effort 的区别。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/reasoning.md",
      "contentSha256": "412897733d870e71d16523831e142f69cb09b7ed2d9fb6818b569154f4891577"
    },
    {
      "id": "o-56-v151",
      "url": "https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md",
      "kind": "official-doc",
      "scope": "GPT-5.6 系列官方型号与 Pro 请求模式。不能据此提供独立 Pro slug。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md",
      "contentSha256": "bcbc002991e3ff6491ba5c4d38d8f5c497fa785c0b11ea27d92c9d34676ab460"
    },
    {
      "id": "o-gpt-5-6-luna-pro-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-luna-pro.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-5.6-luna-pro 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-luna-pro.md"
    },
    {
      "id": "o-git-v151",
      "url": "https://github.com/openai/codex/blob/219674a394f68f29af6b2a10225c5bd176c9b74c/codex-rs/models-manager/models.json",
      "kind": "official-repository",
      "scope": "OpenAI Codex 官方仓库提交 219674a 的 models.json，核对默认窗口、推理档位和默认值。摘要取同一固定版本 Raw 文件，不含 GitHub 网页包装。客户端内置目录不保证账号实时可用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/openai/codex/blob/219674a394f68f29af6b2a10225c5bd176c9b74c/codex-rs/models-manager/models.json",
      "contentSha256": "46a084eb29fd60c0c70794695f30cf0a427f02622e5c5888001bd010de64d8cb"
    },
    {
      "id": "o-gpt-5-6-luna-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-luna.md",
      "kind": "official-doc",
      "scope": "gpt-5.6-luna 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-luna.md",
      "contentSha256": "30077bb8d8eb2a06d5b69254e4f65097bfc709f4fd641eb98dc8868eedbd7cbc"
    },
    {
      "id": "o-gpt-5-6-sol-pro-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-sol-pro.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-5.6-sol-pro 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-sol-pro.md"
    },
    {
      "id": "o-gpt-5-6-sol-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-sol.md",
      "kind": "official-doc",
      "scope": "gpt-5.6-sol 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-sol.md",
      "contentSha256": "1241938a13848cccd21ca60c4ce1a2845c660325a074cde7afa945fe01baab54"
    },
    {
      "id": "o-gpt-5-6-terra-pro-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-terra-pro.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-5.6-terra-pro 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-terra-pro.md"
    },
    {
      "id": "o-gpt-5-6-terra-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.6-terra.md",
      "kind": "official-doc",
      "scope": "gpt-5.6-terra 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.6-terra.md",
      "contentSha256": "abbba8549af4122de682f68475d2dbe1bd2195ff0f2c8432e90cfbca174dd038"
    },
    {
      "id": "o-gpt-5-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.md",
      "kind": "official-doc",
      "scope": "gpt-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.md",
      "contentSha256": "56558c135738ecb7335cef6cced3d1b599ee80008080bedc00467a9fca6c8e03"
    },
    {
      "id": "o-gpt-image-2-5-flare-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.5-flare.md",
      "kind": "official-doc",
      "scope": "gpt-image-2.5-flare 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.5-flare.md",
      "contentSha256": "16a8a6f4c844960815683a8ae9d49da31f38f5ddfd28086e805b68f9056bdb79"
    },
    {
      "id": "o-pricing-v151",
      "url": "https://developers.openai.com/api/docs/pricing.md",
      "kind": "official-doc",
      "scope": "原厂 Standard 文字和图片的输入、输出和缓存价格，语音时长费用单列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/pricing.md",
      "contentSha256": "6afeb283f6b6c552a91a5157be8b1c81dc9090d0f189e1f7ad8988fbf4917030"
    },
    {
      "id": "o-image-v151",
      "url": "https://developers.openai.com/api/docs/guides/image-generation.md",
      "kind": "official-doc",
      "scope": "Image API 和 Responses API 图像工具、缓存单价适用范围及编辑能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/image-generation.md",
      "contentSha256": "fc3aae9f5ef7e2c2c8518eb06733e26f15d5c98b9edcc9d24bb315e406fbe153"
    },
    {
      "id": "o-gpt-image-2-5-sunburst-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst.md",
      "kind": "official-doc",
      "scope": "gpt-image-2.5-sunburst 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.5-sunburst.md",
      "contentSha256": "54ac5a925a98db34ec70234b8665a4d1d1b2ae2dd78f5be93f99bd68f05a5bfa"
    },
    {
      "id": "o-gpt-image-2-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-image-2.md",
      "kind": "official-doc",
      "scope": "gpt-image-2 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-image-2.md",
      "contentSha256": "743d5da01fce32c5890c693ac54828e6a36115f71c73cbe0d0fd12034efe2da4"
    },
    {
      "id": "o-gpt-oss-120b-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-oss-120b.md",
      "kind": "official-doc",
      "scope": "gpt-oss-120b 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-oss-120b.md",
      "contentSha256": "2ea13da25f194ee2e2030850c83c914fa68bf930a614c920b7d8ad4231759a67"
    },
    {
      "id": "o-gpt-realtime-translate-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-realtime-translate.md",
      "kind": "official-doc",
      "scope": "gpt-realtime-translate 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-realtime-translate.md",
      "contentSha256": "49444a67d2cfd4d2622c9a3a51bb54becd1e9c8044ad98c6798f9ec46b81f15e"
    },
    {
      "id": "o-gpt-reserve-v151",
      "url": "https://developers.openai.com/api/docs/models/gpt-reserve.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-reserve 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-reserve.md"
    },
    {
      "id": "o-reserve-v151",
      "url": "https://learn.chatgpt.com/docs/models/gpt-reserve.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 gpt-reserve 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models/gpt-reserve.md"
    },
    {
      "id": "o-alias-v151",
      "url": "https://developers.openai.com/api/docs/models.md",
      "kind": "official-doc",
      "scope": "原厂公开型号目录。未列出的标识不能由相近型号补证。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models.md",
      "contentSha256": "4e9e8bba22b758fd2dcea5983ecebf7592f79319e822d722c96904619fd175e1"
    },
    {
      "id": "o-o3-pro-v151",
      "url": "https://developers.openai.com/api/docs/models/o3-pro.md",
      "kind": "official-doc",
      "scope": "o3-pro 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/o3-pro.md",
      "contentSha256": "4691d9714923fd493043cd5676d0a3b7dd77f542cbd1a5178f63345b1b185fc2"
    },
    {
      "id": "o-o3-v151",
      "url": "https://developers.openai.com/api/docs/models/o3.md",
      "kind": "official-doc",
      "scope": "o3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/o3.md",
      "contentSha256": "86f7ecbac48852ad0e4901331c762c408e449adba21173721ed2432c1bd64492"
    },
    {
      "id": "o-embeddings-v151",
      "url": "https://developers.openai.com/api/docs/guides/embeddings.md",
      "kind": "official-doc",
      "scope": "Text Embedding 3 的 small 和 large 两款单条输入上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/embeddings.md",
      "contentSha256": "14738a1ea8e5f23bffe392f9a3662c3d6aebde1d1d9644b7e93e0015d654a379"
    },
    {
      "id": "o-embedding-limit-v151",
      "url": "https://developers.openai.com/api/reference/resources/embeddings/methods/create.md",
      "kind": "official-doc",
      "scope": "嵌入请求的单条 token 限制与整次请求合计限制分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/reference/resources/embeddings/methods/create.md",
      "contentSha256": "b3b6a99014340a1a35b9956a8ce82db269571199cef5f2515d812a681afaeda4"
    },
    {
      "id": "o-tts-1-hd-v151",
      "url": "https://developers.openai.com/api/docs/models/tts-1-hd.md",
      "kind": "official-doc",
      "scope": "tts-1-hd 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/tts-1-hd.md",
      "contentSha256": "3c886318281b4a9a4811ee880c33f799b6ec9945646a28b708f2a455cecdf069"
    },
    {
      "id": "o-tts-1-v151",
      "url": "https://developers.openai.com/api/docs/models/tts-1.md",
      "kind": "official-doc",
      "scope": "tts-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/tts-1.md",
      "contentSha256": "3a404adf080f56e893312298125dea8edfe9446c8f98e6795cda6ebe5a360e2f"
    },
    {
      "id": "o-whisper-1-v151",
      "url": "https://developers.openai.com/api/docs/models/whisper-1.md",
      "kind": "official-doc",
      "scope": "whisper-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/whisper-1.md",
      "contentSha256": "4c9550c82ce7b7ac67ed804567ad6b5cf2ce74829bafdd08e717a4d1830a063c"
    },
    {
      "id": "o-rt-deprecation-v152",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "退役表将无后缀 gpt-4o-realtime 与 preview 的停服日期分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md",
      "contentSha256": "d9477b42ab042273cd0858d244334b8bbff9ad12f014c39b851a16bd45346573"
    },
    {
      "id": "o-rt-page-v152",
      "url": "https://developers.openai.com/api/docs/models/gpt-4o-realtime",
      "kind": "official-doc",
      "scope": "无后缀的型号页直接访问返回 404，不支持复用 Preview 的规格。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-4o-realtime"
    },
    {
      "id": "o-rt-types-v152",
      "url": "https://github.com/openai/openai-python/blob/feea9da036222246eecef6fcdd8778c57734be6b/src/openai/types/realtime/realtime_session_create_request_param.py",
      "kind": "official-repository",
      "scope": "Realtime 会话创建的 SDK 类型列出 Preview 及快照，没有提供无后缀标识的独立限额。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4d3029f6b87135b2ef6a77bcd87cca58e07c9b501ddc02c7e51884fa1c0ab74a",
      "resolvedUrl": "https://github.com/openai/openai-python/blob/feea9da036222246eecef6fcdd8778c57734be6b/src/openai/types/realtime/realtime_session_create_request_param.py"
    },
    {
      "id": "o-rt-api-v152",
      "url": "https://api.openai.com/v1/models/gpt-4o-realtime",
      "kind": "official-api",
      "scope": "无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.openai.com/v1/models/gpt-4o-realtime"
    },
    {
      "id": "o-56-mode-v152",
      "url": "https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md",
      "kind": "official-doc",
      "scope": "OpenAI API 请求保持 GPT-5.6 的基础 ID，在 Responses API 里用 reasoning.mode 选择 Pro。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6.md",
      "contentSha256": "bcbc002991e3ff6491ba5c4d38d8f5c497fa785c0b11ea27d92c9d34676ab460"
    },
    {
      "id": "o-56-regions-v152",
      "url": "https://developers.openai.com/api/docs/guides/data-residency.md",
      "kind": "official-doc",
      "scope": "原厂数据驻留指南的 /v1/responses 表按基础模型和处理地域区分可用快照。托管端点另查。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/data-residency.md",
      "contentSha256": "6ddb867e93a1d7d9fc370febe994c7d38e8e029c1461ceae2427ab596bce4719"
    },
    {
      "id": "or-56-sol-pro-v152",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints",
      "kind": "official-api",
      "scope": "openai/gpt-5.6-sol-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints",
      "contentSha256": "230bbfa20e166e75cfae35871ba5791a3e005aeece7065c8e8d5dd8351f5d8a2"
    },
    {
      "id": "or-56-terra-pro-v152",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints",
      "kind": "official-api",
      "scope": "openai/gpt-5.6-terra-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints",
      "contentSha256": "91b85b90c321d9a3c1aeea10057304259f4d723b9085f4fdc12c16a19ec82b8f"
    },
    {
      "id": "or-56-luna-pro-v152",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints",
      "kind": "official-api",
      "scope": "openai/gpt-5.6-luna-pro 的四条 OpenRouter 端点。仅用于该条托管规格的窗口、独立输入、输出上限与推理能力，不证明直连或订阅能使用同名 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints",
      "contentSha256": "d3ae70b1d1fb44a7a8f17078028fc08676f3dd59b9c6d914559935ed0c958bbc"
    },
    {
      "id": "reserve-id-v152",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/model_catalog.rs",
      "kind": "official-repository",
      "scope": "官方 Codex 将 gpt-reserve 显示为 Luna Reserve，常规模型常量为 gpt-6-luna，Reserve 不参加持久目标迁移。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1f0927e3e2df3401ad950615fe0ea3a773d342faa0a4694dc551b38b9d3c28be",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/model_catalog.rs"
    },
    {
      "id": "reserve-limit-v152",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-protocol/src/protocol/v2/account.rs",
      "kind": "official-repository",
      "scope": "账号额度请求的 supports_luna_reserve 面向符合条件的 ChatGPT CLI 用户，普通用量受限后才可能触发。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "657c62a979fcdc552a4f6343a2382a5278383bb77b120d1d77b40849f6fba3cd",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-protocol/src/protocol/v2/account.rs"
    },
    {
      "id": "reserve-picker-v152",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/luna_reserve_model.rs",
      "kind": "official-repository",
      "scope": "会话选择器借用 normal_model_slug 指定的常规模型元数据，找不到时尝试 Luna，保留 Reserve 路由。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f9a4961ab91534898bd8ed2e951366549f6352468e752062b9e53ea95ebb4425",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/luna_reserve_model.rs"
    },
    {
      "id": "reserve-session-v152",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/model_popups.rs",
      "kind": "official-repository",
      "scope": "选择推理档仅作用于活动任务，不持久化为用户默认模型。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8580bc9e1b3b2d0fdd8466223939dfd0d4436bca05147da141e1117b9e48ba2e",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/model_popups.rs"
    },
    {
      "id": "reserve-cloud-v152",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-client/src/cloud_backend/model_defaults.rs",
      "kind": "official-repository",
      "scope": "桌面云端任务读取默认模型时排除 gpt-reserve。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b3133f8da61f9b2b9ecca57ff0bea00a914f7ded76b88f113c703ebcf2aa8e59",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server-client/src/cloud_backend/model_defaults.rs"
    },
    {
      "id": "o-realtime-contract-v154",
      "url": "https://developers.openai.com/api/docs/guides/realtime.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/realtime.md",
      "kind": "official-doc",
      "scope": "Realtime API 的连接方式及当前模型。不能据此为旧无后缀标识确定参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f15fd3d298da1098b06405fe645213a50a3c788cb31aae8e82fecb1be740b323"
    },
    {
      "id": "reserve-turn-v154",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/tests/luna_reserve_recovery_tests.rs",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/tests/luna_reserve_recovery_tests.rs",
      "kind": "official-repository",
      "scope": "Codex 回归测试在模拟额度状态下检查排队的用户轮次和线程设置。用例中的模型数据来自测试构造，不能据此核实线上窗口、推理档位或账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2e9ad7a387433a7ac80687680dd4f96c507072b540a8cf6ab6d861cb44c630b0"
    },
    {
      "id": "reserve-banner-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L127-L155",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L127-L155",
      "kind": "official-repository",
      "scope": "Codex 的账号提示确认普通额度用尽且具备 Reserve 使用资格，才可选择 gpt-reserve 作为替补。该型号不在常规手选列表，恢复需要同一账号及后端许可。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2f7b023d6d702a66826312d64b70e503f9909d4859ed959956f413fed541fcbf"
    },
    {
      "id": "reserve-switch-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/backend_banner_fallback.rs#L59-L101",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app/backend_banner_fallback.rs#L59-L101",
      "kind": "official-repository",
      "scope": "临时切换先向当前线程提交设置，仅在服务确认更新后改变本地会话。客户端本地登记 ID 不会授予账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "faf6b327945a7978caf67ad122c49229acbe4679e660e80bb08e6078e4bf07a2"
    },
    {
      "id": "reserve-input-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L239-L296",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/backend_banners.rs#L239-L296",
      "kind": "official-repository",
      "scope": "临时路由更新当前会话，待提交的 UserTurn 仅换模型及相关选项，保留原用户输入。结合官方文本回归用例核对对话分类。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2f7b023d6d702a66826312d64b70e503f9909d4859ed959956f413fed541fcbf"
    },
    {
      "id": "reserve-submit-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app_server_session/user_message_submission.rs#L338-L357",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/app_server_session/user_message_submission.rs#L338-L357",
      "kind": "official-repository",
      "scope": "线程提交路径将用户输入与当前模型同时交给 turn_start。这是客户端请求构造逻辑，未实测线上账号或响应能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7c3397765303ddc81f6671fa5578e8d1372f6dc54b1121b7833b59bf01738619"
    },
    {
      "id": "reserve-scope-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/session_model_selection.rs#L94-L103",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/tui/src/chatwidget/session_model_selection.rs#L94-L103",
      "kind": "official-repository",
      "scope": "Reserve 的选择仅限当前会话，不能把恢复操作解释为常规型号选择或永久默认设置。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0e78ce985d94c27e13ba8eb6a223b3e8d8b7d960042f4613bc0233993a962284"
    },
    {
      "id": "reserve-account-v155",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server/tests/suite/v2/luna_reserve.rs#L29-L48",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/app-server/tests/suite/v2/luna_reserve.rs#L29-L48",
      "kind": "official-repository",
      "scope": "模拟不同登录方式的账号额度读取，认证方式和客户端声明共同决定是否请求 Reserve 支持。该测试不证明任一真实账号可用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "efca126d4ba74ae0e61b680139751d924a0fea261063c42f7ca6cde5cdcb312d"
    },
    {
      "id": "o-price-v157",
      "url": "https://developers.openai.com/api/docs/pricing.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/pricing.md",
      "kind": "official-doc",
      "scope": "OpenAI API 美元价目，区分原厂 Standard、长上下文及 Responses 内置搜索。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6afeb283f6b6c552a91a5157be8b1c81dc9090d0f189e1f7ad8988fbf4917030"
    },
    {
      "id": "o-embed-limit-v157",
      "url": "https://developers.openai.com/api/reference/resources/embeddings/methods/create.md",
      "resolvedUrl": "https://developers.openai.com/api/reference/resources/embeddings/methods/create.md",
      "kind": "official-doc",
      "scope": "Embeddings 每条输入 8192 token，累计每次请求 300000。旧接入 contextWindow 在本库用作单条预算。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b3b6a99014340a1a35b9956a8ce82db269571199cef5f2515d812a681afaeda4"
    },
    {
      "id": "openai-o-reason-v158",
      "url": "https://developers.openai.com/api/docs/guides/reasoning.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/reasoning.md",
      "kind": "official-doc",
      "scope": "原厂 API 推理指南，区分 Chat Completions 与 Responses。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "412897733d870e71d16523831e142f69cb09b7ed2d9fb6818b569154f4891577"
    },
    {
      "id": "openai-o-life-v158",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-doc",
      "scope": "OpenAI API 历史快照和生命周期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d9477b42ab042273cd0858d244334b8bbff9ad12f014c39b851a16bd45346573"
    },
    {
      "id": "openai-o-resp-v158",
      "url": "https://developers.openai.com/api/reference/resources/responses/methods/create.md",
      "resolvedUrl": "https://developers.openai.com/api/reference/resources/responses/methods/create.md",
      "kind": "official-doc",
      "scope": "Responses 采样通用 schema，模型特定行为单独适用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cc1cef7036e933636a29fa91d8493125277053db4ff4dc7b4bf40a5a6535b4a5"
    },
    {
      "id": "openai-o-codex-v158",
      "url": "https://learn.chatgpt.com/docs/models",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models",
      "kind": "official-doc",
      "scope": "Codex 官方模型与账号可用范围。独立输出限额按实际路由。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ece7253cd5042ef0894f4de2f655dd82aee8e8557c2eae6cdb844daca7a5a2c4"
    },
    {
      "id": "openai-o-gpt-6-astra-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-astra.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-astra.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "00102d1e23258124cc870f5215d85335c54b5f62ce90f26d9c2d598489f9bac3"
    },
    {
      "id": "openai-o-gpt-6-luna-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-luna.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d9ca7ed2544fb392016a6527e404ccf1148c593ef79d91511665164e6c48cde8"
    },
    {
      "id": "openai-o-gpt-6-sol-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-sol.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-sol.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ba1dfacd4d5a2725cceb6aa7ef5b353b5fdc6bc54194c793f274e39476a2d21d"
    },
    {
      "id": "openai-o-gpt-6.2-astra-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.2-astra.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "febc8a004499a8566c05cf6251922cc905c66531d5b33b4970e100b9c7a78ace"
    },
    {
      "id": "openai-o-gpt-6.2-sol-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.2-sol.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ebd7db535c5f8c88a11a0dd4cf87f22ab4fa8527d5ce53b0c7c1d8ae33cc7a11"
    },
    {
      "id": "openai-o-gpt-6.3-astra-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "80500627f25b9deb1b49d732b50323a97fa3f43eb8969d459e8037ec4d20c45a"
    },
    {
      "id": "openai-o-gpt-5.1-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.1.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.1.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ae3b6b9f838f3facb3cf55e8dccf8dfebd3b0cbca6086fc9ea3c8d427ec1588b"
    },
    {
      "id": "openai-o-gpt-5.2-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.2.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.2.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd3f043557df283f937ae230f76db1aaf2cf6bb7fd1c5235ea5e726997fd4270"
    },
    {
      "id": "openai-o-gpt-5.2-pro-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.2-pro.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.2-pro.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "22650ac81c0621c2fe3f8b9aff49e905275001b48be6145e3d068a786bf19339"
    },
    {
      "id": "openai-o-gpt-5.4-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a80a314220696f48201cefd34839abf04d275f579bf78fe531b50f888e066b0d"
    },
    {
      "id": "openai-o-gpt-5.5-v158",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.5.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.5.md",
      "kind": "official-doc",
      "scope": "精确原厂 API 型号、能力和公开费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7c71cbe86ce883129128daf640cad6063043fbecc10c29506393f9d0b6f0351f"
    },
    {
      "id": "openai-o-deploy-v158",
      "url": "https://developers.openai.com/api/docs/guides/deployment-checklist.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/deployment-checklist.md",
      "kind": "official-doc",
      "scope": "Responses 原厂部署指引明确列 GPT-6.2 Astra、GPT-6.2 Sol 的五级思考档位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "308abe27453cfec8730ae2a2a5dfa8ac011a41c3faf7b3f1322e06bf77c6f063"
    },
    {
      "id": "codex-models-v159",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/models-manager/models.json",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/models-manager/models.json",
      "kind": "official-repository",
      "scope": "固定提交中的 Codex 模型目录，分别核对基础上下文、可配置上限、显示状态、退场日期和客户端支持档位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "46a084eb29fd60c0c70794695f30cf0a427f02622e5c5888001bd010de64d8cb"
    },
    {
      "id": "codex-request-v159",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/codex-api/src/common.rs#L419-L449",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/codex-api/src/common.rs#L419-L449",
      "kind": "official-repository",
      "scope": "Codex ResponsesApiRequest 原厂请求结构，公开序列化字段没有 max_output_tokens。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "744cb58a36b249c8533e623cb9e26be5438f6af4d3f6498f5ab69a4f7a92f273"
    },
    {
      "id": "codex-model-info-v159",
      "url": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/protocol/src/openai_models.rs#L441-L517",
      "resolvedUrl": "https://github.com/openai/codex/blob/f8cc658d4616a071489aa0d2d67a04b57cb20412/codex-rs/protocol/src/openai_models.rs#L441-L517",
      "kind": "official-repository",
      "scope": "Codex ModelInfo 把默认上下文、最大上下文、自动压缩阈值和截断策略分列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "94a682051e5c5050d1f00055e88edaacf4374e5829aad69cf2c8ba7d734d8131"
    },
    {
      "id": "o-codex-v159",
      "url": "https://learn.chatgpt.com/docs/models",
      "resolvedUrl": "https://learn.chatgpt.com/docs/models",
      "kind": "official-doc",
      "scope": "Codex 官方选型和退役安排，区分订阅路由与按量 API。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ece7253cd5042ef0894f4de2f655dd82aee8e8557c2eae6cdb844daca7a5a2c4"
    },
    {
      "id": "o-astra-v159",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-astra.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-astra.md",
      "kind": "official-doc",
      "scope": "GPT-6 Astra 官方模型卡列出五档请求 effort 与原厂输出上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "00102d1e23258124cc870f5215d85335c54b5f62ce90f26d9c2d598489f9bac3"
    },
    {
      "id": "o-astra63-v159",
      "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6.3-astra.md",
      "kind": "official-doc",
      "scope": "GPT-6.3 Astra 原厂 Responses 固定推理档位及 persistent 的请求区别。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "80500627f25b9deb1b49d732b50323a97fa3f43eb8969d459e8037ec4d20c45a"
    },
    {
      "id": "o-deploy-v159",
      "url": "https://developers.openai.com/api/docs/guides/deployment-checklist.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/guides/deployment-checklist.md",
      "kind": "official-doc",
      "scope": "OpenAI 部署清单列出 GPT-6.3 Astra Responses 档位并给出推理启用时省略采样参数的合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "308abe27453cfec8730ae2a2a5dfa8ac011a41c3faf7b3f1322e06bf77c6f063"
    },
    {
      "id": "o-whisper-v159",
      "url": "https://huggingface.co/openai/whisper-large-v3",
      "resolvedUrl": "https://huggingface.co/openai/whisper-large-v3",
      "kind": "official-doc",
      "scope": "OpenAI 发布的 whisper-large-v3 权重仓库，仓库名称适用于权重识别。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cf65d8e400cb065bc8e84dabc52b437707c312429b746dd07a6cbb4d77f3cccb"
    },
    {
      "id": "or56luna-v159",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-luna-pro/endpoints",
      "kind": "official-api",
      "scope": "OpenRouter 精确 GPT-5.6 Luna Pro slug、路由及上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d3ae70b1d1fb44a7a8f17078028fc08676f3dd59b9c6d914559935ed0c958bbc"
    },
    {
      "id": "or56sol-v159",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-sol-pro/endpoints",
      "kind": "official-api",
      "scope": "OpenRouter 精确 GPT-5.6 Sol Pro slug、路由及上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "230bbfa20e166e75cfae35871ba5791a3e005aeece7065c8e8d5dd8351f5d8a2"
    },
    {
      "id": "or56terra-v159",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-5.6-terra-pro/endpoints",
      "kind": "official-api",
      "scope": "OpenRouter 精确 GPT-5.6 Terra Pro slug、路由及上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3826e88d8e32e44177a19a2476d66252e907b1a56ed1ba43d2563fca42a32c17"
    },
    {
      "id": "openai-eos-v160",
      "url": "https://developers.openai.com/api/docs/deprecations.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/deprecations.md",
      "kind": "official-announcement",
      "retrieval": "fetched",
      "scope": "通知日与停服日分列，精确核对 GPT Image 2、Whisper-1、GPT-5.1、GPT-5.4 Nano 及列明日期版本。",
      "checkedAt": "2026-12-26",
      "contentSha256": "d9477b42ab042273cd0858d244334b8bbff9ad12f014c39b851a16bd45346573"
    },
    {
      "id": "openai-api-fees-20261228",
      "url": "https://developers.openai.com/api/docs/pricing.md",
      "resolvedUrl": "https://developers.openai.com/api/docs/pricing.md",
      "kind": "official-doc",
      "scope": "OpenAI 直连美元价。短上下文含缓存输入不超过 272000 Token，长上下文整次请求按高档价。按型号区分标准与 Fast、30 分钟和 12 小时写入。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "openai-luna-chat-20261228",
      "url": "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-6-luna",
      "kind": "official-doc",
      "scope": "Luna 的 Chat Completions 仅在 reasoning_effort 为 none 时支持函数调用。此约束沿用原备注。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "openai-54-context-20261228",
      "url": "https://developers.openai.com/api/docs/models/gpt-5.4",
      "resolvedUrl": "https://developers.openai.com/api/docs/models/gpt-5.4",
      "kind": "official-doc",
      "scope": "GPT-5.4 输入超过 272K 时的标准价长上下文规则。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    }
  ]
}
```
<!-- source-metadata:end -->
