# OpenRouter：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### openrouter-api

- 入口：[openrouter-api](https://openrouter.ai/api/v1/models)
- 类型：`official-api`；当前读取状态：`fetched`；地域/接入面：`OpenRouter 公共 Models API 快照；USD/token 换算为 USD/百万 token`。

### openrouter-models-tools

- 入口：[openrouter-models-tools](https://openrouter.ai/api/v1/models)
- 类型：`official-api`；读取状态：`fetched`；适用范围：OpenRouter 官方模型目录 API；2026-10-05 只核对 openrouter/auto 的 supported_parameters。

## 已知边界与核验说明

只使用平台自己的 Models API 解释该接入面的 ID、窗口和 token 价格。API 的价格单位是 USD/token，配置乘以 1000000；-1 表示动态路由占位，不代表免费。当前目录缺少 stealth/ox-alpha、openai/gpt-oss-120b:free、qwen/qwen3-coder:free，已从该 Provider 移除并添加 tombstones。缺少于目录只证明此次未列出，不推断原厂模型退役。

2026-10-05 工具调用核对：以上 `openrouter-models-tools` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-28 新型号核对

只新增 gpt-6.1-terra、claude-haiku-5.5、minimax-m3.1-flash、kimi-k3.1-pro、gemini-4-argon 和 mistral-large-4-0 六个托管条目，不添加 batch 变体、Terra Pro 或本次未取得原厂精确身份证明的其他目录项。价格以 Decimal 等价十进制换算 USD/token × 1000000；不得把媒体、search 单位视为 token 费。MiniMax 平台窗口 1048576 与原厂 1000000 不同，Kimi/Argon 输出 943718 均为独立平台合同；无账号调用验收。

### openrouter-20261028

- 入口：[openrouter-20261028](https://openrouter.ai/api/v1/models)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models。
- 适用范围：仅核对本批六个新型号的 OpenRouter ID、输入模态、工具、窗口/输出和 USD/token 价格；不刷新存量条目或推断厂家退役。

## 2026-11-16 新型号增量核对

新增 Qwen4 Max、Gemini 4 Carbon/Hydrogen、HY4、GLM Legal 及百度两条平台专属入口。百度两条使用 access-local 精确接入合同，不绑定尚未确认的国内原厂 API ID、不继承家族规格。Fable 5.2 的历史消息 prefix 校验仍待客户端适配验证，本批不新增其接入；Gemini Omni 视频协议与 batch 变体也不放入当前聊天 Provider。其他新供应商条目不在本轮已配置供应商的增量范围。未执行账号调用。

### openrouter-20261116

- 入口：[openrouter-20261116](https://openrouter.ai/api/v1/models)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models。
- 适用范围：本批七条新接入的独立平台 ID、输入模态、工具、推理档位、窗口与输出以及 USD/token 价格；不证明原厂端点或订阅可用性。

## 2026-11-18 新型号增量核对

本批分别记录 GPT-6.2 Sol、Astra 与两个 OpenRouter Pro listings。四条普通聊天接入均为 1050000 总窗口、128000 最大输出；OpenAI endpoint 明确最大输入 922000，不能仅从窗口减法推导，也不能把总窗口称为最大输入。输入模态为文件、图片和文本，输出文本；工具调用与结构化输出有独立平台声明。推理始终开启，low/medium/high/xhigh/max，默认 medium；不添加 none 或默认 temperature/top_p。supported_parameters 未列 temperature/top_p，default_parameters 为空；本仓据此保守禁发采样参数，不把 extra.samplingParametersDeprecated 标记称为网关明文宣布废弃的证明。未执行账号调用。

Standard 单价按 USD/token 乘 1000000：Sol 及其 Pro 输入/输出/缓存读/写为 2/10/0.1/2.5，Astra 及其 Pro 为 8/40/0.4/10。Models API 的长输入覆盖字段为 min_prompt_tokens=272000，Sol 对应 4/15/0.2/5，Astra 16/60/0.8/20。原始覆盖合同保存在 canonical metadata 与来源；V1 仅以已有定价说明完整记录，不声称客户端会按此自动估算。Fast/Ultrafast 是不同 Provider endpoint，token 单价分别是 Standard 的 2/3 倍，不属于新模型 ID，也不混入普通 Standard 计价。其他工具计量项与 token 单位分开；本批未从单价字段猜测其收费单位。

官方 Reasoning Mode 文档明确两种等价请求：普通模型加 mode=pro，或直接调用 *-pro listing；后者不需要本客户端新增 reasoning.mode 请求键。mode 独立于请求级 effort，Pro 通常消耗更多推理 tokens；不能与原生的会话内 configuration_update 同用。两个 Pro 条目使用 access-local、modelRef=null，不制造原厂 Pro API 模型身份，也不继承原厂家族或扩大自动路由。四个 :batch 变体只有批处理端点，本批不放入普通聊天。

### openrouter-20261118

- 入口：[openrouter-20261118](https://openrouter.ai/api/v1/models)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models。
- 适用范围：OpenRouter GPT-6.2 Sol/Astra 及平台 Pro listings 的独立ID、模态、tools、推理与Standard USD/token计价；不证明原厂Pro API模型或Codex订阅。

### openrouter-pro-mode-20261118

- 入口：[openrouter-pro-mode-20261118](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/docs/guides/best-practices/reasoning-tokens。
- 适用范围：OpenRouter Reasoning Mode 明确standard+mode=pro与直接*-pro listing等价；request-level effort独立；不证明原厂存在-pro模型ID。

### openrouter-gpt-6.2-sol-endpoints-20261118

- 入口：[openrouter-gpt-6.2-sol-endpoints-20261118](https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol/endpoints)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol/endpoints。
- 适用范围：OpenRouter gpt-6.2-sol 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格。

### openrouter-gpt-6.2-astra-endpoints-20261118

- 入口：[openrouter-gpt-6.2-astra-endpoints-20261118](https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra/endpoints)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra/endpoints。
- 适用范围：OpenRouter gpt-6.2-astra 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格。

### openrouter-gpt-6.2-sol-pro-endpoints-20261118

- 入口：[openrouter-gpt-6.2-sol-pro-endpoints-20261118](https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol-pro/endpoints)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol-pro/endpoints。
- 适用范围：OpenRouter gpt-6.2-sol-pro 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格。

### openrouter-gpt-6.2-astra-pro-endpoints-20261118

- 入口：[openrouter-gpt-6.2-astra-pro-endpoints-20261118](https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra-pro/endpoints)。
- 读取日期：2026-11-18；状态：`fetched`；最终地址：https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra-pro/endpoints。
- 适用范围：OpenRouter gpt-6.2-astra-pro 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格。

## 2026-12-12 增量核查

### or-models-20261212

- 入口：[or-models-20261212](https://openrouter.ai/api/v1/models)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models。
- 适用范围：OpenRouter 公开 Models 列表，型号 slug、挂牌费率、模态与默认参数。

### or-astra-endpoints-20261212

- 入口：[or-astra-endpoints-20261212](https://openrouter.ai/api/v1/models/openai/gpt-6.3-astra/endpoints)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models/openai/gpt-6.3-astra/endpoints。
- 适用范围：openai/gpt-6.3-astra 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。

### or-m4-endpoints-20261212

- 入口：[or-m4-endpoints-20261212](https://openrouter.ai/api/v1/models/minimax/minimax-m4/endpoints)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models/minimax/minimax-m4/endpoints。
- 适用范围：minimax/minimax-m4 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。

### or-glm54-endpoints-20261212

- 入口：[or-glm54-endpoints-20261212](https://openrouter.ai/api/v1/models/z-ai/glm-5.4/endpoints)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models/z-ai/glm-5.4/endpoints。
- 适用范围：z-ai/glm-5.4 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。

### or-qwen-a3b-endpoints-20261212

- 入口：[or-qwen-a3b-endpoints-20261212](https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints。
- 适用范围：qwen/qwen4-35b-a3b 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。

### or-neon-endpoints-20261212

- 入口：[or-neon-endpoints-20261212](https://openrouter.ai/api/v1/models/google/gemini-4-neon/endpoints)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://openrouter.ai/api/v1/models/google/gemini-4-neon/endpoints。
- 适用范围：google/gemini-4-neon 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。

## 2026-12-26 增量核查

对照 37 个既有预设，新加 8 个手动选择的托管 ID。下架两条已查无公开端点的旧预设，原厂规格不受影响。价格按美元每百万 token 记录，转换时乘以 1000000。目录显示的折扣已经计入报价，不再次打折。动态路由的 -1 仍然只表示未定价。调用、路由与结算未做账号实测。

### or-models-20261226

[or-models-20261226](https://openrouter.ai/api/v1/models) · 2026-12-26 · `fetched`

OpenRouter Models 公共目录。精确 ID、推理参数、模态、工具和每 token 挂牌价。各端点另有独立费率。

### or-replay-20261226

[or-replay-20261226](https://openrouter.ai/docs/guides/best-practices/reasoning-tokens.md) · 2026-12-26 · `fetched`

OpenRouter Chat Completions 的多轮推理和工具调用历史须完整保留 reasoning_details。

### or-moonshotai-kimi-k3-2-flash-20261226

[or-moonshotai-kimi-k3-2-flash-20261226](https://openrouter.ai/api/v1/models/moonshotai/kimi-k3.2-flash/endpoints) · 2026-12-26 · `fetched`

moonshotai/kimi-k3.2-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-tencent-hy4-1-flash-20261226

[or-tencent-hy4-1-flash-20261226](https://openrouter.ai/api/v1/models/tencent/hy4.1-flash/endpoints) · 2026-12-26 · `fetched`

tencent/hy4.1-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-anthropic-claude-opus-5-6-20261226

[or-anthropic-claude-opus-5-6-20261226](https://openrouter.ai/api/v1/models/anthropic/claude-opus-5.6/endpoints) · 2026-12-26 · `fetched`

anthropic/claude-opus-5.6 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-anthropic-claude-sonnet-5-6-20261226

[or-anthropic-claude-sonnet-5-6-20261226](https://openrouter.ai/api/v1/models/anthropic/claude-sonnet-5.6/endpoints) · 2026-12-26 · `fetched`

anthropic/claude-sonnet-5.6 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-google-gemini-helium-20261226

[or-google-gemini-helium-20261226](https://openrouter.ai/api/v1/models/google/gemini-helium/endpoints) · 2026-12-26 · `fetched`

google/gemini-helium 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-mistralai-mistral-5-flash-20261226

[or-mistralai-mistral-5-flash-20261226](https://openrouter.ai/api/v1/models/mistralai/mistral-5-flash/endpoints) · 2026-12-26 · `fetched`

mistralai/mistral-5-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-mistralai-mistral-5-nano-20261226

[or-mistralai-mistral-5-nano-20261226](https://openrouter.ai/api/v1/models/mistralai/mistral-5-nano/endpoints) · 2026-12-26 · `fetched`

mistralai/mistral-5-nano 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-deepseek-deepseek-v4-1-flash-1214-20261226

[or-deepseek-deepseek-v4-1-flash-1214-20261226](https://openrouter.ai/api/v1/models/deepseek/deepseek-v4.1-flash-1214/endpoints) · 2026-12-26 · `fetched`

deepseek/deepseek-v4.1-flash-1214 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-google-gemini-4-argon-20261226

[or-google-gemini-4-argon-20261226](https://openrouter.ai/api/v1/models/google/gemini-4-argon/endpoints) · 2026-12-26 · `fetched`

google/gemini-4-argon 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-qwen-qwen4-35b-a3b-20261226

[or-qwen-qwen4-35b-a3b-20261226](https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints) · 2026-12-26 · `fetched`

qwen/qwen4-35b-a3b 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-z-ai-glm-5-3-20261226

[or-z-ai-glm-5-3-20261226](https://openrouter.ai/api/v1/models/z-ai/glm-5.3/endpoints) · 2026-12-26 · `fetched`

z-ai/glm-5.3 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-minimax-minimax-m3-1-flash-20261226

[or-minimax-minimax-m3-1-flash-20261226](https://openrouter.ai/api/v1/models/minimax/minimax-m3.1-flash/endpoints) · 2026-12-26 · `fetched`

minimax/minimax-m3.1-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。

### or-baidu-ernie-5-5-flash-preview-free-20261226

[or-baidu-ernie-5-5-flash-preview-free-20261226](https://openrouter.ai/api/v1/models/baidu/ernie-5.5-flash-preview:free/endpoints) · 2026-12-26 · `unreadable`

baidu/ernie-5.5-flash-preview:free 本次未在 Models 目录列出。对应的 Endpoints API 返回 HTTP 404，仅用于移除该平台预设。

### or-tencent-hy4-preview-20261226

[or-tencent-hy4-preview-20261226](https://openrouter.ai/api/v1/models/tencent/hy4-preview/endpoints) · 2026-12-26 · `unreadable`

tencent/hy4-preview 本次未在 Models 目录列出。对应的 Endpoints API 返回 HTTP 404，仅用于移除该平台预设。

## 2026-12-26 目录与源码复核（批次 152）

以下端点仅对应 Qwen3.8 Max Prime 的平台合同，不用于其他同名入口。

### v152-openr-prime

[官方来源](https://openrouter.ai/api/v1/models/qwen/qwen3.8-max-prime/endpoints)（`fetched`）。OpenRouter 唯一公开的 Alibaba 托管端点，核对完整 slug、推理能力、窗口、独立输入输出和工具选择规则。不得外推到百炼直连。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "openrouter-api",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "OpenRouter 公共 Models API 快照；USD/token 换算为 USD/百万 token",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "17f5cbde8c7bbac639e17cabd2f90dcb82499e9b6bbff38d234ca0c7129b96c2",
      "resolvedUrl": "https://openrouter.ai/api/v1/models"
    },
    {
      "id": "openrouter-models-tools",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "OpenRouter 官方模型目录 API；2026-10-05 只核对 openrouter/auto 的 supported_parameters",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "e417af0907c15237d9f86fd1eb6344902b50129aa38539c14a74244b1d11a199",
      "resolvedUrl": "https://openrouter.ai/api/v1/models"
    },
    {
      "id": "openrouter-20261028",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "仅核对本批六个新型号的 OpenRouter ID、输入模态、工具、窗口/输出和 USD/token 价格；不刷新存量条目或推断厂家退役",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "aa52ebd64de8f9a479134c57cf643e7285d86326196de02a93495c2c4059c02c",
      "resolvedUrl": "https://openrouter.ai/api/v1/models"
    },
    {
      "id": "openrouter-20261116",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "本批七条新接入的独立平台 ID、输入模态、工具、推理档位、窗口与输出以及 USD/token 价格；不证明原厂端点或订阅可用性",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "60cf92112c1cae56e073a4f95de19a2cda1d799844f31e15266da8bd5f6d6b5a",
      "resolvedUrl": "https://openrouter.ai/api/v1/models"
    },
    {
      "id": "openrouter-20261118",
      "url": "https://openrouter.ai/api/v1/models",
      "resolvedUrl": "https://openrouter.ai/api/v1/models",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-api",
      "contentSha256": "55355d4c247b25ad1a5b86402358162881cabecec211299e1fd543cec795cabd",
      "scope": "OpenRouter GPT-6.2 Sol/Astra 及平台 Pro listings 的独立ID、模态、tools、推理与Standard USD/token计价；不证明原厂Pro API模型或Codex订阅"
    },
    {
      "id": "openrouter-pro-mode-20261118",
      "url": "https://openrouter.ai/docs/guides/best-practices/reasoning-tokens",
      "resolvedUrl": "https://openrouter.ai/docs/guides/best-practices/reasoning-tokens",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-doc",
      "contentSha256": "6ef6084007874c69d43b734f6c648be8060aae0d2343b2bf0b80d580a17b76c8",
      "scope": "OpenRouter Reasoning Mode 明确standard+mode=pro与直接*-pro listing等价；request-level effort独立；不证明原厂存在-pro模型ID"
    },
    {
      "id": "openrouter-gpt-6.2-sol-endpoints-20261118",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol/endpoints",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-api",
      "contentSha256": "774ad9c1e6b5739a9f394ace00be9e2d553c921b45406ca9a2a0730033483abc",
      "scope": "OpenRouter gpt-6.2-sol 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格"
    },
    {
      "id": "openrouter-gpt-6.2-astra-endpoints-20261118",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra/endpoints",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-api",
      "contentSha256": "9b6a4ed04503ce81876bc780eea019f37e6cc5fbdc77a401c19346abe9be9b61",
      "scope": "OpenRouter gpt-6.2-astra 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格"
    },
    {
      "id": "openrouter-gpt-6.2-sol-pro-endpoints-20261118",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol-pro/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-sol-pro/endpoints",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-api",
      "contentSha256": "96859bb90c3831955ce30698e9f8cb1717f18ccbcd03aa5cb6e8cf4601517c85",
      "scope": "OpenRouter gpt-6.2-sol-pro 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格"
    },
    {
      "id": "openrouter-gpt-6.2-astra-pro-endpoints-20261118",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra-pro/endpoints",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-6.2-astra-pro/endpoints",
      "checkedAt": "2026-11-18",
      "retrieval": "fetched",
      "kind": "official-api",
      "contentSha256": "4339977c5d6a5b561d876e07dc181d67b428881f63c30e3f0d4fc50a58e65e46",
      "scope": "OpenRouter gpt-6.2-astra-pro 各独立Provider endpoint最大输入922000及Standard/Fast/Ultrafast价格；地域价差不混入普通Standard价格"
    },
    {
      "id": "or-models-20261212",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "OpenRouter 公开 Models 列表，型号 slug、挂牌费率、模态与默认参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "f913a2ab8cf87420ef9b75338f071d04a9a714253e9dcc4d29b8c774b1404992",
      "resolvedUrl": "https://openrouter.ai/api/v1/models"
    },
    {
      "id": "or-astra-endpoints-20261212",
      "url": "https://openrouter.ai/api/v1/models/openai/gpt-6.3-astra/endpoints",
      "kind": "official-api",
      "scope": "openai/gpt-6.3-astra 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "be7a5b9b4a82577473dc27ab956c16afdb89e65aa7647b815dfef388967be0d0",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/openai/gpt-6.3-astra/endpoints"
    },
    {
      "id": "or-m4-endpoints-20261212",
      "url": "https://openrouter.ai/api/v1/models/minimax/minimax-m4/endpoints",
      "kind": "official-api",
      "scope": "minimax/minimax-m4 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "d63ba8ec24f9b712c94964ccc2f5ed8240a9c6cfc3190b6eff016cf1c685154b",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/minimax/minimax-m4/endpoints"
    },
    {
      "id": "or-glm54-endpoints-20261212",
      "url": "https://openrouter.ai/api/v1/models/z-ai/glm-5.4/endpoints",
      "kind": "official-api",
      "scope": "z-ai/glm-5.4 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "91edd1688aab229d7576485650692fd78d9c91cbc62d37bd558f2e1eb5dbb6e6",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/z-ai/glm-5.4/endpoints"
    },
    {
      "id": "or-qwen-a3b-endpoints-20261212",
      "url": "https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints",
      "kind": "official-api",
      "scope": "qwen/qwen4-35b-a3b 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "28cb4c524e39dea7cb8b63bce5f807fb0b95d37bd8fc9f7a740ca4d609d58297",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints"
    },
    {
      "id": "or-neon-endpoints-20261212",
      "url": "https://openrouter.ai/api/v1/models/google/gemini-4-neon/endpoints",
      "kind": "official-api",
      "scope": "google/gemini-4-neon 的公开 Endpoints 参数范围、限额和费率快照。不同路由可能返回不同合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "f558bc2d8707fb5061df1f1cc02b850ec8f749819026890917be8a7c2d5901fa",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/google/gemini-4-neon/endpoints"
    },
    {
      "id": "or-models-20261226",
      "url": "https://openrouter.ai/api/v1/models",
      "kind": "official-api",
      "scope": "OpenRouter Models 公共目录。精确 ID、推理参数、模态、工具和每 token 挂牌价。各端点另有独立费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models",
      "contentSha256": "0e2d0c3deda8da9dddf91ae987144b21bb6c8ed4b3a5e7d733f529e979f3f6db"
    },
    {
      "id": "or-replay-20261226",
      "url": "https://openrouter.ai/docs/guides/best-practices/reasoning-tokens.md",
      "kind": "official-doc",
      "scope": "OpenRouter Chat Completions 的多轮推理和工具调用历史须完整保留 reasoning_details。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/docs/guides/best-practices/reasoning-tokens.md",
      "contentSha256": "0a099663c36399467bc67d59c30b68dff086716eb9c68255f47b03cbb2d41396"
    },
    {
      "id": "or-moonshotai-kimi-k3-2-flash-20261226",
      "url": "https://openrouter.ai/api/v1/models/moonshotai/kimi-k3.2-flash/endpoints",
      "kind": "official-api",
      "scope": "moonshotai/kimi-k3.2-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/moonshotai/kimi-k3.2-flash/endpoints",
      "contentSha256": "49438d5c0afda5a50c5d9866601a93bcde59a67a0eff055dca07609059b2f3ec"
    },
    {
      "id": "or-tencent-hy4-1-flash-20261226",
      "url": "https://openrouter.ai/api/v1/models/tencent/hy4.1-flash/endpoints",
      "kind": "official-api",
      "scope": "tencent/hy4.1-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/tencent/hy4.1-flash/endpoints",
      "contentSha256": "925c4ac670fd57b14c9c54887cfe0e0a5a16e946c126878158f9cd766f01fde5"
    },
    {
      "id": "or-anthropic-claude-opus-5-6-20261226",
      "url": "https://openrouter.ai/api/v1/models/anthropic/claude-opus-5.6/endpoints",
      "kind": "official-api",
      "scope": "anthropic/claude-opus-5.6 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/anthropic/claude-opus-5.6/endpoints",
      "contentSha256": "74c48126ea8c6280e6a6dc78a7e2403af5ce26bdcbda22f538985d375256944d"
    },
    {
      "id": "or-anthropic-claude-sonnet-5-6-20261226",
      "url": "https://openrouter.ai/api/v1/models/anthropic/claude-sonnet-5.6/endpoints",
      "kind": "official-api",
      "scope": "anthropic/claude-sonnet-5.6 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/anthropic/claude-sonnet-5.6/endpoints",
      "contentSha256": "c657fb168c92e4b6faca40077fb701b44dfcaa4fbd82e75b568a380cce0d006a"
    },
    {
      "id": "or-google-gemini-helium-20261226",
      "url": "https://openrouter.ai/api/v1/models/google/gemini-helium/endpoints",
      "kind": "official-api",
      "scope": "google/gemini-helium 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/google/gemini-helium/endpoints",
      "contentSha256": "5d3aece5cf429ffef9c6d8202743bbbdf6e31e62fd24a1dc3c1d80bfb4faee98"
    },
    {
      "id": "or-mistralai-mistral-5-flash-20261226",
      "url": "https://openrouter.ai/api/v1/models/mistralai/mistral-5-flash/endpoints",
      "kind": "official-api",
      "scope": "mistralai/mistral-5-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/mistralai/mistral-5-flash/endpoints",
      "contentSha256": "9cf78f334e3f8eb07c459ba9f63ae33b60b431be11685c6d611cc22963f85297"
    },
    {
      "id": "or-mistralai-mistral-5-nano-20261226",
      "url": "https://openrouter.ai/api/v1/models/mistralai/mistral-5-nano/endpoints",
      "kind": "official-api",
      "scope": "mistralai/mistral-5-nano 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/mistralai/mistral-5-nano/endpoints",
      "contentSha256": "7e25a5d85118e240d9a998a467a25a8eb3f95933906f2cf99eb4d14c9f144bfc"
    },
    {
      "id": "or-deepseek-deepseek-v4-1-flash-1214-20261226",
      "url": "https://openrouter.ai/api/v1/models/deepseek/deepseek-v4.1-flash-1214/endpoints",
      "kind": "official-api",
      "scope": "deepseek/deepseek-v4.1-flash-1214 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/deepseek/deepseek-v4.1-flash-1214/endpoints",
      "contentSha256": "7dca42e8d91240d0b8b2be81a6036911c82c2ddd37646cb239e790c843c476a7"
    },
    {
      "id": "or-google-gemini-4-argon-20261226",
      "url": "https://openrouter.ai/api/v1/models/google/gemini-4-argon/endpoints",
      "kind": "official-api",
      "scope": "google/gemini-4-argon 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/google/gemini-4-argon/endpoints",
      "contentSha256": "15506cdeb6ea6b5193b6893546a96e3be0fc4ec8dc8bad4b6d91df4beeeb6215"
    },
    {
      "id": "or-qwen-qwen4-35b-a3b-20261226",
      "url": "https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints",
      "kind": "official-api",
      "scope": "qwen/qwen4-35b-a3b 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/qwen/qwen4-35b-a3b/endpoints",
      "contentSha256": "076d41688a8c6f5fcf9565353c82ba55cf1d6000b593662b28ff0174d02e55cf"
    },
    {
      "id": "or-z-ai-glm-5-3-20261226",
      "url": "https://openrouter.ai/api/v1/models/z-ai/glm-5.3/endpoints",
      "kind": "official-api",
      "scope": "z-ai/glm-5.3 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/z-ai/glm-5.3/endpoints",
      "contentSha256": "5ddb94e767d75793ffc74c448c004758c4bf4603c1d94a27ba11ba2c1e80c2f0"
    },
    {
      "id": "or-minimax-minimax-m3-1-flash-20261226",
      "url": "https://openrouter.ai/api/v1/models/minimax/minimax-m3.1-flash/endpoints",
      "kind": "official-api",
      "scope": "minimax/minimax-m3.1-flash 的公开端点。逐路核对输入、输出、工具限制及价格，实际分配随供给变化。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/minimax/minimax-m3.1-flash/endpoints",
      "contentSha256": "5dbee26f863540a0d8f02b8bc06355535bb711ba689ba4ff8c85cdaa329e68b0"
    },
    {
      "id": "or-baidu-ernie-5-5-flash-preview-free-20261226",
      "url": "https://openrouter.ai/api/v1/models/baidu/ernie-5.5-flash-preview:free/endpoints",
      "kind": "official-api",
      "scope": "baidu/ernie-5.5-flash-preview:free 本次未在 Models 目录列出。对应的 Endpoints API 返回 HTTP 404，仅用于移除该平台预设。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/baidu/ernie-5.5-flash-preview:free/endpoints"
    },
    {
      "id": "or-tencent-hy4-preview-20261226",
      "url": "https://openrouter.ai/api/v1/models/tencent/hy4-preview/endpoints",
      "kind": "official-api",
      "scope": "tencent/hy4-preview 本次未在 Models 目录列出。对应的 Endpoints API 返回 HTTP 404，仅用于移除该平台预设。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://openrouter.ai/api/v1/models/tencent/hy4-preview/endpoints"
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
    }
  ]
}
```
<!-- source-metadata:end -->
