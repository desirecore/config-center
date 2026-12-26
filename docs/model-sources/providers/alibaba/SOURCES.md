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
    }
  ]
}
```
<!-- source-metadata:end -->
