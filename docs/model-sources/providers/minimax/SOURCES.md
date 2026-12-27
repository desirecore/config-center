# MiniMax：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03；2026-10-18 补核 MiniMax-M3 输出上限与窗口，同日补核 M2.x 输出上限与型号下线状态。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### minimax-models

- 入口：[minimax-models](https://platform.minimax.cn/docs/guides/models-intro.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`MiniMax 国内原生多模态目录；不混用国际套餐`。
### minimax-anthropic

- 入口：[minimax-anthropic](https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`MiniMax 国内 Anthropic 兼容；M Plan 与按量模型开放范围区分`。
### minimax-messages-api

- 入口：[minimax-messages-api](https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`MiniMax 国内 Anthropic 兼容 Messages API 参数参考（/anthropic/v1/messages）；按模型给出 max_tokens 推荐值与上限，不区分按量与订阅 Key`。
### minimax-model-list

- 入口：[minimax-model-list](https://platform.minimax.cn/docs/faq/models.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`MiniMax 国内开放平台模型列表；分「可用模型」与「历史模型（均已下线）」，不给下线日期`。
### minimax-text-chat

- 入口：[minimax-text-chat](https://platform.minimax.cn/docs/guides/text-chat.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`M2-her 对话模型指南；OpenAI 兼容接口调用，型号表上下文写作 64 K（简写）`。
### minimax-video

- 入口：[minimax-video](https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`MiniMax 国内原生视频 V2 任务 API`。
### minimax-hailuo

- 入口：[minimax-hailuo](https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`minimax 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

M3.1 Flash Preview 仅在 M Plan/Code 开放，需 adaptive thinking，none/disabled 被拒绝，effort low 至 max、默认 max。H3 使用视频 V2 原生协议，不通过 Anthropic Messages。合并了 Hailuo 2.3 Fast 的大小写重复规格，保留两个 exact 名称和原有非 Agent 路由策略。未由文档确认的输出上限保持缺省。

2026-10-18 输出上限核对：`minimax-messages-api`（Messages API 参数参考）的 `max_tokens` 字段说明写明 MiniMax-M3.1-Flash-Preview 和 MiniMax-M3 推荐值 131072（128K）、上限 524288（512K），其他模型推荐值 65536（64K）、上限 204800（200K），思考 token 计入该上限；国际站同页（platform.minimax.io）英文说明数值相同，OpenAI 兼容 Chat Completions 参考的 `max_completion_tokens` 也是同一组数值。本仓 `maxOutputTokens` 表示单次输出上限（客户端出站准入按它拒绝超额请求），登记官网上限而非推荐值，据此把 MiniMax-M3 规格由 512000 更正为 524288；直连与 Token Plan 两个接入面原先的 131072 只是沿用旧副本（V2 标注 `inherited-not-reverified`），二者都走同一 `/anthropic` 端点，官网没有按 Key 类型另设单次输出上限，于是删去接入覆盖、改为继承规格。同日复读 `minimax-anthropic`：MiniMax-M3 上下文仍为 1,000,000。M Plan 上线后现行套餐文档只列 M3.1 Flash Preview，Token Plan 老用户「可以持续使用最新模型」，没有再逐个列出 M3；Token Plan 账号下 M3 是否仍可调用未做账号实测。本次只核对输出上限与窗口，M2.x 的 131072 与官网上限 204800 的差异未处理。

2026-10-18 M2.x 输出上限与下线核对：`minimax-messages-api` 同一 `max_tokens` 说明中「其他模型」推荐值 65536、上限 204800（200K），同页 `model` 枚举列出 M2.7、M2.5、M2.1、M2 及各 highspeed，国际站同页与 OpenAI 兼容 `max_completion_tokens` 数值相同；据此把 7 个 M2.x 规格的 `maxOutputTokens` 由 131072 更正为 204800，直连与 Token Plan 条目没有输出覆盖、随规格变化。`minimax-model-list` 把 MiniMax-M2.1、MiniMax-M2.1-highspeed、MiniMax-M2、M2-her 列为已下线（国际站同页 Retired），直连 Provider 移除这 4 条并写入 tombstones，共享规格保留；Messages API 参数参考与 Anthropic SDK 页的 `model` 枚举、定价页「历史模型」仍列出 M2.1、M2.1-highspeed、M2，这些页面没有说明仍可调用，状态以模型列表页为准。M2-her 的官方指南 `minimax-text-chat` 只给出 64 K 上下文（简写）、未给输出上限，且走 OpenAI 兼容接口、不在 `/anthropic` 支持型号内，原规格 204800 / 131072 没有来源，改为未声明。`minimax-models` 页首通知 M2.5、M2.7 系列 2026-10-19 起停止向新用户开放调用、2026-11-18 正式下线，M Plan 与 Token Plan 中这两个系列的请求自 2026-10-19 起统一路由至 M3.1 Flash Preview、原名称保留为兼容入口；尚未到下线日，本次只在直连与 Token Plan 条目描述中写明，正式下线后另行按 tombstones 处置。本次未处理：Anthropic SDK 页写明 M2.x 的 `top_p` 默认值 0.9，直连条目 `defaultTopP` 0.95 为沿用值（V2 标 inherited-not-reverified）；模型列表页与定价页把 music-2.6、music-cover、Music-2.5+、Music-2.5 等音乐型号标为已下线，而 `minimax-models` 的音乐通知与本仓条目描述仍写「历史付费用户可继续使用」，官网两处说法不一致，需另行核对后再处置。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-28 新型号核对

本轮补入 M3.1 Flash 正式版：原厂 1000000 窗口、524288 单次输出（131072 是推荐值），强制 adaptive thinking，low/medium/high/xhigh/max，默认 max；采样固定并忽略入参。国内价格为 CNY 1/4/0.1，不能换用国际 USD 0.15/0.60/0.015。M Plan 三档均可用，Preview 已下线且旧名转发正式版：预置改用正式 ID，旧名写入该套餐 tombstones，原规格仅作历史解析；未以新模型添加为由移除其他存量条目。

### minimax-flash31-sdk

- 入口：[minimax-flash31-sdk](https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md。
- 适用范围：国内 Anthropic 兼容接口；正式 ID、1,000,000 窗口、文本/图像/视频/工具、强制 adaptive、五档默认 max、固定采样。

### minimax-flash31-messages

- 入口：[minimax-flash31-messages](https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md。
- 适用范围：MiniMax-M3.1-Flash 单次 max_tokens 推荐 131072、允许上限 524288；思考计入输出预算。

### minimax-flash31-pricing

- 入口：[minimax-flash31-pricing](https://platform.minimax.cn/docs/pricing/overview.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/pricing/overview.md。
- 适用范围：国内 CNY/百万 tokens Standard；输入 1、输出 4、缓存读取 0.1。

### minimax-flash31-plan

- 入口：[minimax-flash31-plan](https://platform.minimax.cn/docs/m-plan/intro.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/m-plan/intro.md。
- 适用范围：M Plan 各档支持正式 M3.1 Flash；Preview 已下线且旧名转发正式版。

## 2026-11-02 语音合成核对

只读官网正文，未做账号调用。六个 speech 型号走同一接口 `POST /v1/t2a_v2`，Bearer 鉴权；`audio_setting.format` 可选 mp3、pcm、flac、wav、pcmu_raw、pcmu_wav、opus，`sample_rate` 可选 8000、16000、22050、24000、32000、44100；非流式 `output_format` 默认 hex，`data.status=2` 表示合成结束。官网给出的国内地址已是 `api.minimax.cn`，本仓预置的 `api.minimaxi.com` 用无效 Key 探测时同样返回 `base_resp`（HTTP 200、1004），本次不改预置地址。鉴权失败也是 HTTP 200，错误只在 `base_resp`。

官网没有写明 pcm 的位深与字节序，客户端按 16 位小端单声道解码，第三方实现（pipecat）也这样解码，账号实测前不算官网证明。系统音色列表没有按型号区分，本仓只预置 16 个中英文音色，其余音色未列入。

M Plan 的订阅 Key 与按量 Key 相互独立、不能混用；官网说已有按量价格的 API 端点按该价格扣减套餐额度，没有单独写明 `t2a_v2`，订阅 Key 能否调用该接口待账号实测。

### minimax-t2a-http

- 入口：[minimax-t2a-http](https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md)。
- 读取日期：2026-11-02；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md。
- 适用范围：国内同步语音合成 HTTP 接口；型号枚举、音频格式、采样率、语速范围、响应结构与错误码。

### minimax-system-voices

- 入口：[minimax-system-voices](https://platform.minimax.cn/docs/faq/system-voice-id.md)。
- 读取日期：2026-11-02；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/faq/system-voice-id.md。
- 适用范围：国内系统音色列表；音色 ID 与中文名称，未按型号区分。

### minimax-mplan-faq

- 入口：[minimax-mplan-faq](https://platform.minimax.cn/docs/m-plan/faq.md)。
- 读取日期：2026-11-02；状态：`fetched`；最终地址：https://platform.minimax.cn/docs/m-plan/faq.md。
- 适用范围：M Plan 订阅 Key 与按量 Key 相互独立；有按量价格的 API 端点扣减套餐额度。

## 2026-12-12 增量核查

### minimax-m4-sdk-20261212

- 入口：[minimax-m4-sdk-20261212](https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md。
- 适用范围：MiniMax 国内 Anthropic 兼容 API，M4 精确 ID、窗口、输入、默认思考、工具与采样限制。

### minimax-m4-messages-20261212

- 入口：[minimax-m4-messages-20261212](https://platform.minimaxi.com/docs/api-reference/text-chat-anthropic.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md。
- 适用范围：国内 Messages API 明文 M4 输出上限 262144、推荐 131072，工具调用及多模态消息示例。

### minimax-m4-pricing-20261212

- 入口：[minimax-m4-pricing-20261212](https://platform.minimax.cn/docs/pricing/overview.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://platform.minimax.cn/docs/pricing/overview.md。
- 适用范围：MiniMax 中国区按量 CNY 标准价，USD 国际价和 M Plan 额度独立。

### minimax-m4-plan-20261212

- 入口：[minimax-m4-plan-20261212](https://platform.minimax.cn/docs/m-plan/other-tools.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://platform.minimax.cn/docs/m-plan/other-tools.md。
- 适用范围：国内 M Plan 明列 M4、Anthropic 兼容端点及工具配置示例。

## 2026-12-26 增量核查

### minimax-faq-20261226

[官网原文](https://platform.minimax.cn/docs/faq/models.md)（`fetched`）。国内 M4 高速版仅限按量付费。M2.5、M2.7 系列于 11 月 18 日停止按量服务，套餐旧 ID 自 10 月 19 日起转发至 M3.1 Flash。Music-2.5 和 Music-2.5+ 已下线，music-2.6 和 music-cover 仍向历史付费用户提供服务。

### minimax-table-20261226

[官网原文](https://platform.minimax.cn/docs/guides/text-models-matrix.md)（`fetched`）。国内模型对比表列出 M4 高速版及 Internal 的输入模态、1M 窗口、默认 128K 和最大 256K 输出、强制思考和采样限制。

### minimax-anthropic-20261226

[官网原文](https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md)（`fetched`）。国内 Anthropic SDK 支持表明列 1000000 窗口、adaptive 思考、五档 effort 和工具选择限制。Internal 多轮必须原样回传加密签名。

### minimax-messages-20261226

[官网原文](https://platform.minimaxi.com/docs/api-reference/text-chat-anthropic.md)（`fetched`）。国内 Messages 接口请求枚举、思考计入输出预算、工具定义和 tool_choice 仅支持 auto。

### minimax-price-20261226

[官网原文](https://platform.minimax.cn/docs/pricing/overview.md)（`fetched`）。国内官方按量价格。M4 高速版每百万 token 输入 10 元、输出 40 元、缓存读 0.60 元。

## 2026-12-26 批次 150 复核

本次对照原厂语音合同和当前客户端适配器。语音请求少于 10000 字符，按量直连的格式列表只保留与现有语音规格共同支持的选项。套餐与按量密钥的授权独立处理。

### minimax-t2a-20261226

[官方正文](https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md) · 2026-12-26 · `fetched`。国内同步语音合成 HTTP 请求模型、文本上限、音频格式与采样率。

### minimax-billing-20261226

[官方正文](https://platform.minimax.cn/docs/pricing/overview.md) · 2026-12-26 · `fetched`。国内按量价格表，按字符、图片和歌曲分项。语音每万计费字符 HD 3.50 元、Turbo 2 元。

### minimax-voices-20261226

[官方正文](https://platform.minimax.cn/docs/guides/speech-voice-management.md#system-voice-list) · 2026-12-26 · `fetched`。原音色入口转至语音管理，默认普通话音色 female-shaonv 在公开系统列表中。

### minimax-availability-20261226

[官方正文](https://platform.minimax.cn/docs/faq/models.md) · 2026-12-26 · `fetched`。语音与图片精确型号，以及 2026-08-20 起音乐 API 对历史付费用户的限制。

## 批次 150 默认用途复核

音乐接口仅供存量用户，套餐资格另核。视频的分辨率和秒数必须同时满足接口约束。

### minimax-music-20261226

[官方正文](https://platform.minimax.cn/docs/api-reference/music-generation.md) · 2026-12-26。付费音乐模型的账号限制、提示词与歌词上限。

### minimax-video-20261226

[官方正文](https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md) · 2026-12-26。Hailuo 文生视频时长和分辨率的对应关系。

### minimax-i2v-20261226

[官方正文](https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md) · 2026-12-26。Hailuo 图生视频分辨率与时长的对应关系，02 额外支持 512P。

## 2026-12-26 批次 151 逐项复核

按量 API 的音视频限制和套餐权益分开处理。M Plan 与仍在续费的旧 Token Plan 名单并不相同，未从按量原价外推免费配额。归档版本只标记历史状态。

### mm-list-v151

[官方入口](https://platform.minimax.cn/docs/faq/models.md) · `fetched`。原厂现行与历史型号，区分已下线、兼容保留和音乐仅存量账号开放。

### mm-fees-v151

[官方入口](https://platform.minimax.cn/docs/pricing/overview.md) · `fetched`。国内按量视频根据分辨率、时长和生成方式分别计费。

### mm-i2v-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md) · `fetched`。图生视频的版本、时长、分辨率与异步请求。

### mm-t2v-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md) · `fetched`。文生视频及运镜型号的时长和分辨率。

### mm-s2v-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md) · `fetched`。主体参考视频的单一主体与异步任务。

### mm-h3-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md) · `fetched`。V2 视频创建合同中 H3 与 H3 Max 的输入、时长和分辨率。

### mm-cover-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md) · `fetched`。翻唱参考音频的大小、时长和支持格式。

### mm-music-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/music-generation.md) · `fetched`。Music 2.6 歌词与纯音乐模式，付费账号存量限制。

### mm-t2i-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md) · `fetched`。文生图旧版 01 的提示词限制与 Live 画风选项。

### mm-i2i-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/image-generation-i2i.md) · `fetched`。图生图与主体参考。

### mm-sub-v151

[官方入口](https://platform.minimax.cn/docs/m-plan/intro.md) · `fetched`。M Plan 各档位的模型类别与周额度。

### mm-legacy-v151

[官方入口](https://platform.minimax.cn/docs/m-plan/token-plan-notice.md) · `fetched`。旧 Token Plan 的续费和权益保留规则，未公布旧媒体 ID 的逐日额度。

### mm-tools-v151

[官方入口](https://platform.minimax.cn/docs/m-plan/other-tools.md) · `fetched`。M4 订阅调用 ID 和始终思考要求。所列 512K 是客户端配置示例。

### mm-faq-v151

[官方入口](https://platform.minimax.cn/docs/m-plan/faq.md) · `fetched`。订阅与按量密钥不同，额度扣减和支持范围按账号区分。

### mm-speech-v151

[官方入口](https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md) · `fetched`。同步语音公开模型枚举，只证明原厂接口，不独立证明某套餐可调用。

### mm-text01-v151

[官方入口](https://huggingface.co/MiniMaxAI/MiniMax-Text-01) · `fetched`。原厂权重卡区分训练上下文 100 万和权重推理最长 400 万，未确认旧 API 实际输出上限。

## 2026-12-26 批次 152 深入核查

对照原厂 CLI 固定提交中旧 Token Plan 权限错误提示、命令支持的 ID 与媒体 OpenAPI。下列上限约束已获权限时发出的请求，不证明任何个人账号拥有模型权限。M Plan 的现行档位、旧订阅特权与按量计价保持分离。

### mm-errors-v152

[官方源码](https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/errors/api.ts) · `fetched`。官方 CLI 在配额错误及 2061 模型权限错误下显示按请求路径区分的旧套餐提示。语音及 image-01 为 Plus 起，Hailuo 2.3 系列为 Max 起。此处没有每日额度。

### cli-img-v152

[官方源码](https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/image/generate.ts) · `fetched`。旧图片命令将 image-01 和 image-01-live 送到同一接口，并将 H3 分开处理。

### cli-vcmd-v152

[官方源码](https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/video/generate.ts) · `fetched`。视频命令区分标准版和 Fast，后者需要输入图像，不能直接文生视频。

### cli-scmd-v152

[官方源码](https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/speech/synthesize.ts) · `fetched`。语音合成命令使用 speech-2.8-hd 为默认值并处理 T2A 格式，单次长度以 OpenAPI 的严格上限为准。

### cli-quota-v152

[官方源码](https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/output/quota-table.ts) · `fetched`。额度面板会区分某个模型在当前订阅不可用的情况，不能由 SDK 接受型号推定额度。

### mm-speech-v152

[官方入口](https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md) · `fetched`。国内同步 T2A 的枚举包含两款 2.8 型号，文本必须少于 10000 字符，按本地支持范围收窄格式。

### mm-img-v152

[官方入口](https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md) · `fetched`。旧图像生成接口接受两个 01 标识，提示词最多 1500 字符。Live 专属风格与普通版本分开。

### mm-i2v-v152

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md) · `fetched`。两款 Hailuo 2.3 的图生视频请求参数。时长与分辨率有组合限制。

### mm-t2v-v152

[官方入口](https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md) · `fetched`。文生视频支持 Hailuo 2.3，未列 Fast。

### mm-legacy-v152

[官方入口](https://platform.minimax.cn/docs/m-plan/token-plan-notice.md) · `fetched`。旧 Token Plan 续费权益保留规则与升级到新 M Plan 后的权益区别。

### mm-sub-v152

[官方入口](https://platform.minimax.cn/docs/m-plan/intro.md) · `fetched`。当前 M Plan 列出的语音、H3 图片和视频权益。不能凭此认定原来的音乐或视频型号对新用户开放。

### mm-music-v152

[官方入口](https://platform.minimax.cn/docs/api-reference/music-generation.md) · `fetched`。音乐生成的原厂付费用户限制和请求结构，不提供现行订阅权益表。

### mm-public-models-v152

[官方入口](https://api.minimaxi.com/v1/models) · `unreadable`。旧媒体域名的 /v1/models 未认证返回 HTTP 401。

### mm-cloud-models-v152

[官方入口](https://api.minimax.cn/v1/models) · `unreadable`。新域名的 /v1/models 未认证返回 HTTP 401，未读取实际订阅名单。

## 2026-12-26 批次 154 核查

### mm-old-cli-v154

[官方来源](https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/README.md)（`fetched`）。旧版官方 CLI 的 Token Plan 使用说明和国内主机地址。仅说明当时的工具接入方式。

### mm-old-quota-v154

[官方来源](https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/errors/api.ts)（`fetched`）。旧 CLI 针对 music_generation 的权限提示列出 Music-2.6 需要当时的 Max 或更高档。不能外推到现行订阅，也不能证明具体账号权益。

### mm-old-music-v154

[官方来源](https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/commands/music/generate.ts)（`fetched`）。旧 CLI 对 music-2.6 的模型选择、纯音乐开关和歌词输入。通过当前付费接口文档交叉确认长度限制。

## 批次 157 官方参数复核

### mm-image-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-facts-v157

[官方来源](https://platform.minimax.cn/docs/faq/models.md)。中国大陆现行模型、历史接口和停止服务说明。

### mm-pricing-v157

[官方来源](https://platform.minimax.cn/docs/pricing/overview.md)。中国大陆按量模型价目，独立记录按量档位、人民币及计费单位。

### mm-oldplan-v157

[官方来源](https://platform.minimax.cn/docs/m-plan/token-plan-notice.md)。旧 Token Plan 续费及历史权益。

### mm-h3-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-i2v-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-matrix-v157

[官方来源](https://platform.minimax.cn/docs/guides/text-models-matrix.md)。中国大陆语言模型的逐型号模态、请求协议、默认输出、窗口、思考与采样。

### mm-plan-v157

[官方来源](https://platform.minimax.cn/docs/m-plan/faq.md)。中国大陆 M Plan 模型权限与按套餐扣减。

### mm-music-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/music-generation.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-cover-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-s2v-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-speech-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-t2v-v157

[官方来源](https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md)。中国大陆按量原生接口的请求 ID、支持功能与参数。

### mm-text01-weights-v157

[官方来源](https://huggingface.co/MiniMaxAI/MiniMax-Text-01)。核对公开权重的精确身份与上下文，独立于托管合同。

## 批次 158 证据缺口复核

### mm-messages-contract-v158

[官方来源](https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md)。原厂 Anthropic Messages 的逐模型参数表和工具选择。tool_choice 仅支持 auto，作用于使用此兼容协议的 M4。

### mm-plan-budget-v158

[官方来源](https://platform.minimax.cn/docs/m-plan/other-tools.md)。国内 M Plan 官方 Oh My Pi 配置的 M4 最大输出预算 131072，示例使用 api.minimax.cn/anthropic 与订阅专用凭据。该值作为客户端规划值，不代表每种配额与端点的硬限制。

### mm-model-lifecycle-v158

[官方来源](https://platform.minimax.cn/docs/faq/models.md)。已下线区列出 MiniMax M2.1、M2、M2.5、M2.7。M2.5 与 M2.7 的旧 M Plan 请求名另有转发说明，按量生命周期不能外推给第三方套餐。

### mm-adaptive-mode-v158

[官方来源](https://platform.minimax.cn/docs/guides/text-models-matrix.md)。现行 M4 两款、M3.1 Flash 和内部型号只支持 adaptive。M4 与高速版思考强制开启。

### mm-text01-chat-v158

[官方来源](https://huggingface.co/MiniMaxAI/MiniMax-Text-01)。原厂 MiniMax-Text-01 权重卡以 apply_chat_template 和 generate 演示文本对话，并区分 100 万训练上下文与 400 万权重推理扩展。仅核对权重能力，当前托管接口的限额与状态未知。

## 2026-12-26 批次 159

### mm-m25-weights-v159

[官方原文](https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md) · `fetched`。MiniMax-M2.5 原厂权重说明中的推理、工具调用能力。

## 2026-12-27 视频生成

### mm-video-v163

[官方来源](https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md) · 2026-12-27 · `fetched`。国内视频 V2 的 H3 Highspeed 和 Lite 支持 480P 或 768P，时长 4 至 15 秒。四款 H3 使用多模态 content 和独立的 V2 请求协议。

## 2026-12-27 图片生成

### mm-h3-image-v164

[官方来源](https://platform.minimax.cn/docs/guides/image-generation) · 2026-12-27 · `fetched`。国内 H3 Image 标准版的精确名称、文生图和图片编辑各自的请求路径。兼容接入仅声明文生图。

### mm-h3-image-price-v164

[官方来源](https://platform.minimax.cn/docs/pricing/overview) · 2026-12-27 · `fetched`。国内计价表分别列出标准版和高速版，核对两者是独立型号。共享规格中不登记价格。

## 2026-12-28 参考图编辑

### mm-h3-image-edits-v165

[图片编辑接口](https://platform.minimax.cn/docs/api-reference/image-generation-h3-edits) · 2026-12-28 · `fetched`。国内标准版通过 `POST /v1/images/edits` 接收文字指令和 1 至 16 张参考图。此数量为原厂接口上限。

### mm-h3-image-guide-v165

[图片生成指南](https://platform.minimax.cn/docs/guides/image-generation) · 2026-12-28 · `fetched`。国内 H3 Image 支持文生图和基于参考图编辑，暂不支持蒙版局部编辑和透明背景。

### mm-h3-fees-20261228

[官方原文](https://platform.minimax.cn/docs/pricing/overview.md) · 2026-12-28 · `fetched`。国内标准版 MiniMax-H3 视频按分辨率及输入素材计费，MiniMax-H3-Image 按文本输入、图片输入与图片输出 Token 计费。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "minimax",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "minimax-models",
      "url": "https://platform.minimax.cn/docs/guides/models-intro.md",
      "kind": "official-doc",
      "scope": "本轮读取 minimax 官方 minimax-models 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-18",
      "contentSha256": "8c7dd5559f403cd0bf67915a4b1866885c8524dce67e48280f9643b729c9f073",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/models-intro.md"
    },
    {
      "id": "minimax-anthropic",
      "url": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "kind": "official-doc",
      "scope": "本轮读取 minimax 官方 minimax-anthropic 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-18",
      "contentSha256": "723f562c60592f444e17cf087bd3ccfe6dc4e8b0e8c3438c2c08144aed6853ed",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md"
    },
    {
      "id": "minimax-messages-api",
      "url": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md",
      "kind": "official-doc",
      "scope": "MiniMax 国内 Anthropic 兼容 Messages API 参数参考；max_tokens 推荐值与上限按模型给出，不区分按量与订阅 Key",
      "retrieval": "fetched",
      "checkedAt": "2026-10-18",
      "contentSha256": "8519abe21561aa22065f1c9b2559b93e1aa922f5c9af92406798b7972c09c063",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md"
    },
    {
      "id": "minimax-model-list",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "MiniMax 国内开放平台模型列表；区分可用模型与已下线的历史模型，不给下线日期",
      "retrieval": "fetched",
      "checkedAt": "2026-10-18",
      "contentSha256": "c146a865975cbbabaa3da441484c5e8d78fb274b8e3d03847907fbc08c30bc8f",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md"
    },
    {
      "id": "minimax-text-chat",
      "url": "https://platform.minimax.cn/docs/guides/text-chat.md",
      "kind": "official-doc",
      "scope": "M2-her 对话模型指南；OpenAI 兼容接口调用，型号表上下文写作 64 K（简写），未给输出上限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-18",
      "contentSha256": "cff2ffbcd0e0ae00cbc32d6baf5332700023f9692d690515b23538fdedf969a4",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/text-chat.md"
    },
    {
      "id": "minimax-video",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "kind": "official-doc",
      "scope": "本轮读取 minimax 官方 minimax-video 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "4dbb502b654cc136930a55285108aa18fec0702db40397431f7058deccb793a5",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md"
    },
    {
      "id": "minimax-hailuo",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "kind": "official-doc",
      "scope": "本轮读取 minimax 官方 minimax-hailuo 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "cf0a461b04259a227db2ea3ca31ec62086775736afce5cb6e8d0d42c5c8b74fa",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md"
    },
    {
      "id": "minimax-flash31-sdk",
      "url": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "kind": "official-doc",
      "scope": "国内 Anthropic 兼容接口；正式 ID、1,000,000 窗口、文本/图像/视频/工具、强制 adaptive、五档默认 max、固定采样",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "40fcb7555eb76c26ac57f5ea27111fb4c669f25b32db81ecf8fa58c645ebc6d2",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md"
    },
    {
      "id": "minimax-flash31-messages",
      "url": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md",
      "kind": "official-doc",
      "scope": "MiniMax-M3.1-Flash 单次 max_tokens 推荐 131072、允许上限 524288；思考计入输出预算",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "14d65b5a7d61f728066ad7c33bf80f938184da5fcbe659db0234a1cf5fadbb29",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md"
    },
    {
      "id": "minimax-flash31-pricing",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "国内 CNY/百万 tokens Standard；输入 1、输出 4、缓存读取 0.1",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "4e761390e9f6e0371d59c3595efcdd0d74b91a488b93a5837126f912102a4d1d",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md"
    },
    {
      "id": "minimax-flash31-plan",
      "url": "https://platform.minimax.cn/docs/m-plan/intro.md",
      "kind": "official-doc",
      "scope": "M Plan 各档支持正式 M3.1 Flash；Preview 已下线且旧名转发正式版",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "4cfd6c85bbbf4fa5cc5832733e7a84bd4d9beacf3cd8d28651200b3d69422d95",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/intro.md"
    },
    {
      "id": "minimax-t2a-http",
      "url": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "kind": "official-doc",
      "scope": "国内同步语音合成 HTTP；型号枚举、音频格式、采样率、响应结构与错误码",
      "retrieval": "fetched",
      "checkedAt": "2026-11-02",
      "contentSha256": "08594700cfd8a9c405cb3f0545ee2a6d4f76b89eb0a82dbe0ce80d7d514bf0b3",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md"
    },
    {
      "id": "minimax-system-voices",
      "url": "https://platform.minimax.cn/docs/faq/system-voice-id.md",
      "kind": "official-doc",
      "scope": "国内系统音色列表；音色 ID 与中文名称，未按型号区分",
      "retrieval": "fetched",
      "checkedAt": "2026-11-02",
      "contentSha256": "e522acb13f9c1b6d76daeb424f60eb8d150d184a8fcc1e44dbb9270878162d6e",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/system-voice-id.md"
    },
    {
      "id": "minimax-mplan-faq",
      "url": "https://platform.minimax.cn/docs/m-plan/faq.md",
      "kind": "official-doc",
      "scope": "M Plan 订阅 Key 与按量 Key 相互独立；有按量价格的 API 端点扣减套餐额度",
      "retrieval": "fetched",
      "checkedAt": "2026-11-02",
      "contentSha256": "6a290632357f826ba2d7a4d996c8ffb062263d9acc9071c98c08d4de286f35be",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/faq.md"
    },
    {
      "id": "minimax-m4-sdk-20261212",
      "url": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "kind": "official-doc",
      "scope": "MiniMax 国内 Anthropic 兼容 API，M4 精确 ID、窗口、输入、默认思考、工具与采样限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "4017591a4566be3c4ef624580fc5d0f69ef465ef90b228a903b446f0fe214b21",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md"
    },
    {
      "id": "minimax-m4-messages-20261212",
      "url": "https://platform.minimaxi.com/docs/api-reference/text-chat-anthropic.md",
      "kind": "official-doc",
      "scope": "国内 Messages API 明文 M4 输出上限 262144、推荐 131072，工具调用及多模态消息示例。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "8dac95627ccfa7444f25088e7bb366b23b57c6bd206c0634e746c2d9d5754add",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md"
    },
    {
      "id": "minimax-m4-pricing-20261212",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "MiniMax 中国区按量 CNY 标准价，USD 国际价和 M Plan 额度独立。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "0c3fe7c75ed23c9fd1912dc6829135cbc02a2e4eb7629e0f694fad91320dfffa",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md"
    },
    {
      "id": "minimax-m4-plan-20261212",
      "url": "https://platform.minimax.cn/docs/m-plan/other-tools.md",
      "kind": "official-doc",
      "scope": "国内 M Plan 明列 M4、Anthropic 兼容端点及工具配置示例。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "817eafd48c96eb6c731eadf6cea49f28907c9e8985a6bf4d1ab00115cd702468",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/other-tools.md"
    },
    {
      "id": "minimax-faq-20261226",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "国内 M4 高速版仅限按量付费。M2.5、M2.7 系列于 11 月 18 日停止按量服务，套餐旧 ID 自 10 月 19 日起转发至 M3.1 Flash。Music-2.5 和 Music-2.5+ 已下线，music-2.6 和 music-cover 仍向历史付费用户提供服务。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md"
    },
    {
      "id": "minimax-table-20261226",
      "url": "https://platform.minimax.cn/docs/guides/text-models-matrix.md",
      "kind": "official-doc",
      "scope": "国内模型对比表列出 M4 高速版及 Internal 的输入模态、1M 窗口、默认 128K 和最大 256K 输出、强制思考和采样限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "507c9c71e2f3326ee738a30c4c4a33fb908b0608aa3d83a3dad7c3601f1315a5",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/text-models-matrix.md"
    },
    {
      "id": "minimax-anthropic-20261226",
      "url": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "kind": "official-doc",
      "scope": "国内 Anthropic SDK 支持表明列 1000000 窗口、adaptive 思考、五档 effort 和工具选择限制。Internal 多轮必须原样回传加密签名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0ef9c3fa71aa29eebed969f69c0019de36f6e23952b989427adff207029f83c0",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md"
    },
    {
      "id": "minimax-messages-20261226",
      "url": "https://platform.minimaxi.com/docs/api-reference/text-chat-anthropic.md",
      "kind": "official-doc",
      "scope": "国内 Messages 接口请求枚举、思考计入输出预算、工具定义和 tool_choice 仅支持 auto。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ec12e348b7f8df213cf403f70cc684b0a6124077d10e18fbee390ce9a70735d4",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-chat-anthropic.md"
    },
    {
      "id": "minimax-price-20261226",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "国内官方按量价格。M4 高速版每百万 token 输入 10 元、输出 40 元、缓存读 0.60 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a3c45572fee4accfb7d24a0a919a30a498215c1f97195a6f7bc8a13aa1ef6f71",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md"
    },
    {
      "id": "minimax-t2a-20261226",
      "url": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "kind": "official-doc",
      "scope": "国内同步语音合成 HTTP 请求模型、文本上限、音频格式与采样率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "contentSha256": "cb1f1b87a855a3295873d231cca207e2e565f0b7ffdd587acf921cd9cb31b1b4"
    },
    {
      "id": "minimax-billing-20261226",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "国内按量价格表，按字符、图片和歌曲分项。语音每万计费字符 HD 3.50 元、Turbo 2 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md",
      "contentSha256": "a3c45572fee4accfb7d24a0a919a30a498215c1f97195a6f7bc8a13aa1ef6f71"
    },
    {
      "id": "minimax-voices-20261226",
      "url": "https://platform.minimax.cn/docs/faq/system-voice-id.md",
      "kind": "official-doc",
      "scope": "原音色入口转至语音管理，默认普通话音色 female-shaonv 在公开系统列表中。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/speech-voice-management.md#system-voice-list",
      "contentSha256": "b7cd625b7f0dec6df435920cd7b80097b6b253f25f27dca10f539907a5907536"
    },
    {
      "id": "minimax-availability-20261226",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "语音与图片精确型号，以及 2026-08-20 起音乐 API 对历史付费用户的限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md",
      "contentSha256": "3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04"
    },
    {
      "id": "minimax-music-20261226",
      "url": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8a26666efc10d1573b66c3614f7b741af4e02f856790beddb66fbb1855182177",
      "scope": "付费音乐模型的账号限制、提示词与歌词上限。"
    },
    {
      "id": "minimax-video-20261226",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8cd5db8ef7e6020b15d4e226c35fe434cdb263417423e847293296b731d65419",
      "scope": "Hailuo 文生视频时长和分辨率的对应关系。"
    },
    {
      "id": "minimax-i2v-20261226",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a91bc090b661aba81d178d9a15a3207326813a89c94cfe2a8b0f564ab791cc8c",
      "scope": "Hailuo 图生视频分辨率与时长的对应关系，02 额外支持 512P。"
    },
    {
      "id": "mm-list-v151",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "原厂现行与历史型号，区分已下线、兼容保留和音乐仅存量账号开放。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04"
    },
    {
      "id": "mm-fees-v151",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "国内按量视频根据分辨率、时长和生成方式分别计费。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a3c45572fee4accfb7d24a0a919a30a498215c1f97195a6f7bc8a13aa1ef6f71"
    },
    {
      "id": "mm-i2v-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "kind": "official-doc",
      "scope": "图生视频的版本、时长、分辨率与异步请求。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a91bc090b661aba81d178d9a15a3207326813a89c94cfe2a8b0f564ab791cc8c"
    },
    {
      "id": "mm-t2v-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "kind": "official-doc",
      "scope": "文生视频及运镜型号的时长和分辨率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8cd5db8ef7e6020b15d4e226c35fe434cdb263417423e847293296b731d65419"
    },
    {
      "id": "mm-s2v-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md",
      "kind": "official-doc",
      "scope": "主体参考视频的单一主体与异步任务。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "85bfb3e118de35b0985155311fda71998d2d32f3460cb127d1e73ca2190cf64a"
    },
    {
      "id": "mm-h3-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "kind": "official-doc",
      "scope": "V2 视频创建合同中 H3 与 H3 Max 的输入、时长和分辨率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4e6121264785953b73696264a0409687638328b40ae48638c36c04c8915204ca"
    },
    {
      "id": "mm-cover-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md",
      "kind": "official-doc",
      "scope": "翻唱参考音频的大小、时长和支持格式。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "52cfcc2276f67b66c7000d7839dcb935f7f1f2b86914ce6fca7412c02c1d31a1"
    },
    {
      "id": "mm-music-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "kind": "official-doc",
      "scope": "Music 2.6 歌词与纯音乐模式，付费账号存量限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8a26666efc10d1573b66c3614f7b741af4e02f856790beddb66fbb1855182177"
    },
    {
      "id": "mm-t2i-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "kind": "official-doc",
      "scope": "文生图旧版 01 的提示词限制与 Live 画风选项。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7cec01bd1cae63cf9b5aedc18308691e11ef7f54f22b09b0c7d4d1209ca0c2e3"
    },
    {
      "id": "mm-i2i-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/image-generation-i2i.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/image-generation-i2i.md",
      "kind": "official-doc",
      "scope": "图生图与主体参考。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b30a3f57e866852a81e0469ee226fbfc0b5d65303e479ac80eb6c5cbad0fe387"
    },
    {
      "id": "mm-sub-v151",
      "url": "https://platform.minimax.cn/docs/m-plan/intro.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/intro.md",
      "kind": "official-doc",
      "scope": "M Plan 各档位的模型类别与周额度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd25accc3180a1e146c12b1a5cfb71c9dd76fc852076604220a8d143537c1bd9"
    },
    {
      "id": "mm-legacy-v151",
      "url": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "kind": "official-doc",
      "scope": "旧 Token Plan 的续费和权益保留规则，未公布旧媒体 ID 的逐日额度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "bd75fd8162dc582faa6aee464fa030f3e26f1bdc96b9940650192e70940dec28"
    },
    {
      "id": "mm-tools-v151",
      "url": "https://platform.minimax.cn/docs/m-plan/other-tools.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/other-tools.md",
      "kind": "official-doc",
      "scope": "M4 订阅调用 ID 和始终思考要求。所列 512K 是客户端配置示例。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "817eafd48c96eb6c731eadf6cea49f28907c9e8985a6bf4d1ab00115cd702468"
    },
    {
      "id": "mm-faq-v151",
      "url": "https://platform.minimax.cn/docs/m-plan/faq.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/faq.md",
      "kind": "official-doc",
      "scope": "订阅与按量密钥不同，额度扣减和支持范围按账号区分。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0acd651bd53058737e326987f2c310a2be14196094adc6c58070d1e8ed92c618"
    },
    {
      "id": "mm-speech-v151",
      "url": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "kind": "official-doc",
      "scope": "同步语音公开模型枚举，只证明原厂接口，不独立证明某套餐可调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cb1f1b87a855a3295873d231cca207e2e565f0b7ffdd587acf921cd9cb31b1b4"
    },
    {
      "id": "mm-text01-v151",
      "url": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "resolvedUrl": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "kind": "official-repository",
      "scope": "原厂权重卡区分训练上下文 100 万和权重推理最长 400 万，未确认旧 API 实际输出上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a8b735fbc0545b042e4e676c79a5bc4aa98cbd06ea0ef55d93e41370c8290f12"
    },
    {
      "id": "mm-errors-v152",
      "url": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/errors/api.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "scope": "官方 CLI 在配额错误及 2061 模型权限错误下显示按请求路径区分的旧套餐提示。语音及 image-01 为 Plus 起，Hailuo 2.3 系列为 Max 起。此处没有每日额度。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/errors/api.ts",
      "contentSha256": "3063074c20c7fabf5b338d17031013f2251b9a55494e590becfc4e5e80dbfa8c"
    },
    {
      "id": "cli-img-v152",
      "url": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/image/generate.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "scope": "旧图片命令将 image-01 和 image-01-live 送到同一接口，并将 H3 分开处理。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/image/generate.ts",
      "contentSha256": "00e75331390aff1c7adc3d8e7f070a7275466d8e6b369052fa35e1b1cd2486e7"
    },
    {
      "id": "cli-vcmd-v152",
      "url": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/video/generate.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "scope": "视频命令区分标准版和 Fast，后者需要输入图像，不能直接文生视频。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/video/generate.ts",
      "contentSha256": "1f0dd114446604854c25736ac93a72ae220c3852798345d3b7ae5564c7725277"
    },
    {
      "id": "cli-scmd-v152",
      "url": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/speech/synthesize.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "scope": "语音合成命令使用 speech-2.8-hd 为默认值并处理 T2A 格式，单次长度以 OpenAPI 的严格上限为准。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/commands/speech/synthesize.ts",
      "contentSha256": "a62e475ca2e6a97b6bf3f897c853eb317c0be06e62166e6fc504177cabbfe1ef"
    },
    {
      "id": "cli-quota-v152",
      "url": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/output/quota-table.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "scope": "额度面板会区分某个模型在当前订阅不可用的情况，不能由 SDK 接受型号推定额度。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/95de8fee916b1f1ae1d96069b31b9d7be05ed391/src/output/quota-table.ts",
      "contentSha256": "0d15cf07ffe5cabe6b8661e681ee54c92ba551b3dadef57589e461abfd2f2fa2"
    },
    {
      "id": "mm-speech-v152",
      "url": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "国内同步 T2A 的枚举包含两款 2.8 型号，文本必须少于 10000 字符，按本地支持范围收窄格式。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "contentSha256": "cb1f1b87a855a3295873d231cca207e2e565f0b7ffdd587acf921cd9cb31b1b4"
    },
    {
      "id": "mm-img-v152",
      "url": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "旧图像生成接口接受两个 01 标识，提示词最多 1500 字符。Live 专属风格与普通版本分开。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "contentSha256": "7cec01bd1cae63cf9b5aedc18308691e11ef7f54f22b09b0c7d4d1209ca0c2e3"
    },
    {
      "id": "mm-i2v-v152",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "两款 Hailuo 2.3 的图生视频请求参数。时长与分辨率有组合限制。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "contentSha256": "a91bc090b661aba81d178d9a15a3207326813a89c94cfe2a8b0f564ab791cc8c"
    },
    {
      "id": "mm-t2v-v152",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "文生视频支持 Hailuo 2.3，未列 Fast。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "contentSha256": "8cd5db8ef7e6020b15d4e226c35fe434cdb263417423e847293296b731d65419"
    },
    {
      "id": "mm-legacy-v152",
      "url": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "旧 Token Plan 续费权益保留规则与升级到新 M Plan 后的权益区别。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "contentSha256": "bd75fd8162dc582faa6aee464fa030f3e26f1bdc96b9940650192e70940dec28"
    },
    {
      "id": "mm-sub-v152",
      "url": "https://platform.minimax.cn/docs/m-plan/intro.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "当前 M Plan 列出的语音、H3 图片和视频权益。不能凭此认定原来的音乐或视频型号对新用户开放。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/intro.md",
      "contentSha256": "bd25accc3180a1e146c12b1a5cfb71c9dd76fc852076604220a8d143537c1bd9"
    },
    {
      "id": "mm-music-v152",
      "url": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "音乐生成的原厂付费用户限制和请求结构，不提供现行订阅权益表。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "contentSha256": "8a26666efc10d1573b66c3614f7b741af4e02f856790beddb66fbb1855182177"
    },
    {
      "id": "mm-public-models-v152",
      "url": "https://api.minimaxi.com/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "旧媒体域名的 /v1/models 未认证返回 HTTP 401。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.minimaxi.com/v1/models"
    },
    {
      "id": "mm-cloud-models-v152",
      "url": "https://api.minimax.cn/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "新域名的 /v1/models 未认证返回 HTTP 401，未读取实际订阅名单。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.minimax.cn/v1/models"
    },
    {
      "id": "mm-old-cli-v154",
      "url": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/README.md",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/README.md",
      "kind": "official-repository",
      "scope": "旧版官方 CLI 的 Token Plan 使用说明和国内主机地址。仅说明当时的工具接入方式。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "3cc6be01c44cc87dbfbae3e608ebea33f95eb95ce0a34a1001392c36a86e9fec"
    },
    {
      "id": "mm-old-quota-v154",
      "url": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/errors/api.ts",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/errors/api.ts",
      "kind": "official-repository",
      "scope": "旧 CLI 针对 music_generation 的权限提示列出 Music-2.6 需要当时的 Max 或更高档。不能外推到现行订阅，也不能证明具体账号权益。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "3499a89631d51d075861da2082a3117e64359f77f72458bc23b19de76cfa45b1"
    },
    {
      "id": "mm-old-music-v154",
      "url": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/commands/music/generate.ts",
      "resolvedUrl": "https://github.com/MiniMax-AI/cli/blob/24875e0f04220480a7b146fc8db11ca7b0b278aa/src/commands/music/generate.ts",
      "kind": "official-repository",
      "scope": "旧 CLI 对 music-2.6 的模型选择、纯音乐开关和歌词输入。通过当前付费接口文档交叉确认长度限制。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "e615cf1851eca61e8eabe03b61872f6975ed5ca0618fd00a17309c9e2af2207c"
    },
    {
      "id": "mm-image-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/image-generation-t2i.md",
      "contentSha256": "7cec01bd1cae63cf9b5aedc18308691e11ef7f54f22b09b0c7d4d1209ca0c2e3"
    },
    {
      "id": "mm-facts-v157",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "中国大陆现行模型、历史接口和停止服务说明。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md",
      "contentSha256": "3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04"
    },
    {
      "id": "mm-pricing-v157",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "中国大陆按量模型价目，独立记录按量档位、人民币及计费单位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md",
      "contentSha256": "a3c45572fee4accfb7d24a0a919a30a498215c1f97195a6f7bc8a13aa1ef6f71"
    },
    {
      "id": "mm-oldplan-v157",
      "url": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "kind": "official-doc",
      "scope": "旧 Token Plan 续费及历史权益。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/token-plan-notice.md",
      "contentSha256": "bd75fd8162dc582faa6aee464fa030f3e26f1bdc96b9940650192e70940dec28"
    },
    {
      "id": "mm-h3-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "contentSha256": "4e6121264785953b73696264a0409687638328b40ae48638c36c04c8915204ca"
    },
    {
      "id": "mm-i2v-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-i2v.md",
      "contentSha256": "a91bc090b661aba81d178d9a15a3207326813a89c94cfe2a8b0f564ab791cc8c"
    },
    {
      "id": "mm-matrix-v157",
      "url": "https://platform.minimax.cn/docs/guides/text-models-matrix.md",
      "kind": "official-doc",
      "scope": "中国大陆语言模型的逐型号模态、请求协议、默认输出、窗口、思考与采样。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/text-models-matrix.md",
      "contentSha256": "507c9c71e2f3326ee738a30c4c4a33fb908b0608aa3d83a3dad7c3601f1315a5"
    },
    {
      "id": "mm-plan-v157",
      "url": "https://platform.minimax.cn/docs/m-plan/faq.md",
      "kind": "official-doc",
      "scope": "中国大陆 M Plan 模型权限与按套餐扣减。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/faq.md",
      "contentSha256": "0acd651bd53058737e326987f2c310a2be14196094adc6c58070d1e8ed92c618"
    },
    {
      "id": "mm-music-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-generation.md",
      "contentSha256": "8a26666efc10d1573b66c3614f7b741af4e02f856790beddb66fbb1855182177"
    },
    {
      "id": "mm-cover-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/music-cover-preprocess.md",
      "contentSha256": "52cfcc2276f67b66c7000d7839dcb935f7f1f2b86914ce6fca7412c02c1d31a1"
    },
    {
      "id": "mm-s2v-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-s2v.md",
      "contentSha256": "85bfb3e118de35b0985155311fda71998d2d32f3460cb127d1e73ca2190cf64a"
    },
    {
      "id": "mm-speech-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/speech-t2a-http.md",
      "contentSha256": "cb1f1b87a855a3295873d231cca207e2e565f0b7ffdd587acf921cd9cb31b1b4"
    },
    {
      "id": "mm-t2v-v157",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "kind": "official-doc",
      "scope": "中国大陆按量原生接口的请求 ID、支持功能与参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-t2v.md",
      "contentSha256": "8cd5db8ef7e6020b15d4e226c35fe434cdb263417423e847293296b731d65419"
    },
    {
      "id": "mm-text01-weights-v157",
      "url": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "kind": "official-doc",
      "scope": "核对公开权重的精确身份与上下文，独立于托管合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "contentSha256": "0111e4f4c2756b59d571d8dcf9b32211d2cf47a0f707bcc221752122ca8457b4"
    },
    {
      "id": "mm-messages-contract-v158",
      "url": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/text-anthropic-api.md",
      "kind": "official-doc",
      "scope": "原厂 Anthropic Messages 的逐模型参数表和工具选择。tool_choice 仅支持 auto，作用于使用此兼容协议的 M4。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "0ef9c3fa71aa29eebed969f69c0019de36f6e23952b989427adff207029f83c0"
    },
    {
      "id": "mm-plan-budget-v158",
      "url": "https://platform.minimax.cn/docs/m-plan/other-tools.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/m-plan/other-tools.md",
      "kind": "official-doc",
      "scope": "国内 M Plan 官方 Oh My Pi 配置的 M4 最大输出预算 131072，示例使用 api.minimax.cn/anthropic 与订阅专用凭据。该值作为客户端规划值，不代表每种配额与端点的硬限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "817eafd48c96eb6c731eadf6cea49f28907c9e8985a6bf4d1ab00115cd702468"
    },
    {
      "id": "mm-model-lifecycle-v158",
      "url": "https://platform.minimax.cn/docs/faq/models.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/faq/models.md",
      "kind": "official-doc",
      "scope": "已下线区列出 MiniMax M2.1、M2、M2.5、M2.7。M2.5 与 M2.7 的旧 M Plan 请求名另有转发说明，按量生命周期不能外推给第三方套餐。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3b2f92a2be0c9d758acfcd5df2c399d5d1eb3debfbe80a5917a1de0ad2e80f04"
    },
    {
      "id": "mm-adaptive-mode-v158",
      "url": "https://platform.minimax.cn/docs/guides/text-models-matrix.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/text-models-matrix.md",
      "kind": "official-doc",
      "scope": "现行 M4 两款、M3.1 Flash 和内部型号只支持 adaptive。M4 与高速版思考强制开启。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "507c9c71e2f3326ee738a30c4c4a33fb908b0608aa3d83a3dad7c3601f1315a5"
    },
    {
      "id": "mm-text01-chat-v158",
      "url": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "resolvedUrl": "https://huggingface.co/MiniMaxAI/MiniMax-Text-01",
      "kind": "official-doc",
      "scope": "原厂 MiniMax-Text-01 权重卡以 apply_chat_template 和 generate 演示文本对话，并区分 100 万训练上下文与 400 万权重推理扩展。仅核对权重能力，当前托管接口的限额与状态未知。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b1cd904833d2e951361d8c73e0b739683c1540ff7d6b5765ee4de58a2c705516"
    },
    {
      "id": "mm-m25-weights-v159",
      "url": "https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/MiniMaxAI/MiniMax-M2.5/raw/main/README.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "MiniMax-M2.5 原厂权重说明中的推理、工具调用能力。",
      "checkedAt": "2026-12-26",
      "contentSha256": "5beeeeabe5ce0b077b647b2aded823688db437f4c80248a9fa031014d5f31f5c"
    },
    {
      "id": "mm-video-v163",
      "url": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/video-generation-v2-create.md",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "国内视频 V2 的 H3 Highspeed 和 Lite 支持 480P 或 768P，时长 4 至 15 秒。四款 H3 使用多模态 content 和独立的 V2 请求协议。"
    },
    {
      "id": "mm-h3-image-v164",
      "url": "https://platform.minimax.cn/docs/guides/image-generation",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/image-generation",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "国内 H3 Image 标准版的精确名称、文生图和图片编辑各自的请求路径。兼容接入仅声明文生图。"
    },
    {
      "id": "mm-h3-image-price-v164",
      "url": "https://platform.minimax.cn/docs/pricing/overview",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "国内计价表分别列出标准版和高速版，核对两者是独立型号。共享规格中不登记价格。"
    },
    {
      "id": "mm-h3-image-edits-v165",
      "url": "https://platform.minimax.cn/docs/api-reference/image-generation-h3-edits",
      "resolvedUrl": "https://platform.minimax.cn/docs/api-reference/image-generation-h3-edits",
      "kind": "official-doc",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched",
      "scope": "国内标准版图片编辑的精确型号、请求路径、文字指令与参考图数量。仅描述原厂接口。"
    },
    {
      "id": "mm-h3-image-guide-v165",
      "url": "https://platform.minimax.cn/docs/guides/image-generation",
      "resolvedUrl": "https://platform.minimax.cn/docs/guides/image-generation",
      "kind": "official-doc",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched",
      "scope": "国内 H3 Image 支持文生图和基于参考图编辑，暂不支持蒙版局部编辑和透明背景。"
    },
    {
      "id": "mm-h3-fees-20261228",
      "url": "https://platform.minimax.cn/docs/pricing/overview.md",
      "resolvedUrl": "https://platform.minimax.cn/docs/pricing/overview.md",
      "kind": "official-doc",
      "scope": "国内标准版 MiniMax-H3 视频按分辨率及输入素材计费，MiniMax-H3-Image 按文本输入、图片输入与图片输出 Token 计费。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    }
  ]
}
```
<!-- source-metadata:end -->
