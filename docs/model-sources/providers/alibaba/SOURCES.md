# 阿里云百炼 / Qwen / Wan / HappyHorse：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### qwen-models

- 入口：[qwen-models](https://help.aliyun.com/zh/model-studio/models)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`alibaba 官方入口；具体地域与接入面待该页面逐字段确认`。
### qwen-pricing

- 入口：[qwen-pricing](https://help.aliyun.com/zh/model-studio/model-pricing)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`阿里云百炼多地域价格页；本轮填值采用北京 CNY`。
### qwen-omni

- 入口：[qwen-omni](https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`百炼 Omni Flash 非实时 Chat Completions/Responses；文本输出`。
### qwen37-max

- 入口：[qwen37-max](https://help.aliyun.com/zh/model-studio/qwen3-7-max)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`百炼 Qwen3.7 Max；规格为正式版，北京 CNY 原价`。
### qwen-token-plan

- 入口：[qwen-token-plan](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`百炼个人 Token Plan；北京专用订阅接入`。
### qwen-coding

- 入口：[qwen-coding](https://help.aliyun.com/zh/model-studio/coding-plan)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`百炼旧 Coding Plan；与个人 Token Plan 分开`。
### glm53-alibaba

- 入口：[glm53-alibaba](https://www.alibabacloud.com/help/en/model-studio/glm-5-3)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`阿里云国际托管 GLM-5.3；不作为智谱直连价证据`。

### bailian-function-calling

- 入口：[bailian-function-calling](https://help.aliyun.com/zh/model-studio/qwen-function-calling)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 Function Calling 指南的支持模型清单；清单按系列列出、不分地域，地域差异以型号页为准。

### bailian-qwen-max-caps

- 入口：[bailian-qwen-max-caps](https://help.aliyun.com/zh/model-studio/qwen-max)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 qwen-max 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡（国际）不支持。

### bailian-qwen-plus-caps

- 入口：[bailian-qwen-plus-caps](https://help.aliyun.com/zh/model-studio/qwen-plus)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 qwen-plus 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚、中国香港不支持。

### bailian-qwen3-vl-plus-caps

- 入口：[bailian-qwen3-vl-plus-caps](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 qwen3-vl-plus 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚、中国香港不支持。

### bailian-qwen3-vl-flash-caps

- 入口：[bailian-qwen3-vl-flash-caps](https://help.aliyun.com/zh/model-studio/qwen3-vl-flash)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 qwen3-vl-flash 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚不支持。

### bailian-glm-4-7-caps

- 入口：[bailian-glm-4-7-caps](https://help.aliyun.com/zh/model-studio/glm-4-7)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼托管 glm-4.7 型号页模型能力表；不作为智谱直连证据。

### bailian-coding-plan-tools

- 入口：[bailian-coding-plan-tools](https://help.aliyun.com/zh/model-studio/coding-plan)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：百炼 Coding Plan 概述；2026-10-05 只核对支持模型名单与适用的编程工具。

## 已知边界与核验说明

Qwen3.7 Max 官网给出 1000000 上下文、131072 最大输出和北京 12/36 元价格，且明确纯文本。已合并两条冲突规格，并同步 API/Token Plan 输出值。Qwen Omni 是多模态输入、文本输出；图片价格按张。套餐支持名单单独引用 Token Plan 文档，不能由原厂型号存在推断套餐开放。

2026-10-05 工具调用核对：以上 `bailian-function-calling`、`bailian-qwen-max-caps`、`bailian-qwen-plus-caps`、`bailian-qwen3-vl-plus-caps`、`bailian-qwen3-vl-flash-caps`、`bailian-glm-4-7-caps`、`bailian-coding-plan-tools` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-11-01 语音识别核对

百炼文档 curl 可直接取到正文。只核对语音识别的模型 ID、接口形态、格式与计价，未进行账号调用。

### bailian-asr-realtime

- 入口：[bailian-asr-realtime](https://help.aliyun.com/zh/model-studio/real-time-speech-recognition)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/real-time-speech-recognition-user-guide。
- 适用范围：百炼实时语音识别用户指南；模型与地域列表、Fun-ASR-Realtime 音频格式。

### bailian-fun-asr-websocket

- 入口：[bailian-fun-asr-websocket](https://help.aliyun.com/zh/model-studio/fun-asr-realtime-websocket-api)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/fun-asr-realtime-websocket-api。
- 适用范围：Fun-ASR-Realtime WebSocket 接入指南；接口地址、鉴权头与交互流程。

### bailian-fun-asr-sdk

- 入口：[bailian-fun-asr-sdk](https://help.aliyun.com/zh/model-studio/fun-asr-realtime-python-sdk)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/fun-asr-realtime-python-sdk。
- 适用范围：Fun-ASR-Realtime 请求参数；采样率、音频格式与 language_hints（只取第一个值、不设置时自动识别）。

### bailian-asr-pricing

- 入口：[bailian-asr-pricing](https://help.aliyun.com/zh/model-studio/model-pricing)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/model-pricing。
- 适用范围：百炼模型价格页的语音识别段；Fun-ASR 与 Paraformer 按输入音频秒数计费，本轮只取北京 CNY。

### bailian-paraformer-file

- 入口：[bailian-paraformer-file](https://help.aliyun.com/zh/model-studio/paraformer-recorded-speech-recognition-restful-api)。
- 读取日期：2026-11-01；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/paraformer-recorded-speech-recognition-restful-api。
- 适用范围：Paraformer 录音文件识别 RESTful API；异步任务、只接受公网可访问的音频 URL。

## 2026-11-16 Qwen4 新型号核对

正式 `qwen4-max` 已列入按量 API 与 Token Plan；北京 API 标准价为 CNY 10/30 每百万 tokens。官网给出总窗口 1000000，非思考最大输入 991808、最大输出 131072；思考最大输入 983616、最大输出 262144。规格输入取跨模式较小值 983616，接入输出保守取 131072；这些是本仓保守设置，不把非思考上限称为思考上限。默认启用思考，档位 low/high/xhigh、默认 high；两模式采样默认值不同，本批不固定采样值。`preserve_thinking` 默认开启，回放及真实调用仍须客户端协议与账号验证。

预览版 `qwen4-max-preview` 仅供 Token Plan，别名 `qwen4.0-max-preview`；预览期从 2026-11-11 10:00 至 2026-11-25 24:00（UTC+8），结束后下线。它有独立的 1M/393216 输出合同，low/medium/xhigh、默认 xhigh，不能当作正式版别名或按量模型。此次保留公告，不新增这条短期静态接入，也不把正式版参数覆盖到预览版。未做收费调用；本批不重新核验其他存量条目。

### qwen4-max-20261116

- 入口：[qwen4-max-20261116](https://help.aliyun.com/zh/model-studio/qwen4-max)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/qwen4-max。
- 适用范围：百炼正式 Qwen4-Max；北京 API 精确限制、模态、协议、默认推理和 CNY 标准价。

### qwen4-preview-20261116

- 入口：[qwen4-preview-20261116](https://help.aliyun.com/zh/model-studio/qwen4-max-preview)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/qwen4-max-preview。
- 适用范围：百炼 Token Plan 专属短期预览；身份、预览期限、独立窗口与输出/推理合同。

### qwen-token-plan-20261116

- 入口：[qwen-token-plan-20261116](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://help.aliyun.com/zh/model-studio/token-plan-personal-overview。
- 适用范围：百炼个人 Token Plan 当前支持 qwen4-max 与 qwen4-max-preview；不证明按量价格等同套餐额度。

## 2026-12-12 增量核查

### qwen4-a3b-20261212

- 入口：[qwen4-a3b-20261212](https://help.aliyun.com/zh/model-studio/qwen4-35b-a3b)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://help.aliyun.com/zh/model-studio/qwen4-35b-a3b。
- 适用范围：百炼精确模型代码、能力、各模式输入输出限制与各地区按量价，预置采用北京。

### qwen4-a3b-thinking-20261212

- 入口：[qwen4-a3b-thinking-20261212](https://help.aliyun.com/zh/model-studio/deep-thinking)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://help.aliyun.com/zh/model-studio/deep-thinking。
- 适用范围：Qwen4-35B-A3B 默认开启的混合思考模式与 OpenAI 兼容请求。

### qwen-preview-redirect-20261212

- 入口：[qwen-preview-redirect-20261212](https://help.aliyun.com/zh/model-studio/token-plan-product-updates)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://help.aliyun.com/zh/model-studio/token-plan-product-updates。
- 适用范围：百炼 Token Plan 产品更新记录，2026-11-25 10:00（UTC+8）结束预览、旧 ID 转发与正式计价。

## 2026-12-26 增量核查

### qwen-terms-20261226

[官网原文](https://help.aliyun.com/zh/model-studio/token-plan-product-updates)（`fetched`）。百炼 Token Plan 个人版及团队版上线记录。12 月 4 日增加 GLM-5.4，12 月 15 日增加 DeepSeek-V4.1-Flash-1214，12 月 17 日增加 Qwen4-35B-A3B。

### qwen-plan-20261226

[官网原文](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview)（`fetched`）。北京个人版订阅权益表分别列出三款模型的精确 ID、推理、视觉理解和文本生成。个人版权益按 Credits 抵扣，DeepSeek 另有限时空闲折扣。

### qwen-ds-20261226

[官网原文](https://help.aliyun.com/zh/model-studio/deepseek-v4-1-flash-1214)（`unreadable`）。尝试查找 DeepSeek 1214 规格的入口返回 404 错误正文，不用作参数依据。

## 2026-12-26 存量型号和套餐复核

价格取北京在线按量原价。套餐以各自型号表和 FAQ 为准，Token Plan 个人版与团队版分别核对。原厂能力、接口支持与本仓自动路由资格分开记录。正式停服和未来公告分别处理。

### ali-model-pricing-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/model-pricing)。北京按量原价与阶梯规则。K 为 1000，按请求全部输入决定整单价格，按张、按秒和按 token 的单位分别处理。

### ali-model-depreciation-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/model-depreciation)。区分已下线清单和预告日期。只按精确 ID 和适用地域处理，不把按量 API 的公告直接套用到套餐。

### ali-voice-cloning-user-guide-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/voice-cloning-user-guide)。CosyVoice 音色复刻用途、音频格式、最短连续人声和推荐时长。

### ali-voice-clone-design-http-api-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api)。音色复刻的专用路径、地域与 voice-enrollment 请求，区别本地服务键和上游模型名。

### ali-text-embedding-synchronous-api-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/text-embedding-synchronous-api)。文本向量同步接口表。核对北京输入长度和维度，单条文本与批次条数分开。

### ali-embedding-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/embedding)。文本向量化说明。核对北京单条输入长度与定价，和同步 API 参考的差异保留待核。

### ali-rerank-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/rerank)。重排序请求的单文档、总输入和文档条数限制。

### ali-coding-plan-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/coding-plan)。旧 Coding Plan 当前明确列出的模型及图片输入边界。

### ali-coding-plan-faq-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/coding-plan-faq)。旧 Coding Plan 的独立上下文与思考上限，未用思考预算替代单次输出。

### ali-token-plan-personal-overview-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview)。Token Plan 个人版当前可选模型及能力列。

### ali-token-plan-team-overview-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/token-plan-team-overview)。Token Plan 团队版当前可选模型及能力列，未将团队专属权限外推到个人版。

### ali-qwen-max-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-max)。qwen-max 型号页。总窗口 32768，单次输出上限 8192。最大输入 30720，实际输出受剩余窗口约束。

### ali-qwen-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-plus)。qwen-plus 型号页。总窗口 1000000，单次输出上限 32768。非思考与思考的输入上限分别为 997952、995904，思维链上限 81920。

### ali-qwen3-5-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-5-plus)。qwen3.5-plus 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 81920。按量接口公告的停服日为 2027-01-19，旧套餐另查。[ali-model-depreciation-20261226](#ali-model-depreciation-20261226)

### ali-qwen3-6-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-6-plus)。qwen3.6-plus 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 81920。

### ali-qwen3-6-flash-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-6-flash)。qwen3.6-flash 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 131072。北京按量基础价每百万 token 输入 1.2 元，输出 7.2 元。超过 256000 输入后为 4.8/28.8 元。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)

### ali-qwen3-7-max-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-7-max)。qwen3.7-max 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 12 元，输出 36 元。

### ali-qwen3-7-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-7-plus)。qwen3.7-plus 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。共享规格和北京按量输出从 65536 上调，保留两种套餐的既有 65536 规划预算。北京按量基础价每百万 token 输入 2 元，输出 8 元。超过 256000 输入后为 6/24 元。两档隐式缓存命中分别为 0.4、1.2 元，不与显式缓存合并。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)

### ali-qwen3-8-max-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-8-max)。qwen3.8-max 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 12 元，输出 36 元。

### ali-qwen3-8-flash-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-8-flash)。qwen3.8-flash 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 0.8 元，输出 2.7 元。

### ali-qwen-long-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-long)。qwen-long 型号页。总窗口 10000000，单次输出上限 8192。最大输入 10000000，实际输出受剩余窗口约束。此前单次输出 32768 已改为 8192。北京按量基础价每百万 token 输入 0.5 元，输出 2 元。

### ali-qwen3-vl-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus)。qwen3-vl-plus 型号页。总窗口 262144，单次输出上限 32768。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。北京支持图文和视频输入、函数调用和结构化输出，不支持联网搜索。北京按量基础价每百万 token 输入 1 元，输出 10 元。按输入 32000、128000、256000 三档，整单适用 1/10、1.5/15、3/30 元，输出含思考和回答。计费表未说明超过 256000 输入的处理方式。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)

### ali-qwen3-5-27b-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-5-27b)。qwen3.5-27b 型号页。总窗口 262144，单次输出上限 65536。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。共享规格按明文窗口修正，V2 的独立输入上限采用两种模式的较小值。

### ali-qwen3-5-35b-a3b-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-5-35b-a3b)。qwen3.5-35b-a3b 型号页。总窗口 262144，单次输出上限 65536。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。共享规格按明文窗口修正，V2 的独立输入上限采用两种模式的较小值。

### ali-qwen-mt-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-mt-plus)。qwen-mt-plus 型号页。文本翻译支持 92 种语言。总窗口 16384，输入和输出各自上限为 8192。北京按量每百万 token 输入 1.8 元，输出 5.4 元。工具、结构化输出和缓存均不支持。增量流式行为待核。

### ali-qwen3-8-omni-flash-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash)。qwen3.8-omni-flash 型号页。非实时模型支持文本、图像、音视频输入，输出文本。1M 窗口按十进制记 1000000，非思考、思考的输入上限为 991808、983616，最大输出 131072。

### ali-qwen3-rerank-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-rerank)。qwen3-rerank 型号页。每次请求总量上限 120000，对应本仓的窗口字段。该值按查询长度乘文档数再加各文档长度之和计算。模型目录另列 30000，不能按单篇 120000 使用。查询与单篇文档各限 4000，最多 500 篇。北京每百万输入 token 为 0.5 元。

### ali-qwen3-7-text-rerank-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-7-text-rerank)。qwen3.7-text-rerank 型号页。北京每百万输入 token 为 0.5 元。型号页列出 32768 目录窗口，API 文档另列每篇 30000、最多 500 篇及建议总量 120000。保留各数字的独立含义，不补通用聊天预算。[ali-rerank-20261226](#ali-rerank-20261226)

### ali-qwen3-7-text-embedding-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding)。qwen3.7-text-embedding 型号页。北京同步文本向量输入每百万 token 为 0.5 元。型号页列最大输入 131072，同步接口按每条文本最多 128000、每次 20 条处理。[ali-text-embedding-synchronous-api-20261226](#ali-text-embedding-synchronous-api-20261226)

### ali-qwen3-7-text-embedding-flash-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding-flash)。qwen3.7-text-embedding-flash 型号页。北京同步文本向量输入每百万 token 为 0.125 元。型号页列最大输入 131072，同步接口按每条文本最多 128000、每次 20 条处理。[ali-text-embedding-synchronous-api-20261226](#ali-text-embedding-synchronous-api-20261226)

### ali-text-embedding-v3-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/text-embedding-v3)。text-embedding-v3 型号页。北京同步文本向量输入每百万 token 为 0.5 元。向量指南列单条上限 8192。总价表另有免费额度用尽后不可调用的提示，未取得停服公告，保留按量入口并单独标记可用性待核。[ali-model-pricing-20261226](#ali-model-pricing-20261226)

### ali-text-embedding-v4-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/text-embedding-v4)。text-embedding-v4 型号页。北京同步文本向量输入每百万 token 为 0.5 元。同步 API 参考列 8192，另一个向量指南列 33000，保留较小的 8192，未把该值作为所有接口共同上限。[ali-embedding-20261226](#ali-embedding-20261226)

### ali-cosyvoice-v2-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/cosyvoice-v2)。cosyvoice-v2 型号页。语音合成模型。音色、输出格式与实际可用权限尚待核实。

### ali-wan2-7-image-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-7-image)。wan2.7-image 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-wan2-7-image-pro-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-7-image-pro)。wan2.7-image-pro 型号页。图像生成模型，北京按量原价每张 0.5 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-wan2-6-t2i-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-6-t2i)。wan2.6-t2i 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-wan2-2-t2i-flash-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-2-t2i-flash)。wan2.2-t2i-flash 型号页。图像生成模型，北京按量原价每张 0.14 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-wan2-2-t2i-plus-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-2-t2i-plus)。wan2.2-t2i-plus 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-qwen-image-2-0-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-image-2-0)。qwen-image-2.0 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-qwen-image-2-0-pro-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-image-2-0-pro)。qwen-image-2.0-pro 型号页。图像生成模型，北京按量原价每张 0.5 元。未核对所有可选尺寸、任务路径和账号权限。

### ali-qwen-image-3-0-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-image-3-0)。qwen-image-3.0 型号页。支持图像生成。北京按量输入每张 0.02 元，1K 和 2K 输出均为每张 0.18 元。

### ali-qwen-image-3-0-pro-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-image-3-0-pro)。qwen-image-3.0-pro 型号页。支持图像生成。北京按量输入每张 0.02 元，1K 和 2K 输出分别为每张 0.25 元和 0.5 元。

### ali-wan3-0-video-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan3-0-video)。wan3.0-video 型号页。支持文本、图片、视频、音频输入及视频生成，分辨率 480P、720P、1080P，最长 30 秒。标准版帧率值未单独核实。

### ali-wan3-0-video-prime-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan3-0-video-prime)。wan3.0-video-prime 型号页。支持文本、图片、视频、音频输入及视频生成，分辨率 480P、720P、1080P，最长 30 秒。Prime 列明帧率 30 fps。

### ali-wan2-6-t2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/wan2-6-t2v)。wan2.6-t2v 型号页。文生视频，原厂支持最高 15 秒。本仓保留 10 秒的较小任务预算。北京按量生成 720P 和 1080P 分别为每秒 0.6 元和 1 元。

### ali-happyhorse-1-0-t2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-0-t2v)。happyhorse-1.0-t2v 型号页。文生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。

### ali-happyhorse-1-0-i2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-0-i2v)。happyhorse-1.0-i2v 型号页。图生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。

### ali-happyhorse-1-0-r2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-0-r2v)。happyhorse-1.0-r2v 型号页。参考生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。

### ali-happyhorse-1-1-t2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-1-t2v)。happyhorse-1.1-t2v 型号页。文生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。

### ali-happyhorse-1-1-i2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-1-i2v)。happyhorse-1.1-i2v 型号页。图生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。

### ali-happyhorse-1-1-r2v-20261226

[官方文档](https://help.aliyun.com/zh/model-studio/happyhorse-1-1-r2v)。happyhorse-1.1-r2v 型号页。参考生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。

## 2026-12-26 旧记录逐项复核

按量下线和套餐授权按各自公告处理。开源模型只核对官方模型卡与本仓精确匹配名，不以族名补写输出预算。

### ali-coding-plan-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/coding-plan.md)（`fetched`）。旧 Coding Plan 当前支持清单，包括精确版本要求。历史用户的账户权限单独核验。

### ali-coding-plan-faq-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/coding-plan-faq.md)（`fetched`）。旧 Coding Plan 各型号上下文与思维链表，未列型号不推定限制。

### ali-faq-review-20261226

[官方原文](https://help.aliyun.com/zh/simple-application-server/use-cases/openclaw-faq.md)（`fetched`）。阿里云轻量应用服务器 OpenClaw 部署指南的 Coding Plan 配置示例，只能作为历史接入线索。

### ali-model-235-review-20261226

[官方原文](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md)（`fetched`）。Qwen 官方 235B-A22B-Instruct-2507 模型卡，精确仓库名与原生上下文。可选扩展上下文不作为默认值。

### ali-model-480-review-20261226

[官方原文](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md)（`fetched`）。Qwen 官方 Coder-480B-A35B-Instruct 模型卡，精确仓库名与原生上下文。示例输出参数不作为上限。

### ali-model-depreciation-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/model-depreciation.md)（`fetched`）。中国区模型下线机制、按量 API 历史退役日期和别名转发范围。仅明确覆盖套餐的公告可用于判定套餐停服。

### ali-model-pricing-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/model-pricing.md)（`fetched`）。百炼在线按量价表与支持型号。未列明的型号不据此推定停服或免费。

### ali-newly-released-models-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/newly-released-models.md)（`fetched`）。百炼历史上架记录，区分完整版本名、仓库短名和模型家族。未确认任何旧套餐的当前可用性。

### ali-qwen-coder-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/qwen-coder.md)（`fetched`）。百炼代码能力说明。系列介绍不证明 OpenRouter 免费路由的具体身份和额度。

### ali-qwen3-8-max-prime-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/qwen3-8-max-prime.md)（`shell`）。直访候选型号页取得通用页面壳，缺少正文。

### ali-token-plan-personal-overview-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md)（`fetched`）。百炼个人 Token Plan 套餐当前支持清单。

### ali-token-plan-team-overview-review-20261226

[官方原文](https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md)（`fetched`）。百炼团队 Token Plan 套餐当前支持清单。

## 2026-12-26 目录与源码复核（批次 152）

旧 Coding Plan 的公开目录与套餐表相互印证。Qwen Code 种子仅用于解释历史客户端配置。托管 Max Prime 只确认既有 OpenRouter 绑定，不用于其他型号或套餐。

### v152-ali-c-list

[官方来源](https://coding.dashscope.aliyuncs.com/v1/models)（`fetched`）。北京地域旧 Coding Plan 的模型目录。两次独立 GET 均返回同一完整响应，共 6 条，hasMore 为 false。目录不披露具体账号的剩余额度。

### v152-ali-coding-plan

[官方来源](https://help.aliyun.com/zh/model-studio/coding-plan.md)（`fetched`）。当前套餐表明确限定精确版本，六个名称与本次 API 目录逐项一致。

### v152-ali-discontinued

[官方来源](https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/vscode-ide-companion/src/webview/utils/discontinuedModel.ts)（`fetched`）。Qwen Code 停用检测只针对 qwen-oauth 免费层，不用于判定 Coding Plan 的退役日期。

### v152-ali-general

[官方来源](https://dashscope.aliyuncs.com/compatible-mode/v1/models)（`unreadable`）。通用兼容端点的目录查询返回 HTTP 401，未取得账号型号与参数。

### v152-ali-model-depreciation

[官方来源](https://help.aliyun.com/zh/model-studio/model-depreciation.md)（`fetched`）。已下线型号和下线机制，区分中国区按量 API 及明确涵盖的订阅套餐。

### v152-ali-model-list-text-generation

[官方来源](https://help.aliyun.com/zh/model-studio/model-list-text-generation.md)（`fetched`）。百炼文本模型目录，区分正式版与别名、历史代码模型及翻译系列。

### v152-ali-p-list

[官方来源](https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/models)（`unreadable`）。Token Plan 兼容端点的目录查询返回 HTTP 401，未取得账号模型列表。

### v152-ali-preset

[官方来源](https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/core/src/providers/presets/alibaba-coding-plan.ts)（`fetched`）。Qwen Code 官方源文件保留 10 项历史模型与本地窗口，启用服务端发现。其静态窗口仅证明客户端配置，不能覆盖现行套餐清单。

### v152-ali-qwen-coder

[官方来源](https://help.aliyun.com/zh/model-studio/qwen-coder.md)（`fetched`）。代码能力指南以 qwen3-coder-flash 为示例，不能确证历史免费路由的后端或上限。

### v152-ali-qwen-mt-plus

[官方来源](https://help.aliyun.com/zh/model-studio/qwen-mt-plus.md)（`fetched`）。翻译型号 qwen-mt-plus 的独立接口和限制，不能证明 qwen3-max-trans 的配置。

### v152-ali-qwen-mt-uni

[官方来源](https://help.aliyun.com/zh/model-studio/qwen-mt-uni.md)（`fetched`）。全模态翻译模型的独立名称与使用范围，不证明旧翻译短名。

### v152-ali-qwen3-8-max

[官方来源](https://help.aliyun.com/zh/model-studio/qwen3-8-max.md)（`fetched`）。百炼 Qwen3.8 Max 本体的原厂文档，与托管 Prime 合同分离。

### v152-ali-qwen3-coder-flash

[官方来源](https://help.aliyun.com/zh/model-studio/qwen3-coder-flash.md)（`fetched`）。Coder Flash 的独立 API 型号，仅用来排除同系列名称误配。

### v152-ali-token-plan-faq

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-faq.md)（`fetched`）。套餐常见问题和版本差异，不作为旧 Coding Plan 的合同依据。

### v152-ali-token-plan-personal-overview

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md)（`fetched`）。个人版订阅的精确型号清单。

### v152-ali-token-plan-product-updates

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-product-updates.md)（`fetched`）。Token Plan 历史变更，未找到 GLM-4.7 的套餐授权与限额声明。

### v152-ali-token-plan-team-overview

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md)（`fetched`）。团队版订阅的精确型号清单。

### v152-openr-prime

[官方来源](https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints)（`fetched`）。OpenRouter 唯一公开的 Alibaba 托管端点，核对完整 slug、推理能力、窗口、独立输入输出和工具选择规则。不得外推到百炼直连。

## 2026-12-26 批次 154 核查

### qwen-beijing-plan-v154

[官方来源](https://github.com/QwenLM/qwen-code/blob/a552df899828ad57a89e4e173ec74c4929031067/packages/core/src/providers/presets/alibaba-token-plan.ts)（`fetched`）。北京 Token Plan 早期静态模板列出的是 glm-5，不能从中推导 glm-4.7 的访问权限或窗口。

### qwen-plan-split-v154

[官方来源](https://github.com/QwenLM/qwen-code/blob/e625c9b5a5c953072b897dc65a6af995831bc5b0/packages/harness/core/src/provider/presets/presets.ts)（`fetched`）。Qwen Code 为百炼 Coding Plan 和 Token Plan 维护独立预设。glm-4.7 的 202752 仅出现在 Coding Plan 表。

## 2026-12-26 批次 155 复核

Qwen Code 官方扩展固定提交的页面在 `github.com` 返回 HTTP 200，摘要按提交中的源文件字节计算。复读三份套餐文档、套餐更新公告与[模型下线机制](#v152-ali-model-depreciation)，最终域名均为 `help.aliyun.com`，HTTP 200。北京 [Token Plan 目录](#v152-ali-p-list)匿名访问仍返回 HTTP 401。按量主线表列出 `glm-4.7` 的下线记录，套餐必须在公告中明确涵盖，不能直接沿用该日期。

本仓[01764d4](https://github.com/desirecore/config-center/commit/01764d447debc5f11db07026e4a70a586213e236)最初的 Token Plan 配置未含该 ID。[00e148a](https://github.com/desirecore/config-center/commit/00e148af8ee45e0013e63a5052193bd873981437)将同名文件改指 Coding Plan 的 `coding.dashscope.aliyuncs.com` 后加入 `glm-4.7`。[66113b0](https://github.com/desirecore/config-center/commit/66113b06cf64026d9bd563eb3a26fe26fb54a468)恢复 Token Plan 域名时保留了该条和 200000 / 128000 的预算。[92e0d46](https://github.com/desirecore/config-center/commit/92e0d4651a9f7ce61208e342e1f3ac88e2c7e3e0)按智谱资料把输出改为 131072。上述历史能说明数值来源，不能证明北京 Token Plan 的权限或上限。结合下方完整支持清单及调用校验要求，纠正跨套餐遗留项，不认定该套餐曾正式提供该型号或有独立停服日期。

### ali-plan-validation-v155

[官方资料](https://help.aliyun.com/zh/model-studio/token-plan-faq.md) · `fetched`。套餐 FAQ 指向个人版、团队版的完整清单，并要求调用前检查精确 ID 与版本。型号不在支持列表可触发 404。三类接入的密钥和端点分别生效。

### ali-plan-personal-v155

[官方资料](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md) · `fetched`。北京 Token Plan 个人版支持表中的 GLM 型号为 glm-5.2、glm-5.3、glm-5.4。

### ali-plan-team-v155

[官方资料](https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md) · `fetched`。北京 Token Plan 团队版支持表中的 GLM 型号为 glm-5、glm-5.1、glm-5.2、glm-5.3、glm-5.4。

### ali-extension-split-v155

[官方资料](https://github.com/QwenLM/qwen-code/blob/22cae555b44cb9eb885a920eb4319a9de2c16f60/packages/vscode-ide-companion/src/services/subscriptionPlanDefinitions.ts#L88-L171) · `fetched`。Qwen Code 官方扩展于 2026-05-26 将 Token Plan 与 Coding Plan 区分为两张模型表。glm-4.7 仅见于当时的 Coding Plan。Token Plan 表被明确绑定到北京套餐端点。

### ali-ocr-model-v157

[官方文档](https://help.aliyun.com/zh/model-studio/qwenvl-ocr) · 2026-12-26 · `fetched`。北京通用按量 qwen-vl-ocr、总窗口 38192、输入 30000、审批后最大输出 8192、能力和每百万 token 费率。

### ali-ocr-usage-v157

[官方文档](https://help.aliyun.com/zh/model-studio/qwen-vl-ocr) · 2026-12-26 · `fetched`。OpenAI 兼容对话 API 接受图片与文本提示。默认 max_tokens 为 4096，最高 8192 需申请。原生 ocr_options 不适用于兼容接口。

### ali-beijing-base-v157

[官方文档](https://help.aliyun.com/zh/model-studio/base-url) · 2026-12-26 · `fetched`。北京按量旧共享域名 dashscope.aliyuncs.com 仍可使用，与工作空间专属域名分开。

## 2026-12-26 批次 158 来源补录

### ali-chat-modes-v158

[官方正文](https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions) · 2026-12-26 · `fetched`。OpenAI Chat 接口逐系列列出采样默认和 reasoning_effort 的有效档位及兼容映射。本文用于核验北京按量；不以整份普通 API 参数表证明独立套餐限额。

### ali-template-plan-v158

[官方正文](https://help.aliyun.com/zh/model-studio/openclaw) · 2026-12-26 · `fetched`。官方 OpenClaw 示例分别列 Token Plan 个人与团队版、旧 Coding Plan。示例走 Anthropic 兼容接口，窗口与输出配置是客户端预算，不代表 OpenAI 兼容入口硬限。

### ali-coding-list-v158

[官方正文](https://coding.dashscope.aliyuncs.com/v1/models) · 2026-12-26 · `fetched`。旧 Coding Plan 公开枚举的六个现行精确 ID。只能确认该接口返回的身份，无法确认账号权限、窗口与输出。

### ali-embedding-api-v158

[官方正文](https://help.aliyun.com/zh/model-studio/embedding) · 2026-12-26 · `fetched`。北京同步文本向量输入计费及每条上限 128000 和单批 20 条，独立于 qwen3.7-text-embedding 模型卡的 131072。

### ali-retire-scope-v158

[官方正文](https://help.aliyun.com/zh/model-studio/model-depreciation) · 2026-12-26 · `fetched`。按量停服公告只有明确涵盖 Coding Plan 或 Token Plan 才扩展到订阅。计划 1 月 19 日停止 qwen3.5-plus 原厂按量服务，未声明旧套餐退场。

## 2026-12-26 批次 159 来源复核

### ali-qc-token-openai-v159

[官方来源](https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-token-plan.ts) · 2026-12-26 · `fetched`。官方 Qwen Code 固定提交，北京 Token Plan OpenAI 兼容预设含各精确 ID 的 contextWindowSize、推理档位、默认档和模式开关。contextWindowSize 是同入口的客户端配置，未公布 server max_tokens 硬限。

### ali-qc-coding-openai-v159

[官方来源](https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-coding-plan.ts) · 2026-12-26 · `fetched`。官方 Qwen Code 旧 Coding Plan OpenAI 兼容预设。仅用于核对对应精确 ID 的客户端预算与开关，服务端上限及当前范围独立核对。

### ali-token-effort-v159

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-faq) · 2026-12-26 · `fetched`。个人 Token Plan FAQ 明列 Qwen3.8 Max/Flash 等混合思考型号可控制 enable_thinking 与 reasoning_effort，账号与工具权限另计。

### ali-chat-effort-v159

[官方来源](https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions) · 2026-12-26 · `fetched`。兼容 OpenAI Chat API 的 Qwen3.8 原生档位与别名映射，默认采样与模式相关。

### ali-plan-examples-v159

[官方来源](https://help.aliyun.com/zh/model-studio/opencode) · 2026-12-26 · `fetched`。OpenCode 同套餐个人版、团队版和旧 Coding Plan 的 Anthropic 兼容示例，例内 output 是工具配置，不能覆盖 OpenAI 兼容接口限制。

### ali-codex-context-v159

[官方来源](https://help.aliyun.com/zh/model-studio/codex) · 2026-12-26 · `fetched`。官方 Codex Token Plan 例使用北京域名与 Responses API。其客户端 context_window 及自动压缩预算按模型列出，不能作 Chat Completions 服务器硬限。

### ali-plan-contract-v159

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-personal-overview) · 2026-12-26 · `fetched`。北京 Token Plan 个人版模型与抵扣规则，额度按套餐 Credits 消耗。

### ali-plan-team-v159

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-team-overview) · 2026-12-26 · `fetched`。北京 Token Plan 团队版模型与抵扣规则。团队支持 GLM-5、Kimi-K2.5 与 MiniMax-M2.5，个人版是否支持须查单独目录。

### ali-coding-retain-v159

[官方来源](https://coding.dashscope.aliyuncs.com/v1/models) · 2026-12-26 · `fetched`。旧 Coding Plan 当前公开精确 ID 枚举，未给出窗口限制。

### ali-retirement-v159

[官方来源](https://help.aliyun.com/zh/model-studio/model-depreciation) · 2026-12-26 · `fetched`。Qwen3.5 Plus 2027-01-19 下线公告覆盖按量，除非公告明列 Coding Plan 或 Token Plan，不能推断订阅入口同日退场。

### ali-cosy-wire-v159

[官方来源](https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api) · 2026-12-26 · `fetched`。音色复刻 HTTP API 精确任务名 voice-enrollment，合成 target_model 单列。cosyvoice-clone 为本仓用途键。

### ali-235-card-v159

[官方来源](https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md) · 2026-12-26 · `fetched`。官方权重和页面精确 ID Qwen/Qwen3-235B-A22B-Instruct-2507，区别家族短名。

### ali-480-card-v159

[官方来源](https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md) · 2026-12-26 · `fetched`。官方权重精确 ID Qwen/Qwen3-Coder-480B-A35B-Instruct，区别家族短名。

### ali-prime-route-v159

[官方来源](https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints) · 2026-12-26 · `fetched`。聚合平台端点使用 qwen/qwen3.8-max-prime，作用范围限定精确托管匹配。

## 2026-12-26 批次 160

### ali-eos-v160

[官方原文](https://help.aliyun.com/zh/model-studio/model-depreciation) · `fetched`。北京公共池后续公告明确列出 2027-03-01 停服的指定模型。地域限制、停止新购和正式停服各按原文。

## 2026-12-27 视频生成

### ali-happywan-v163

[官方来源](https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference) · 2026-12-27 · `fetched`。百炼北京空间域名提供 HappyWan 标准版和优速版，旧公共域名不能调用。两款均支持 2 至 45 秒或自动时长，只有优速版可选 4K 和 HDR。

### ali-wan27-t2v-v163

[官方来源](https://help.aliyun.com/zh/model-studio/text-to-video-api-reference) · 2026-12-27 · `fetched`。北京按量接口的万相 2.7 文生视频支持 720P 和 1080P，时长 2 至 15 秒。异步提交和任务查询可继续使用旧域名。

### ali-plan-video-v163

[官方来源](https://help.aliyun.com/zh/model-studio/token-plan-video-generation) · 2026-12-27 · `fetched`。中国内地 Token Plan 需使用套餐专属视频端点和套餐凭据。复核范围限当前视频清单、提交与查询路径，不推断账号权限。

### ali-beijing-fees-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/model-pricing) · 2026-12-28 · `fetched`。华北 2（北京）实时按量与 Batch 价格。万相 2.7 按成功生成图片数计费，万相 3.0 与 HappyWan 标准版按输入和成功输出的视频总秒数计费。

### ali-embedding-fees-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding) · 2026-12-28 · `fetched`。北京单模型价格表中同步文本输入和 Batch File 的不同价格。

### ali-flash-fees-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/qwen3-8-flash) · 2026-12-28 · `fetched`。北京 3.8 Flash 的隐式缓存命中、显式缓存命中和创建价格。

### ali-max-fees-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/qwen3-8-max) · 2026-12-28 · `fetched`。北京 3.8 Max 隐式和显式命中价格不同，显式创建与 Batch File 单独计价。

### ali-four-fees-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/qwen4-max) · 2026-12-28 · `fetched`。北京 Qwen4 Max 的标准输入输出和 Batch File 价格。

### ali-four-ttl-20261228

[官方原文](https://help.aliyun.com/zh/model-studio/explicit-cache-qwen4) · 2026-12-28 · `fetched`。Qwen4 可选择 5 分钟或 1 小时有效期。该页仅列约数，北京精确缓存价格仍待确认。

## 2026-12-28 批次 167 文本决策

默认使用北京体验域名。生产环境请替换为 https://{WorkspaceId}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1，使用所属业务空间的 API Key。原 DashScope 连接和凭据不变。 仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### bailian-decision-api

[官方入口](https://help.aliyun.com/zh/model-studio/decision-model-api) · `fetched`。百炼决策模型的上游 ID、System One 请求路径、题型和单次题数上限。

### bailian-decision-price

[官方入口](https://help.aliyun.com/zh/model-studio/decision-model-stable) · `fetched`。北京地域决策模型的最大输入、上下文和每百万输入 token 标准价。

### bailian-decision-regions

[官方入口](https://help.aliyun.com/zh/model-studio/regions) · `fetched`。北京体验域名与业务空间专属域名的使用边界，旧版 DashScope 域名不承接该新特性。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "qwen-models",
      "url": "https://help.aliyun.com/zh/model-studio/models",
      "kind": "official-doc",
      "scope": "alibaba 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "7cc566ed4c74de59c8541e2433fc64865d7bc18f7159dca8342adbe93dd4b043",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/models"
    },
    {
      "id": "qwen-pricing",
      "url": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "kind": "official-doc",
      "scope": "阿里云百炼多地域价格页；本轮填值采用北京 CNY",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "108d8d56626e60f4e41b56be421161b9203714dd001d5e026941bbf6d0a83778",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-pricing"
    },
    {
      "id": "qwen-omni",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash",
      "kind": "official-doc",
      "scope": "百炼 Omni Flash 非实时 Chat Completions/Responses；文本输出",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "9d8699565c08178ff4bd274a6a12db1512be49f1b337d7909a5f4ecde08ce4cf",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash"
    },
    {
      "id": "qwen37-max",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-max",
      "kind": "official-doc",
      "scope": "百炼 Qwen3.7 Max；规格为正式版，北京 CNY 原价",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "684c403bacce3df61f1236d5a767ffa23c33dcfd592cb74fdb7bcab8d6470bb0",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-max"
    },
    {
      "id": "qwen-token-plan",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "kind": "official-doc",
      "scope": "百炼个人 Token Plan；北京专用订阅接入",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "a052621a333141bb5ad398947ac7faabe2ea29cf02e4abfbfbdf338e682250f0",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview"
    },
    {
      "id": "qwen-coding",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan",
      "kind": "official-doc",
      "scope": "百炼旧 Coding Plan；与个人 Token Plan 分开",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "0b562dca023c551b9befc04a8afa14b8ab4d2d549ba5c34e34413c6f5ccd910d",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan"
    },
    {
      "id": "glm53-alibaba",
      "url": "https://www.alibabacloud.com/help/en/model-studio/glm-5-3",
      "kind": "official-doc",
      "scope": "阿里云国际托管 GLM-5.3；不作为智谱直连价证据",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "10220b6d17ba456d7370f05953dff5fd9ee701d09a59002e87623221f15d3792",
      "resolvedUrl": "https://www.alibabacloud.com/help/en/model-studio/glm-5-3"
    },
    {
      "id": "bailian-function-calling",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-function-calling",
      "kind": "official-doc",
      "scope": "百炼 Function Calling 指南的支持模型清单；清单按系列列出、不分地域，地域差异以型号页为准",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "eaa582b988cb485c01f2f76ca307c5874a1115fc4313be1aa009f44bc3aa17fd",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-function-calling"
    },
    {
      "id": "bailian-qwen-max-caps",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-max",
      "kind": "official-doc",
      "scope": "百炼 qwen-max 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡（国际）不支持",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "a447759fba7a97afd75b9465cf45f7a8d90dfb26176bdc26c53a685688a0b857",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-max"
    },
    {
      "id": "bailian-qwen-plus-caps",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-plus",
      "kind": "official-doc",
      "scope": "百炼 qwen-plus 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚、中国香港不支持",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "cc82b2d5846d87b1745a628cdcf6613cb80c9e54a51dd1694515c7d35d64db1b",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-plus"
    },
    {
      "id": "bailian-qwen3-vl-plus-caps",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-vl-plus",
      "kind": "official-doc",
      "scope": "百炼 qwen3-vl-plus 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚、中国香港不支持",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "193ff38139e8f7cf99fae00b67c8b5876c1c0df68011ae8fa0030e24d777d830",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-vl-plus"
    },
    {
      "id": "bailian-qwen3-vl-flash-caps",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-vl-flash",
      "kind": "official-doc",
      "scope": "百炼 qwen3-vl-flash 型号页模型能力表；华北 2（北京）支持 Function Calling，新加坡、法兰克福、弗吉尼亚不支持",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "657d5c0c935568ad9153f3bd32ecc498de389cc2bb7614f9aa4dcc03f3a9777d",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-vl-flash"
    },
    {
      "id": "bailian-glm-4-7-caps",
      "url": "https://help.aliyun.com/zh/model-studio/glm-4-7",
      "kind": "official-doc",
      "scope": "百炼托管 glm-4.7 型号页模型能力表；不作为智谱直连证据",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "b34aa5913f4a963f8580193b441af15baf6157d6f4a564263b26641d0f6765a9",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/glm-4-7"
    },
    {
      "id": "bailian-coding-plan-tools",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan",
      "kind": "official-doc",
      "scope": "百炼 Coding Plan 概述；2026-10-05 只核对支持模型名单与适用的编程工具",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "21bb14508f06ea365a249f572b652e6424dcc2055d3e49c55b4af2448d3fcec8",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan"
    },
    {
      "id": "bailian-asr-realtime",
      "url": "https://help.aliyun.com/zh/model-studio/real-time-speech-recognition",
      "kind": "official-doc",
      "scope": "百炼实时语音识别用户指南；模型与地域列表、Fun-ASR-Realtime 音频格式",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "3d606d4f0361071bf757461d4f635a810fb93b7aeec35765b1b6a485b1987796",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/real-time-speech-recognition-user-guide"
    },
    {
      "id": "bailian-fun-asr-websocket",
      "url": "https://help.aliyun.com/zh/model-studio/fun-asr-realtime-websocket-api",
      "kind": "official-doc",
      "scope": "Fun-ASR-Realtime WebSocket 接入指南；接口地址、鉴权头与交互流程",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "412d5aa5858aee8b83b8da08a0c852e22abc153e74cfc4d720a29c88e1a49fb2",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/fun-asr-realtime-websocket-api"
    },
    {
      "id": "bailian-fun-asr-sdk",
      "url": "https://help.aliyun.com/zh/model-studio/fun-asr-realtime-python-sdk",
      "kind": "official-doc",
      "scope": "Fun-ASR-Realtime 请求参数；采样率、音频格式与 language_hints（只取第一个值、不设置时自动识别）",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "d51db448e490360fae4a1c1adb3c19957716e483d49ab0dfcfcc8ca3013adcbe",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/fun-asr-realtime-python-sdk"
    },
    {
      "id": "bailian-asr-pricing",
      "url": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "kind": "official-doc",
      "scope": "百炼模型价格页的语音识别段；Fun-ASR 与 Paraformer 按输入音频秒数计费，本轮只取北京 CNY",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "e0e5cdd162a303791035b629854b9962d24e70cbd1bd5f86c555953041ecc66e",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-pricing"
    },
    {
      "id": "bailian-paraformer-file",
      "url": "https://help.aliyun.com/zh/model-studio/paraformer-recorded-speech-recognition-restful-api",
      "kind": "official-doc",
      "scope": "Paraformer 录音文件识别 RESTful API；异步任务、只接受公网可访问的音频 URL",
      "retrieval": "fetched",
      "checkedAt": "2026-11-01",
      "contentSha256": "2a6007559deff1db97314b2914df8a3703413583f24222bf8c47f622385dea9c",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/paraformer-recorded-speech-recognition-restful-api"
    },
    {
      "id": "qwen4-max-20261116",
      "url": "https://help.aliyun.com/zh/model-studio/qwen4-max",
      "kind": "official-doc",
      "scope": "百炼正式 Qwen4-Max；北京 API 精确限制、模态、协议、默认推理和 CNY 标准价",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "48b17188828ae9fec28dc9056ae813b0b7c3528fde9ce1c4471e0198e128409b",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen4-max"
    },
    {
      "id": "qwen4-preview-20261116",
      "url": "https://help.aliyun.com/zh/model-studio/qwen4-max-preview",
      "kind": "official-doc",
      "scope": "百炼 Token Plan 专属短期预览；身份、预览期限、独立窗口与输出/推理合同",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "eedbdd09990fed05007098052ab6c84f0ed00160ac91aac50a845096856806ce",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen4-max-preview"
    },
    {
      "id": "qwen-token-plan-20261116",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "kind": "official-doc",
      "scope": "百炼个人 Token Plan 当前支持 qwen4-max 与 qwen4-max-preview；不证明按量价格等同套餐额度",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "6522eeab6739c962622d25d0c6104dc725e3a1c6d4891fbb4f75e46a940ebd34",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview"
    },
    {
      "id": "qwen4-a3b-20261212",
      "url": "https://help.aliyun.com/zh/model-studio/qwen4-35b-a3b",
      "kind": "official-doc",
      "scope": "百炼精确模型代码、能力、各模式输入输出限制与各地区按量价，预置采用北京。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "68dc9d62f7c8b89cfe6bcfd4dfeb5b97a2ae3a6b3f5bda923562f29fc1c85aaf",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen4-35b-a3b"
    },
    {
      "id": "qwen4-a3b-thinking-20261212",
      "url": "https://help.aliyun.com/zh/model-studio/deep-thinking",
      "kind": "official-doc",
      "scope": "Qwen4-35B-A3B 默认开启的混合思考模式与 OpenAI 兼容请求。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "a09622aecc1b5257676f8f16ac670da6dae432f1ef891075925f7e1f44438025",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/deep-thinking"
    },
    {
      "id": "qwen-preview-redirect-20261212",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates",
      "kind": "official-doc",
      "scope": "百炼 Token Plan 产品更新记录，2026-11-25 10:00（UTC+8）结束预览、旧 ID 转发与正式计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "a4fdce6538085b57c71b078085b100df70edf082401ddc4ff6add28d9f30b386",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates"
    },
    {
      "id": "qwen-terms-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates",
      "kind": "official-doc",
      "scope": "百炼 Token Plan 个人版及团队版上线记录。12 月 4 日增加 GLM-5.4，12 月 15 日增加 DeepSeek-V4.1-Flash-1214，12 月 17 日增加 Qwen4-35B-A3B。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2bf15405a6df9db1fab6d4110fc5e5dcb78f9ed7a377f4da3c5b6adb138dc87d",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates"
    },
    {
      "id": "qwen-plan-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "kind": "official-doc",
      "scope": "北京个人版订阅权益表分别列出三款模型的精确 ID、推理、视觉理解和文本生成。个人版权益按 Credits 抵扣，DeepSeek 另有限时空闲折扣。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "81827f713f0db2fb99b074834048103e3b71948e1ce0e1b2c0bc03236164bf6a",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview"
    },
    {
      "id": "qwen-ds-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/deepseek-v4-1-flash-1214",
      "kind": "official-doc",
      "scope": "尝试查找 DeepSeek 1214 规格的入口返回 404 错误正文，不用作参数依据。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "contentSha256": null,
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/deepseek-v4-1-flash-1214"
    },
    {
      "id": "ali-model-pricing-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "kind": "official-doc",
      "scope": "北京按量原价与阶梯规则。K 为 1000，按请求全部输入决定整单价格，按张、按秒和按 token 的单位分别处理。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f7756afee769615d028b437fb7e24e0c3ec73f3cdcf9caf1d6576d4b9d34e8ab"
    },
    {
      "id": "ali-model-depreciation-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "kind": "official-doc",
      "scope": "区分已下线清单和预告日期。只按精确 ID 和适用地域处理，不把按量 API 的公告直接套用到套餐。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2b77cbc10819ab83f5adb87d45c298279fe031f1d14f334cf3ad6694e7b6e154"
    },
    {
      "id": "ali-voice-cloning-user-guide-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/voice-cloning-user-guide",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/voice-cloning-user-guide",
      "kind": "official-doc",
      "scope": "CosyVoice 音色复刻用途、音频格式、最短连续人声和推荐时长。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8d6939ea39a14ac5ac21afc04231ae1d553f9441babc38ae053aa65e6649082f"
    },
    {
      "id": "ali-voice-clone-design-http-api-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api",
      "kind": "official-doc",
      "scope": "音色复刻的专用路径、地域与 voice-enrollment 请求，区别本地服务键和上游模型名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3ae6b1f2a87fabac5025e2df76e8420f7bffca5cf7b9c09240b8c7d46ccd2b79"
    },
    {
      "id": "ali-text-embedding-synchronous-api-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/text-embedding-synchronous-api",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/text-embedding-synchronous-api",
      "kind": "official-doc",
      "scope": "文本向量同步接口表。核对北京输入长度和维度，单条文本与批次条数分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a0a87ad4753767a62b263b982c3bc3698520f06ae12aedbfca2c9dd3585bc35e"
    },
    {
      "id": "ali-embedding-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/embedding",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/embedding",
      "kind": "official-doc",
      "scope": "文本向量化说明。核对北京单条输入长度与定价，和同步 API 参考的差异保留待核。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4c39fb6b4593e5288fb00c464efe4035402fd0a6af6796cb240b80ba42dbf5d1"
    },
    {
      "id": "ali-rerank-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/rerank",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/rerank",
      "kind": "official-doc",
      "scope": "重排序请求的单文档、总输入和文档条数限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "693ff00814f6ea8ebf60ae8a80065c633a40fd0d5274cb24ea15162febd1239a"
    },
    {
      "id": "ali-coding-plan-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan",
      "kind": "official-doc",
      "scope": "旧 Coding Plan 当前明确列出的模型及图片输入边界。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9ed268844b9074a69128112d840513d39f0adac7476485e98fb271fda0f381d5"
    },
    {
      "id": "ali-coding-plan-faq-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan-faq",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan-faq",
      "kind": "official-doc",
      "scope": "旧 Coding Plan 的独立上下文与思考上限，未用思考预算替代单次输出。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ce9b983ee5f2e672d35a02147b3294ef905e8128d27da58069950f36ef4f1906"
    },
    {
      "id": "ali-token-plan-personal-overview-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "kind": "official-doc",
      "scope": "Token Plan 个人版当前可选模型及能力列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5d8b9bc4a16edd9dc05a625cf4fe772f3224969db7bc157ecd6fcf85fcc7c86c"
    },
    {
      "id": "ali-token-plan-team-overview-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview",
      "kind": "official-doc",
      "scope": "Token Plan 团队版当前可选模型及能力列，未将团队专属权限外推到个人版。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "dfc2edc7706b4abb37c25fc26421872d4928ae389767fd491d65e5eed2e04850"
    },
    {
      "id": "ali-qwen-max-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-max",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-max",
      "kind": "official-doc",
      "scope": "qwen-max 型号页。总窗口 32768，单次输出上限 8192。最大输入 30720，实际输出受剩余窗口约束。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ccc3771f3eda9e3fe4f3e30698bfe9553931465dc58d4aba3300ab4bd2ec079f"
    },
    {
      "id": "ali-qwen-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-plus",
      "kind": "official-doc",
      "scope": "qwen-plus 型号页。总窗口 1000000，单次输出上限 32768。非思考与思考的输入上限分别为 997952、995904，思维链上限 81920。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2d9504713b44a5618f8e3f5ebfccf1a0021b05dc63eb47250ff20bae8f9c1b79"
    },
    {
      "id": "ali-qwen3-5-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-5-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-5-plus",
      "kind": "official-doc",
      "scope": "qwen3.5-plus 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 81920。按量接口公告的停服日为 2027-01-19，旧套餐另查。[ali-model-depreciation-20261226](#ali-model-depreciation-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b19476824d4ff58b14d70429fff7df12e1ddf7cd6e650bf1d1e47569eae49181"
    },
    {
      "id": "ali-qwen3-6-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-6-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-6-plus",
      "kind": "official-doc",
      "scope": "qwen3.6-plus 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 81920。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b03de6d0440737059f74fa6f00302e3fb130d12d0af4f29e94926d90d9dcc5b6"
    },
    {
      "id": "ali-qwen3-6-flash-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-6-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-6-flash",
      "kind": "official-doc",
      "scope": "qwen3.6-flash 型号页。总窗口 1000000，单次输出上限 65536。非思考与思考的输入上限分别为 991808、983616，思维链上限 131072。北京按量基础价每百万 token 输入 1.2 元，输出 7.2 元。超过 256000 输入后为 4.8/28.8 元。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "300db20916afd4b0d231c75ce71dc74a743469e7a87f1e33640721568c6901fc"
    },
    {
      "id": "ali-qwen3-7-max-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-max",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-max",
      "kind": "official-doc",
      "scope": "qwen3.7-max 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 12 元，输出 36 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8acae7ad215e86efd56ad63f2831d4077bda4598e2ccca322e5021aebf2603bd"
    },
    {
      "id": "ali-qwen3-7-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-plus",
      "kind": "official-doc",
      "scope": "qwen3.7-plus 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。共享规格和北京按量输出从 65536 上调，保留两种套餐的既有 65536 规划预算。北京按量基础价每百万 token 输入 2 元，输出 8 元。超过 256000 输入后为 6/24 元。两档隐式缓存命中分别为 0.4、1.2 元，不与显式缓存合并。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5f78c04b391c6e91ee49e8bd2c2caee65b3cee1c5f4953b9bf28d9f1cf0daa46"
    },
    {
      "id": "ali-qwen3-8-max-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-max",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-max",
      "kind": "official-doc",
      "scope": "qwen3.8-max 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 12 元，输出 36 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "aea40577200539a614afcac9855d119b94dbd0483164f54095406a4844ee226e"
    },
    {
      "id": "ali-qwen3-8-flash-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-flash",
      "kind": "official-doc",
      "scope": "qwen3.8-flash 型号页。总窗口 1000000，单次输出上限 131072。非思考与思考的输入上限分别为 991808、983616，思维链上限 262144。北京按量基础价每百万 token 输入 0.8 元，输出 2.7 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "749aeda3524995a0d2dac679e6d2282e552f185adf6c8ea47c6db2dde8481d48"
    },
    {
      "id": "ali-qwen-long-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-long",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-long",
      "kind": "official-doc",
      "scope": "qwen-long 型号页。总窗口 10000000，单次输出上限 8192。最大输入 10000000，实际输出受剩余窗口约束。此前单次输出 32768 已改为 8192。北京按量基础价每百万 token 输入 0.5 元，输出 2 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "93b77b0be6b9c96d66483a614fe5f50bea4fdf90af2761b87d543995b0a1bb74"
    },
    {
      "id": "ali-qwen3-vl-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-vl-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-vl-plus",
      "kind": "official-doc",
      "scope": "qwen3-vl-plus 型号页。总窗口 262144，单次输出上限 32768。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。北京支持图文和视频输入、函数调用和结构化输出，不支持联网搜索。北京按量基础价每百万 token 输入 1 元，输出 10 元。按输入 32000、128000、256000 三档，整单适用 1/10、1.5/15、3/30 元，输出含思考和回答。计费表未说明超过 256000 输入的处理方式。 [ali-model-pricing-20261226](#ali-model-pricing-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2c7186bd0bcfd34b07489bb6bf9859481f0fae87bf8139a1a25bce32972eeaba"
    },
    {
      "id": "ali-qwen3-5-27b-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-5-27b",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-5-27b",
      "kind": "official-doc",
      "scope": "qwen3.5-27b 型号页。总窗口 262144，单次输出上限 65536。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。共享规格按明文窗口修正，V2 的独立输入上限采用两种模式的较小值。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "01729164dda0a2840533b574cf9448dc5235f570587ddb0f0b4f0346e12d88d8"
    },
    {
      "id": "ali-qwen3-5-35b-a3b-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-5-35b-a3b",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-5-35b-a3b",
      "kind": "official-doc",
      "scope": "qwen3.5-35b-a3b 型号页。总窗口 262144，单次输出上限 65536。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。共享规格按明文窗口修正，V2 的独立输入上限采用两种模式的较小值。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "01a114d6fb1adf2d2b039a2a6880a73969c069ce8b1ba4bbddf0a2d55c136c59"
    },
    {
      "id": "ali-qwen-mt-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-mt-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-mt-plus",
      "kind": "official-doc",
      "scope": "qwen-mt-plus 型号页。文本翻译支持 92 种语言。总窗口 16384，输入和输出各自上限为 8192。北京按量每百万 token 输入 1.8 元，输出 5.4 元。工具、结构化输出和缓存均不支持。增量流式行为待核。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "52402a6d2b139481ab180c3f9c121fece05e7b4e28bc4def4b85181a4577b8b4"
    },
    {
      "id": "ali-qwen3-8-omni-flash-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-omni-flash",
      "kind": "official-doc",
      "scope": "qwen3.8-omni-flash 型号页。非实时模型支持文本、图像、音视频输入，输出文本。1M 窗口按十进制记 1000000，非思考、思考的输入上限为 991808、983616，最大输出 131072。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4da102567d010467994bda6c8f01eae0fbdcfdb41a5f98b731fa0fc7108e5a5d"
    },
    {
      "id": "ali-qwen3-rerank-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-rerank",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-rerank",
      "kind": "official-doc",
      "scope": "qwen3-rerank 型号页。每次请求总量上限 120000，对应本仓的窗口字段。该值按查询长度乘文档数再加各文档长度之和计算。模型目录另列 30000，不能按单篇 120000 使用。查询与单篇文档各限 4000，最多 500 篇。北京每百万输入 token 为 0.5 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "679a28f231c1c32dec7474e27208f918465b96c22bb25f1a9696041a038c09fb"
    },
    {
      "id": "ali-qwen3-7-text-rerank-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-rerank",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-rerank",
      "kind": "official-doc",
      "scope": "qwen3.7-text-rerank 型号页。北京每百万输入 token 为 0.5 元。型号页列出 32768 目录窗口，API 文档另列每篇 30000、最多 500 篇及建议总量 120000。保留各数字的独立含义，不补通用聊天预算。[ali-rerank-20261226](#ali-rerank-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9d626e360aa9ba45a0cadb76673f51209efeec4d2743c333d38c36293f9c889e"
    },
    {
      "id": "ali-qwen3-7-text-embedding-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding",
      "kind": "official-doc",
      "scope": "qwen3.7-text-embedding 型号页。北京同步文本向量输入每百万 token 为 0.5 元。型号页列最大输入 131072，同步接口按每条文本最多 128000、每次 20 条处理。[ali-text-embedding-synchronous-api-20261226](#ali-text-embedding-synchronous-api-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "73c1bbb5c03e1780f9ff347a9370e9fceced748c977e799ccabc23bc66cb6b61"
    },
    {
      "id": "ali-qwen3-7-text-embedding-flash-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding-flash",
      "kind": "official-doc",
      "scope": "qwen3.7-text-embedding-flash 型号页。北京同步文本向量输入每百万 token 为 0.125 元。型号页列最大输入 131072，同步接口按每条文本最多 128000、每次 20 条处理。[ali-text-embedding-synchronous-api-20261226](#ali-text-embedding-synchronous-api-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "fe900d04c7f0236f78f8c190ab543bd68d2bcc22cf5cc4938acac3462e78a3ab"
    },
    {
      "id": "ali-text-embedding-v3-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/text-embedding-v3",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/text-embedding-v3",
      "kind": "official-doc",
      "scope": "text-embedding-v3 型号页。北京同步文本向量输入每百万 token 为 0.5 元。向量指南列单条上限 8192。总价表另有免费额度用尽后不可调用的提示，未取得停服公告，保留按量入口并单独标记可用性待核。[ali-model-pricing-20261226](#ali-model-pricing-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "93b771e7b902cae65655bf529f0f42de1daa53ccfc8b9418ceb59694a35b125e"
    },
    {
      "id": "ali-text-embedding-v4-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/text-embedding-v4",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/text-embedding-v4",
      "kind": "official-doc",
      "scope": "text-embedding-v4 型号页。北京同步文本向量输入每百万 token 为 0.5 元。同步 API 参考列 8192，另一个向量指南列 33000，保留较小的 8192，未把该值作为所有接口共同上限。[ali-embedding-20261226](#ali-embedding-20261226)",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a8c7f95abb45b89e614a6df531a7f504f1c5e74e2ca305cd442bc50939b292e9"
    },
    {
      "id": "ali-cosyvoice-v2-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/cosyvoice-v2",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/cosyvoice-v2",
      "kind": "official-doc",
      "scope": "cosyvoice-v2 型号页。语音合成模型。音色、输出格式与实际可用权限尚待核实。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "988c220dfaf4135e94bfbbef72a7e557f77be3a082c711b6e2ecf8af0240c026"
    },
    {
      "id": "ali-wan2-7-image-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-7-image",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-7-image",
      "kind": "official-doc",
      "scope": "wan2.7-image 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2ed760d9d7db215064e22033c2659ca8bc593ee394c4ff82b87f4343c5c94360"
    },
    {
      "id": "ali-wan2-7-image-pro-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-7-image-pro",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-7-image-pro",
      "kind": "official-doc",
      "scope": "wan2.7-image-pro 型号页。图像生成模型，北京按量原价每张 0.5 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7866248a59bc7c67f42c8a87d4a59041106253ef9846c5e8ab7b8b14eebde4a3"
    },
    {
      "id": "ali-wan2-6-t2i-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-6-t2i",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-6-t2i",
      "kind": "official-doc",
      "scope": "wan2.6-t2i 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1758f21e404428a759427466c2d7a30b786870e1ff9b3cc1b45eec174e7f3ba0"
    },
    {
      "id": "ali-wan2-2-t2i-flash-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-2-t2i-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-2-t2i-flash",
      "kind": "official-doc",
      "scope": "wan2.2-t2i-flash 型号页。图像生成模型，北京按量原价每张 0.14 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "296252cb69d893e2f9525c451c688b5db3977d0a888fb64becdce8cc84537429"
    },
    {
      "id": "ali-wan2-2-t2i-plus-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-2-t2i-plus",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-2-t2i-plus",
      "kind": "official-doc",
      "scope": "wan2.2-t2i-plus 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "747acd3ac63cc57e767517801121c69760fe600fe1eac01010c47877e551b776"
    },
    {
      "id": "ali-qwen-image-2-0-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-image-2-0",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-image-2-0",
      "kind": "official-doc",
      "scope": "qwen-image-2.0 型号页。图像生成模型，北京按量原价每张 0.2 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "da66624a84fa9b75129990db702f724f3fccb71b59511cf8d4bf2f0aaaa5ec7d"
    },
    {
      "id": "ali-qwen-image-2-0-pro-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-image-2-0-pro",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-image-2-0-pro",
      "kind": "official-doc",
      "scope": "qwen-image-2.0-pro 型号页。图像生成模型，北京按量原价每张 0.5 元。未核对所有可选尺寸、任务路径和账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6a76b5e49008a28b42864be6364eb93b2978e3164dc781da5338f1507fc7dbad"
    },
    {
      "id": "ali-qwen-image-3-0-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-image-3-0",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-image-3-0",
      "kind": "official-doc",
      "scope": "qwen-image-3.0 型号页。支持图像生成。北京按量输入每张 0.02 元，1K 和 2K 输出均为每张 0.18 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f3e6602c8a830d86e5014dd66a12065de04341e87eaaacccafa605a5bd645e50"
    },
    {
      "id": "ali-qwen-image-3-0-pro-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-image-3-0-pro",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-image-3-0-pro",
      "kind": "official-doc",
      "scope": "qwen-image-3.0-pro 型号页。支持图像生成。北京按量输入每张 0.02 元，1K 和 2K 输出分别为每张 0.25 元和 0.5 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1ee4e486861df896430dbcff57359729c17db7365a93a2476672558eff2e04ec"
    },
    {
      "id": "ali-wan3-0-video-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan3-0-video",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan3-0-video",
      "kind": "official-doc",
      "scope": "wan3.0-video 型号页。支持文本、图片、视频、音频输入及视频生成，分辨率 480P、720P、1080P，最长 30 秒。标准版帧率值未单独核实。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6f7f86af6f5b7296a4dab01e4ec2007098db5759d1a63c6ad2a527dc777959b6"
    },
    {
      "id": "ali-wan3-0-video-prime-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan3-0-video-prime",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan3-0-video-prime",
      "kind": "official-doc",
      "scope": "wan3.0-video-prime 型号页。支持文本、图片、视频、音频输入及视频生成，分辨率 480P、720P、1080P，最长 30 秒。Prime 列明帧率 30 fps。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "807d07c2935fd61c00a5e9e80d7837367abd942ae1ee08bc816bca0f6889fd18"
    },
    {
      "id": "ali-wan2-6-t2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/wan2-6-t2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/wan2-6-t2v",
      "kind": "official-doc",
      "scope": "wan2.6-t2v 型号页。文生视频，原厂支持最高 15 秒。本仓保留 10 秒的较小任务预算。北京按量生成 720P 和 1080P 分别为每秒 0.6 元和 1 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5e84d9cece0370eceb00e5aae623636c12ffb2d0829ab33bdb1fed7f6c381b7d"
    },
    {
      "id": "ali-happyhorse-1-0-t2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-t2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-t2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.0-t2v 型号页。文生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "37d59adbfd88d3c2ef595a20fda5ab7f77b000d1aa30e743158cd2bdd4500131"
    },
    {
      "id": "ali-happyhorse-1-0-i2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-i2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-i2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.0-i2v 型号页。图生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9fcb6865b89b03929374c692dcca23805776913b38164bb9715a5bae67b30932"
    },
    {
      "id": "ali-happyhorse-1-0-r2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-r2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-0-r2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.0-r2v 型号页。参考生视频模型。北京按量 720P、1080P 每秒分别为 0.9、1.6 元。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f9fcef09cf8f5dac8e7be122134fd5e7b94ff02fa19f65e2684cdb13c2b4071d"
    },
    {
      "id": "ali-happyhorse-1-1-t2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-t2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-t2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.1-t2v 型号页。文生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ee2003c07c13c36764c53e8fe2a99dcfe3a983d925c1e3c925247b8a54d33359"
    },
    {
      "id": "ali-happyhorse-1-1-i2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-i2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-i2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.1-i2v 型号页。图生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "12d179dd2c09fd93921f061ad6e5958ad92ba4958bb44cb0a31bec6288b32032"
    },
    {
      "id": "ali-happyhorse-1-1-r2v-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-r2v",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happyhorse-1-1-r2v",
      "kind": "official-doc",
      "scope": "happyhorse-1.1-r2v 型号页。参考生视频模型。北京按量 480P、720P、1080P 每秒分别为 0.45、0.9、1.2 元，套餐另计。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "99997fcecaaaa1b6e8919983a896650aabf69603a4644866e9742511af625867"
    },
    {
      "id": "ali-coding-plan-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan.md",
      "kind": "official-doc",
      "scope": "旧 Coding Plan 当前支持清单，包括精确版本要求。历史用户的账户权限单独核验。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "2ba4ca9acc95806c88cb730f9e1b18b9e65396dab0b593b6ce08f7c440ca65ae"
    },
    {
      "id": "ali-coding-plan-faq-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan-faq.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan-faq.md",
      "kind": "official-doc",
      "scope": "旧 Coding Plan 各型号上下文与思维链表，未列型号不推定限制。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "75994a69f207f00beaf1e5350ffb5b2974567a65eaa423a12209d0486d308c36"
    },
    {
      "id": "ali-faq-review-20261226",
      "url": "https://help.aliyun.com/zh/simple-application-server/use-cases/openclaw-faq.md",
      "resolvedUrl": "https://help.aliyun.com/zh/simple-application-server/use-cases/openclaw-faq.md",
      "kind": "official-doc",
      "scope": "阿里云轻量应用服务器 OpenClaw 部署指南的 Coding Plan 配置示例，只能作为历史接入线索。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "43e86ce2355829c61960e29f2adf6d2f9e65fc220a91c9a19f790208206df1be"
    },
    {
      "id": "ali-model-235-review-20261226",
      "url": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md",
      "kind": "official-repository",
      "scope": "Qwen 官方 235B-A22B-Instruct-2507 模型卡，精确仓库名与原生上下文。可选扩展上下文不作为默认值。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "af233f6e013228859d81a2088521781d4e6a06c5960ab3b7ceee6466f550b5f6"
    },
    {
      "id": "ali-model-480-review-20261226",
      "url": "https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md",
      "kind": "official-repository",
      "scope": "Qwen 官方 Coder-480B-A35B-Instruct 模型卡，精确仓库名与原生上下文。示例输出参数不作为上限。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "435afee9137a46ceb1e510fb8d2cef921d69ca1f5f7d5a1d9252ba22ebe21149"
    },
    {
      "id": "ali-model-depreciation-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation.md",
      "kind": "official-doc",
      "scope": "中国区模型下线机制、按量 API 历史退役日期和别名转发范围。仅明确覆盖套餐的公告可用于判定套餐停服。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "83ff7e92515a272329c545548c3fa627b7ecafcaaf6ba5843c27d45b8bf4b572"
    },
    {
      "id": "ali-model-pricing-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/model-pricing.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-pricing.md",
      "kind": "official-doc",
      "scope": "百炼在线按量价表与支持型号。未列明的型号不据此推定停服或免费。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b091f6280b61a468b3f69e2f7e9cdbfa215dc4a01b51395e5c51c6c48c20d7a7"
    },
    {
      "id": "ali-newly-released-models-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/newly-released-models.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/newly-released-models.md",
      "kind": "official-doc",
      "scope": "百炼历史上架记录，区分完整版本名、仓库短名和模型家族。未确认任何旧套餐的当前可用性。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "cfd825c4d7ec67adfa0148b2f7087726023f22f6b96c5b6e85061bc44ab58c47"
    },
    {
      "id": "ali-qwen-coder-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-coder.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-coder.md",
      "kind": "official-doc",
      "scope": "百炼代码能力说明。系列介绍不证明 OpenRouter 免费路由的具体身份和额度。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "e3b29b1e220835f1e22b473a4221ce8e984df6faa8c3162c36b929ad0cec7c93"
    },
    {
      "id": "ali-qwen3-8-max-prime-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-max-prime.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-max-prime.md",
      "kind": "official-doc",
      "scope": "直访候选型号页取得通用页面壳，缺少正文。",
      "checkedAt": "2026-12-26",
      "retrieval": "shell",
      "contentSha256": "4a8b564cf7dadf4e795ee6759f8636ab86bc0f7d78fd96dbaa19bf983be86bf2"
    },
    {
      "id": "ali-token-plan-personal-overview-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "kind": "official-doc",
      "scope": "百炼个人 Token Plan 套餐当前支持清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "287568eeefd6581d6cf20004139b6b0712495e5357cea208aa6c911aa82c1d01"
    },
    {
      "id": "ali-token-plan-team-overview-review-20261226",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "kind": "official-doc",
      "scope": "百炼团队 Token Plan 套餐当前支持清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "d8744c7a892f45bc068c2cc6a5429251e5aa650d572dd59548696898e11d80d4"
    },
    {
      "id": "v152-ali-c-list",
      "url": "https://coding.dashscope.aliyuncs.com/v1/models",
      "resolvedUrl": "https://coding.dashscope.aliyuncs.com/v1/models",
      "kind": "official-api",
      "scope": "北京地域旧 Coding Plan 的模型目录。两次独立 GET 均返回同一完整响应，共 6 条，hasMore 为 false。目录不披露具体账号的剩余额度。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "793053cf1987e2fec5c11dc791479a78244a2e14a411f6a688d16261ec1904d3"
    },
    {
      "id": "v152-ali-coding-plan",
      "url": "https://help.aliyun.com/zh/model-studio/coding-plan.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/coding-plan.md",
      "kind": "official-doc",
      "scope": "当前套餐表明确限定精确版本，六个名称与本次 API 目录逐项一致。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "2ba4ca9acc95806c88cb730f9e1b18b9e65396dab0b593b6ce08f7c440ca65ae"
    },
    {
      "id": "v152-ali-discontinued",
      "url": "https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/vscode-ide-companion/src/webview/utils/discontinuedModel.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/vscode-ide-companion/src/webview/utils/discontinuedModel.ts",
      "kind": "official-repository",
      "scope": "Qwen Code 停用检测只针对 qwen-oauth 免费层，不用于判定 Coding Plan 的退役日期。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "90933f8c5ba9f4df29d0d23d1d47dda964255878c4ff920aee6dc55a90d887f3"
    },
    {
      "id": "v152-ali-general",
      "url": "https://dashscope.aliyuncs.com/compatible-mode/v1/models",
      "resolvedUrl": "https://dashscope.aliyuncs.com/compatible-mode/v1/models",
      "kind": "official-api",
      "scope": "通用兼容端点的目录查询返回 HTTP 401，未取得账号型号与参数。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-ali-model-depreciation",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation.md",
      "kind": "official-doc",
      "scope": "已下线型号和下线机制，区分中国区按量 API 及明确涵盖的订阅套餐。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "83ff7e92515a272329c545548c3fa627b7ecafcaaf6ba5843c27d45b8bf4b572"
    },
    {
      "id": "v152-ali-model-list-text-generation",
      "url": "https://help.aliyun.com/zh/model-studio/model-list-text-generation.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-list-text-generation.md",
      "kind": "official-doc",
      "scope": "百炼文本模型目录，区分正式版与别名、历史代码模型及翻译系列。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "6bf126fb696dca680cd9c99e15faf595da9f39bc352fee43513ef8ad04fbb1ee"
    },
    {
      "id": "v152-ali-p-list",
      "url": "https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/models",
      "resolvedUrl": "https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1/models",
      "kind": "official-api",
      "scope": "Token Plan 兼容端点的目录查询返回 HTTP 401，未取得账号模型列表。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-ali-preset",
      "url": "https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/core/src/providers/presets/alibaba-coding-plan.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/e694b02fc66120227a0c13ffd804c13e9cfc4231/packages/core/src/providers/presets/alibaba-coding-plan.ts",
      "kind": "official-repository",
      "scope": "Qwen Code 官方源文件保留 10 项历史模型与本地窗口，启用服务端发现。其静态窗口仅证明客户端配置，不能覆盖现行套餐清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "733e5f62a5e5be7d21d8908842aa12ec66f68f8ff7fed5409af42bb20cfbece0"
    },
    {
      "id": "v152-ali-qwen-coder",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-coder.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-coder.md",
      "kind": "official-doc",
      "scope": "代码能力指南以 qwen3-coder-flash 为示例，不能确证历史免费路由的后端或上限。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "e3b29b1e220835f1e22b473a4221ce8e984df6faa8c3162c36b929ad0cec7c93"
    },
    {
      "id": "v152-ali-qwen-mt-plus",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-mt-plus.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-mt-plus.md",
      "kind": "official-doc",
      "scope": "翻译型号 qwen-mt-plus 的独立接口和限制，不能证明 qwen3-max-trans 的配置。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "125ab5f6a9c35db432d05e852380727899ce82ae6f030d332b483fb4ee670bed"
    },
    {
      "id": "v152-ali-qwen-mt-uni",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-mt-uni.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-mt-uni.md",
      "kind": "official-doc",
      "scope": "全模态翻译模型的独立名称与使用范围，不证明旧翻译短名。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "4950eb84ce00a32c95aeab341b9e123d867e728274177b8e0ebba4ac7f54aa65"
    },
    {
      "id": "v152-ali-qwen3-8-max",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-max.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-max.md",
      "kind": "official-doc",
      "scope": "百炼 Qwen3.8 Max 本体的原厂文档，与托管 Prime 合同分离。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a871b3f3752725f4ed756bec1020e5ade51b8831a0b9dfdedf384a196db01aef"
    },
    {
      "id": "v152-ali-qwen3-coder-flash",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-coder-flash.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-coder-flash.md",
      "kind": "official-doc",
      "scope": "Coder Flash 的独立 API 型号，仅用来排除同系列名称误配。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b16c987f52de462d72ef3883dcda69910b64e7d8569a3b71acf358381239cdae"
    },
    {
      "id": "v152-ali-token-plan-faq",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-faq.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-faq.md",
      "kind": "official-doc",
      "scope": "套餐常见问题和版本差异，不作为旧 Coding Plan 的合同依据。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "99f29962dc90793d643d722cc8ae8837fb1427736550c3c3f865105b166ecc9b"
    },
    {
      "id": "v152-ali-token-plan-personal-overview",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "kind": "official-doc",
      "scope": "个人版订阅的精确型号清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "287568eeefd6581d6cf20004139b6b0712495e5357cea208aa6c911aa82c1d01"
    },
    {
      "id": "v152-ali-token-plan-product-updates",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates.md",
      "kind": "official-doc",
      "scope": "Token Plan 历史变更，未找到 GLM-4.7 的套餐授权与限额声明。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "7c8161cf266d88bd6c8ede0ad375ef1760996036c3ed8f430abc019fd666d561"
    },
    {
      "id": "v152-ali-token-plan-team-overview",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "kind": "official-doc",
      "scope": "团队版订阅的精确型号清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "d8744c7a892f45bc068c2cc6a5429251e5aa650d572dd59548696898e11d80d4"
    },
    {
      "id": "v152-openr-prime",
      "url": "https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints",
      "kind": "official-api",
      "scope": "OpenRouter 唯一公开的 Alibaba 托管端点，核对完整 slug、推理能力、窗口、独立输入输出和工具选择规则。不得外推到百炼直连。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "47c1019faa2f18bfe1146b35a3d29f7c41034fb0de30bfb0a3f85a0590aca32b"
    },
    {
      "id": "qwen-beijing-plan-v154",
      "url": "https://github.com/QwenLM/qwen-code/blob/a552df899828ad57a89e4e173ec74c4929031067/packages/core/src/providers/presets/alibaba-token-plan.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/a552df899828ad57a89e4e173ec74c4929031067/packages/core/src/providers/presets/alibaba-token-plan.ts",
      "kind": "official-repository",
      "scope": "北京 Token Plan 早期静态模板列出的是 glm-5，不能从中推导 glm-4.7 的访问权限或窗口。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "918fcf65f210776a7220cfb8709ae82817b39c4483f067dbd78e97e7af73bd53"
    },
    {
      "id": "qwen-plan-split-v154",
      "url": "https://github.com/QwenLM/qwen-code/blob/e625c9b5a5c953072b897dc65a6af995831bc5b0/packages/harness/core/src/provider/presets/presets.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/e625c9b5a5c953072b897dc65a6af995831bc5b0/packages/harness/core/src/provider/presets/presets.ts",
      "kind": "official-repository",
      "scope": "Qwen Code 为百炼 Coding Plan 和 Token Plan 维护独立预设。glm-4.7 的 202752 仅出现在 Coding Plan 表。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "636e64d892690a9dcdf7bd51f2cc84e5c30e12d4ee9fe3cc95971ba5d1b040b9"
    },
    {
      "id": "ali-plan-validation-v155",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-faq.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-faq.md",
      "kind": "official-doc",
      "scope": "套餐 FAQ 指向个人版、团队版的完整清单，并要求调用前检查精确 ID 与版本。型号不在支持列表可触发 404。三类接入的密钥和端点分别生效。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "99f29962dc90793d643d722cc8ae8837fb1427736550c3c3f865105b166ecc9b"
    },
    {
      "id": "ali-plan-personal-v155",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview.md",
      "kind": "official-doc",
      "scope": "北京 Token Plan 个人版支持表中的 GLM 型号为 glm-5.2、glm-5.3、glm-5.4。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "287568eeefd6581d6cf20004139b6b0712495e5357cea208aa6c911aa82c1d01"
    },
    {
      "id": "ali-plan-team-v155",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview.md",
      "kind": "official-doc",
      "scope": "北京 Token Plan 团队版支持表中的 GLM 型号为 glm-5、glm-5.1、glm-5.2、glm-5.3、glm-5.4。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "d8744c7a892f45bc068c2cc6a5429251e5aa650d572dd59548696898e11d80d4"
    },
    {
      "id": "ali-extension-split-v155",
      "url": "https://github.com/QwenLM/qwen-code/blob/22cae555b44cb9eb885a920eb4319a9de2c16f60/packages/vscode-ide-companion/src/services/subscriptionPlanDefinitions.ts#L88-L171",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/22cae555b44cb9eb885a920eb4319a9de2c16f60/packages/vscode-ide-companion/src/services/subscriptionPlanDefinitions.ts#L88-L171",
      "kind": "official-repository",
      "scope": "Qwen Code 官方扩展于 2026-05-26 将 Token Plan 与 Coding Plan 区分为两张模型表。glm-4.7 仅见于当时的 Coding Plan。Token Plan 表被明确绑定到北京套餐端点。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "2fc5a1a26e487e2de0abcf26962578cc1b8447e867764852bfd3399d06491c94"
    },
    {
      "id": "ali-ocr-model-v157",
      "url": "https://help.aliyun.com/zh/model-studio/qwenvl-ocr",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwenvl-ocr",
      "kind": "official-doc",
      "scope": "北京通用按量 qwen-vl-ocr、总窗口 38192、输入 30000、审批后最大输出 8192、能力和每百万 token 费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c2b0463e2ff66e0e694e2524eaf63cb1e2ac0d2febc5bc3330d59093409c5cf7"
    },
    {
      "id": "ali-ocr-usage-v157",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-vl-ocr",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-vl-ocr",
      "kind": "official-doc",
      "scope": "OpenAI 兼容对话 API 接受图片与文本提示。默认 max_tokens 为 4096，最高 8192 需申请。原生 ocr_options 不适用于兼容接口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b98e1c03c50d1361e6d561dbfa34d8619269a86855a061a1b0f451556342b9a7"
    },
    {
      "id": "ali-beijing-base-v157",
      "url": "https://help.aliyun.com/zh/model-studio/base-url",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/base-url",
      "kind": "official-doc",
      "scope": "北京按量旧共享域名 dashscope.aliyuncs.com 仍可使用，与工作空间专属域名分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "93265403f0d23602bcd56297021cbead74598811ba7da56a49d5e403df35743b"
    },
    {
      "id": "ali-chat-modes-v158",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "OpenAI Chat 接口逐系列列出采样默认和 reasoning_effort 的有效档位及兼容映射。本文用于核验北京按量；不以整份普通 API 参数表证明独立套餐限额。",
      "contentSha256": "2fa76a0165fd4c9901e4e5ba2285ea07e84f4a51a7942403d35336ee039adbf8"
    },
    {
      "id": "ali-template-plan-v158",
      "url": "https://help.aliyun.com/zh/model-studio/openclaw",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/openclaw",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方 OpenClaw 示例分别列 Token Plan 个人与团队版、旧 Coding Plan。示例走 Anthropic 兼容接口，窗口与输出配置是客户端预算，不代表 OpenAI 兼容入口硬限。",
      "contentSha256": "df39fafb422fa4cf3feba1e0463bf2d0bc1b6653467fdcf47052401f9bb53a21"
    },
    {
      "id": "ali-coding-list-v158",
      "url": "https://coding.dashscope.aliyuncs.com/v1/models",
      "resolvedUrl": "https://coding.dashscope.aliyuncs.com/v1/models",
      "kind": "official-api",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "旧 Coding Plan 公开枚举的六个现行精确 ID。只能确认该接口返回的身份，无法确认账号权限、窗口与输出。",
      "contentSha256": "793053cf1987e2fec5c11dc791479a78244a2e14a411f6a688d16261ec1904d3"
    },
    {
      "id": "ali-embedding-api-v158",
      "url": "https://help.aliyun.com/zh/model-studio/embedding",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/embedding",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京同步文本向量输入计费及每条上限 128000 和单批 20 条，独立于 qwen3.7-text-embedding 模型卡的 131072。",
      "contentSha256": "0832db14c28c46c8adb916d68923cce0d3e7eb46ad53cba2eb9e9bf5842cc59d"
    },
    {
      "id": "ali-retire-scope-v158",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "按量停服公告只有明确涵盖 Coding Plan 或 Token Plan 才扩展到订阅。计划 1 月 19 日停止 qwen3.5-plus 原厂按量服务，未声明旧套餐退场。",
      "contentSha256": "277411e1b9af85139bc3655e42913ce3e92fc80cdca5e9a66c6121817e57431f"
    },
    {
      "id": "ali-qc-token-openai-v159",
      "url": "https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-token-plan.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-token-plan.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方 Qwen Code 固定提交，北京 Token Plan OpenAI 兼容预设含各精确 ID 的 contextWindowSize、推理档位、默认档和模式开关。contextWindowSize 是同入口的客户端配置，未公布 server max_tokens 硬限。",
      "contentSha256": "8f24a5a03726707fe5c5240ac5f481f87cf7df86aef77ed6e8c3dfc92166126a"
    },
    {
      "id": "ali-qc-coding-openai-v159",
      "url": "https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-coding-plan.ts",
      "resolvedUrl": "https://github.com/QwenLM/qwen-code/blob/c8c9edd0f60be1cac79562704b0039667f68aa75/packages/core/src/providers/presets/alibaba-coding-plan.ts",
      "kind": "official-repository",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方 Qwen Code 旧 Coding Plan OpenAI 兼容预设。仅用于核对对应精确 ID 的客户端预算与开关，服务端上限及当前范围独立核对。",
      "contentSha256": "733e5f62a5e5be7d21d8908842aa12ec66f68f8ff7fed5409af42bb20cfbece0"
    },
    {
      "id": "ali-token-effort-v159",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-faq",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-faq",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "个人 Token Plan FAQ 明列 Qwen3.8 Max/Flash 等混合思考型号可控制 enable_thinking 与 reasoning_effort，账号与工具权限另计。",
      "contentSha256": "2d6dd9901a6684c511da86ee256cc9d1e3d769abce48ecba4cd9592ae8d65735"
    },
    {
      "id": "ali-chat-effort-v159",
      "url": "https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen-api-via-openai-chat-completions",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "兼容 OpenAI Chat API 的 Qwen3.8 原生档位与别名映射，默认采样与模式相关。",
      "contentSha256": "35c055d258c4eb158f552387d13fa74305a803e92132de1ed956157d06814dfb"
    },
    {
      "id": "ali-plan-examples-v159",
      "url": "https://help.aliyun.com/zh/model-studio/opencode",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/opencode",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "OpenCode 同套餐个人版、团队版和旧 Coding Plan 的 Anthropic 兼容示例，例内 output 是工具配置，不能覆盖 OpenAI 兼容接口限制。",
      "contentSha256": "468235ed9f8dff8a432f22f2df46c249e6533771ccf351dcdc429339139f9a51"
    },
    {
      "id": "ali-codex-context-v159",
      "url": "https://help.aliyun.com/zh/model-studio/codex",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/codex",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方 Codex Token Plan 例使用北京域名与 Responses API。其客户端 context_window 及自动压缩预算按模型列出，不能作 Chat Completions 服务器硬限。",
      "contentSha256": "2f2978651fa0488971d5fca001d224e36b0a39229865a57a3476d8c7c66c0ff4"
    },
    {
      "id": "ali-plan-contract-v159",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-personal-overview",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京 Token Plan 个人版模型与抵扣规则，额度按套餐 Credits 消耗。",
      "contentSha256": "37958599887f503f9b0ad30c713bd73fc0860cb696c7730674de6c546b258169"
    },
    {
      "id": "ali-plan-team-v159",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-team-overview",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "北京 Token Plan 团队版模型与抵扣规则。团队支持 GLM-5、Kimi-K2.5 与 MiniMax-M2.5，个人版是否支持须查单独目录。",
      "contentSha256": "bfabe95953fc117b67e1eda197993911a83f15d5b8b3625f0ccdae5befa321aa"
    },
    {
      "id": "ali-coding-retain-v159",
      "url": "https://coding.dashscope.aliyuncs.com/v1/models",
      "resolvedUrl": "https://coding.dashscope.aliyuncs.com/v1/models",
      "kind": "official-api",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "旧 Coding Plan 当前公开精确 ID 枚举，未给出窗口限制。",
      "contentSha256": "793053cf1987e2fec5c11dc791479a78244a2e14a411f6a688d16261ec1904d3"
    },
    {
      "id": "ali-retirement-v159",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "Qwen3.5 Plus 2027-01-19 下线公告覆盖按量，除非公告明列 Coding Plan 或 Token Plan，不能推断订阅入口同日退场。",
      "contentSha256": "0d0016eb34fc4720bf6458692542f19dbabf2e42f2cc78331a7742edf346ad88"
    },
    {
      "id": "ali-cosy-wire-v159",
      "url": "https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/voice-clone-design-http-api",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "音色复刻 HTTP API 精确任务名 voice-enrollment，合成 target_model 单列。cosyvoice-clone 为本仓用途键。",
      "contentSha256": "764155e6ffa81fce181d712075e5bf9f8f01f489d956621bffec48137bc4e020"
    },
    {
      "id": "ali-235-card-v159",
      "url": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/Qwen/Qwen3-235B-A22B-Instruct-2507/raw/main/README.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方权重和页面精确 ID Qwen/Qwen3-235B-A22B-Instruct-2507，区别家族短名。",
      "contentSha256": "af233f6e013228859d81a2088521781d4e6a06c5960ab3b7ceee6466f550b5f6"
    },
    {
      "id": "ali-480-card-v159",
      "url": "https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/Qwen/Qwen3-Coder-480B-A35B-Instruct/raw/main/README.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "官方权重精确 ID Qwen/Qwen3-Coder-480B-A35B-Instruct，区别家族短名。",
      "contentSha256": "435afee9137a46ceb1e510fb8d2cef921d69ca1f5f7d5a1d9252ba22ebe21149"
    },
    {
      "id": "ali-prime-route-v159",
      "url": "https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints",
      "kind": "official-api",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "聚合平台端点使用 qwen/qwen3.8-max-prime，作用范围限定精确托管匹配。",
      "contentSha256": "8e9f185bc6d0758e619d1f9db7c73573ad441ce08d419e64da7ef71ec6887380"
    },
    {
      "id": "ali-eos-v160",
      "url": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-depreciation",
      "kind": "official-announcement",
      "retrieval": "fetched",
      "scope": "北京公共池后续公告明确列出 2027-03-01 停服的指定模型。地域限制、停止新购和正式停服各按原文。",
      "checkedAt": "2026-12-26",
      "contentSha256": "8f0bc6425eefd2cdf73d5adae50a030278ede85a39ce382c31dca063da686911"
    },
    {
      "id": "ali-happywan-v163",
      "url": "https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/happywan-video-generation-api-reference",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "百炼北京空间域名提供 HappyWan 标准版和优速版，旧公共域名不能调用。两款均支持 2 至 45 秒或自动时长，只有优速版可选 4K 和 HDR。"
    },
    {
      "id": "ali-wan27-t2v-v163",
      "url": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/text-to-video-api-reference",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "北京按量接口的万相 2.7 文生视频支持 720P 和 1080P，时长 2 至 15 秒。异步提交和任务查询可继续使用旧域名。"
    },
    {
      "id": "ali-plan-video-v163",
      "url": "https://help.aliyun.com/zh/model-studio/token-plan-video-generation",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/token-plan-video-generation",
      "kind": "official-doc",
      "checkedAt": "2026-12-27",
      "retrieval": "fetched",
      "scope": "中国内地 Token Plan 需使用套餐专属视频端点和套餐凭据。复核范围限当前视频清单、提交与查询路径，不推断账号权限。"
    },
    {
      "id": "ali-beijing-fees-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/model-pricing",
      "kind": "official-doc",
      "scope": "华北 2（北京）实时按量与 Batch 价格。万相 2.7 按成功生成图片数计费，万相 3.0 与 HappyWan 标准版按输入和成功输出的视频总秒数计费。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ali-embedding-fees-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-7-text-embedding",
      "kind": "official-doc",
      "scope": "北京单模型价格表中同步文本输入和 Batch File 的不同价格。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ali-flash-fees-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-flash",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-flash",
      "kind": "official-doc",
      "scope": "北京 3.8 Flash 的隐式缓存命中、显式缓存命中和创建价格。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ali-max-fees-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/qwen3-8-max",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen3-8-max",
      "kind": "official-doc",
      "scope": "北京 3.8 Max 隐式和显式命中价格不同，显式创建与 Batch File 单独计价。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ali-four-fees-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/qwen4-max",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/qwen4-max",
      "kind": "official-doc",
      "scope": "北京 Qwen4 Max 的标准输入输出和 Batch File 价格。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "ali-four-ttl-20261228",
      "url": "https://help.aliyun.com/zh/model-studio/explicit-cache-qwen4",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/explicit-cache-qwen4",
      "kind": "official-doc",
      "scope": "Qwen4 可选择 5 分钟或 1 小时有效期。该页仅列约数，北京精确缓存价格仍待确认。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    },
    {
      "id": "bailian-decision-api",
      "url": "https://help.aliyun.com/zh/model-studio/decision-model-api",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/decision-model-api",
      "kind": "official-doc",
      "scope": "百炼决策模型的上游 ID、System One 请求路径、题型和单次题数上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "260b146effcb961ba9cfae4f5e5098597464d94647e8720cfb94d25ee0032009"
    },
    {
      "id": "bailian-decision-price",
      "url": "https://help.aliyun.com/zh/model-studio/decision-model-stable",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/decision-model-stable",
      "kind": "official-doc",
      "scope": "北京地域决策模型的最大输入、上下文和每百万输入 token 标准价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "861f968e8436b380f0352b1ab25b86fe11f8eda8135e5b98f493614c35a34395"
    },
    {
      "id": "bailian-decision-regions",
      "url": "https://help.aliyun.com/zh/model-studio/regions",
      "resolvedUrl": "https://help.aliyun.com/zh/model-studio/regions",
      "kind": "official-doc",
      "scope": "北京体验域名与业务空间专属域名的使用边界，旧版 DashScope 域名不承接该新特性。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "519d7d6a1cb64462c3df29889f984998477846f9dd04312664611527dac7ec34"
    }
  ]
}
```
<!-- source-metadata:end -->
