# 智谱：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### glm53

- 入口：[glm53](https://docs.bigmodel.cn/cn/guide/models/text/glm-5.3.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`智谱原厂 GLM-5.3 参数；套餐与账号权限独立核对`。
### glm53-flash

- 入口：[glm53-flash](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`智谱原厂 Flash/FlashX 参数及中国区套餐限制`。
### glm-pricing

- 入口：[glm-pricing](https://docs.bigmodel.cn/cn/guide/start/pricing.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`智谱中国区按量 API；CNY 标准价，不含限时折扣`。
### glm-plan

- 入口：[glm-plan](https://docs.bigmodel.cn/cn/coding-plan/latest-model.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`中国区 GLM Coding Plan 文档（Claude Code 走 open.bigmodel.cn/api/anthropic）；国际 api.z.ai 可用性另核`。

### glm-plan-intl

- 入口：[glm-plan-intl](https://docs.z.ai/devpack/latest-model.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Z.AI 国际 GLM Coding Plan 文档（Claude Code 走 api.z.ai/api/anthropic）`。

### glm52-cn-api

- 入口：[glm52-cn-api](https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：智谱中国原厂通用 Chat API；GLM5.2 的 effort 参数合同，不能证明国际套餐权限。

### glm52-intl-api

- 入口：[glm52-intl-api](https://docs.z.ai/api-reference/llm/chat-completion.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Z.AI 国际原厂 Chat API 的 GLM5.2 effort 合同；套餐实际账号权限另核。

### zhipu-glm-4-6-page

- 入口：[zhipu-glm-4-6-page](https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：智谱开放平台 GLM-4.6 型号页；2026-10-05 只核对「能力支持」中的 Function Calling。

### zhipu-glm-4-7-page

- 入口：[zhipu-glm-4-7-page](https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：智谱开放平台 GLM-4.7 系列页（含 GLM-4.7-FlashX 页签）；2026-10-05 只核对系列「能力支持」中的 Function Calling。

### zhipu-model-overview

- 入口：[zhipu-model-overview](https://docs.bigmodel.cn/cn/guide/start/model-overview.md)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：智谱开放平台模型概览；GLM-4.7-FlashX 条目指向 GLM-4.7 系列页。

## 已知边界与核验说明

国内官方价格页确认 5.3/Flash/FlashX 为 8/28、0.8/2.8、2/7 元/百万 tokens。官网给出的窗口简写 1M/128K 未直接作为跨接入面字节级精确值证明；本次不改已有换算。低/高/max、默认 max 和始终思考已核对。Coding Plan 提供 5.3 与 Flash，不提供 FlashX；国际套餐端点的账号实际可用性仍需验证。

2026-10-05 Anthropic 协议思考强度核对：`glm-plan`（国内）与 `glm-plan-intl`（国际）两页「如何切换 effort」一节明文写出：Claude Code 使用 `thinking.type` 与 `output_config.effort`，Codex 使用 `reasoning.effort`；优先级为显式 effort > thinking 开关 > 默认 max；`thinking.type` 未传 / `true` / `enabled` / `adaptive` 按默认 max 处理，`false` / `disabled` / `none` / `off` 转为 low；effort `minimal` / `light` / `low` → low，`medium` / `high` → high，`xhigh` / `max` / `ultra` → max，其他未知值回退 max。`budget_tokens` 不在这张表的控制项里。据此在两个 anthropic-messages 接入面（`zhipu`、`zhipu-coding`）的 GLM-5.3 系列条目与 GLM-5.3 系列规格的 anthropic-messages 协议 profile 上声明 `adaptiveThinking`，客户端改用 `output_config.effort` 表达档位。两页属于 Coding Plan 文档：`zhipu-coding` 的 GLM-5.3 / 5.3-Flash 与规格中的这两个型号直接对应；`zhipu`（按量 API Key）与 FlashX 按同一 /api/anthropic 端点推定，API Key 账号实测待补，故未列入这些条目的已核字段。官网 Claude API 兼容页（`/cn/guide/develop/claude/introduction`）没有列出思考参数。

2026-10-05 工具调用核对：以上 `zhipu-glm-4-6-page`、`zhipu-glm-4-7-page`、`zhipu-model-overview` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-11-16 GLM Legal 核对

官网 Flash/FlashX 型号页新增精确 Model Code `glm-5.3-flashx-legal`，总览给出独立法律模型条目。窗口 1M、输出 128K 依既有十进制保守约定记为 1000000/128000；不是官网明文逐 token 整数。法律模型暂保守声明文本、推理与工具能力，没有把同页通用多模态介绍当作其专用视觉合同。

国内按量标准价 CNY 2/7、缓存命中 0.57 元/百万 tokens；缓存存储限时免费不作为永久零价。文本参数遵循同页 GLM-5.3 合同：思考始终开启，low/high/max、默认 max。官网 Legal 页只明确链接 Chat Completion API，Claude 兼容页没有列 Legal 专属参数；不将既有 FlashX 的端点推定扩大为新型号的 `adaptiveThinking` 证明。本批仅补精确规格与独立核验的 OpenRouter 接入，没有加入本仓 Anthropic 协议的智谱直连 Provider。官网套餐仅明列 Flash，未据此将 Legal 加入 Coding Plan；没有做按量 Key 账号实测。

### glm-legal-20261116

- 入口：[glm-legal-20261116](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md。
- 适用范围：智谱原厂 GLM-5.3-FlashX-Legal 精确代码与同页文本参数合同；套餐名单单独判断。

### glm-legal-pricing-20261116

- 入口：[glm-legal-pricing-20261116](https://docs.bigmodel.cn/cn/guide/start/pricing.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://docs.bigmodel.cn/cn/guide/start/pricing.md。
- 适用范围：智谱国内 Legal 按量标准价 CNY/百万 tokens；缓存存储限时免费。

## 2026-12-12 增量核查

### glm54-cn-20261212

- 入口：[glm54-cn-20261212](https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md。
- 适用范围：智谱国内型号、原厂上下文及输出简写、模态、工具与 JSON 能力。

### glm54-cn-migration-20261212

- 入口：[glm54-cn-migration-20261212](https://docs.bigmodel.cn/cn/guide/start/migrate-to-glm-new.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.bigmodel.cn/cn/guide/start/migrate-to-glm-new.md。
- 适用范围：国内 Chat Completions 迁移、采样默认值、强制思考和保留式思考语义。

### glm54-cn-anthropic-20261212

- 入口：[glm54-cn-anthropic-20261212](https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md。
- 适用范围：国内 API Key 在 open.bigmodel.cn 的 Anthropic 兼容端点示例，精确模型 glm-5.4。

### glm54-cn-pricing-20261212

- 入口：[glm54-cn-pricing-20261212](https://docs.bigmodel.cn/cn/guide/start/pricing.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.bigmodel.cn/cn/guide/start/pricing.md。
- 适用范围：智谱国内 API 按量 CNY 标准价及缓存存储限时免费。

### glm54-intl-plan-20261212

- 入口：[glm54-intl-plan-20261212](https://docs.z.ai/devpack/latest-model.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.z.ai/devpack/latest-model.md。
- 适用范围：Z.AI 国际套餐型号、api.z.ai Anthropic 接入、思考强度和 Claude Code 的长窗口配置说明。

### glm54-cn-plan-20261212

- 入口：[glm54-cn-plan-20261212](https://docs.bigmodel.cn/cn/coding-plan/latest-model.md)。
- 读取日期：2026-12-12，状态：`fetched`，最终地址：https://docs.bigmodel.cn/cn/coding-plan/latest-model.md。
- 适用范围：智谱国内套餐、Claude Code endpoint 和 effort 映射，以及 512000 推荐客户端窗口。

## 2026-12-26 旧记录逐项复核

按量原厂、国际 Coding Plan 与共享规格分别核对。窗口和输出使用 K、M 简写时，注明当前采用的预算换算，不据此宣称精确整数。

### zhipu-46v-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-4.6v.md)（`fetched`）。GLM-4.6V 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-5v-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5v-turbo.md)（`fetched`）。GLM-5V-TURBO 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-cn-api-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md)（`fetched`）。智谱中国兼容 Anthropic 的接口与映射说明，不作为国际套餐授权证明。

### zhipu-coding-review-20261226

[官方原文](https://docs.z.ai/devpack/overview.md)（`fetched`）。国际 GLM Coding Plan 服务说明的支持范围，独立于国内按量 API。

### zhipu-context-review-20261226

[官方原文](https://docs.z.ai/devpack/faq.md)（`fetched`）。国际 GLM Coding Plan 的公开 FAQ，列明当期套餐支持模型。

### zhipu-current-api-review-20261226

[官方原文](https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md)（`fetched`）。智谱中国 Chat Completions 的精确模型名、最大输出与思考控制。Anthropic 协议的用法独立核验。

### zhipu-embed-api-review-20261226

[官方原文](https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md)（`fetched`）。文本嵌入 API 的精确 ID、单条与批次限制及可选向量维度。

### zhipu-embedding-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/embedding/embedding-3.md)（`fetched`）。Embedding-3 的 8K 窗口、单条文本与批次数量、默认维度和输入原价。

### zhipu-glm-4-6-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md)（`fetched`）。GLM-4.6 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-glm-4-7-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md)（`fetched`）。GLM-4.7 与 GLM-4.7-FlashX 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-glm-5-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-5.md)（`fetched`）。GLM-5 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-glm-5-1-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-5.1.md)（`fetched`）。GLM-5.1 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-glm-5-2-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2.md)（`fetched`）。GLM-5.2 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

### zhipu-plan-review-20261226

[官方原文](https://docs.z.ai/devpack/latest-model.md)（`fetched`）。国际 Coding Plan 的切换模型说明。未列出的旧档位仍需账户核验。

### zhipu-price-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/start/pricing.md)（`fetched`）。智谱中国按量价格及历史价表，包含输入长度、输出长度、缓存读和限时免费存储。历史价格不证明服务可用。

### zhipu-turbo-review-20261226

[官方原文](https://docs.bigmodel.cn/cn/guide/models/text/glm-5-turbo.md)（`fetched`）。GLM-5-TURBO 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。

## 2026-12-26 目录与源码复核（批次 152）

ZCode 的普通 API、国际套餐和 Start Plan 模板分别核查。内置选择与账号的实际许可分开记录。

### v152-glm-builtin

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/config/provider/zcode-builtin.json)（`fetched`）。ZCode 官方配置 revision 53。按同一端点和认证模板核查 Z.AI Coding Plan 的内置模型目录及旧选项开关。

### v152-glm-evidence

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/research/builtin-provider-model-evidence-2026-08.md)（`fetched`）。ZCode 2026-08 的历史套餐配置和模型能力边界，不作为当前可用性证明。

### v152-glm-faq

[官方来源](https://docs.z.ai/devpack/faq.md)（`fetched`）。国际 GLM Coding Plan FAQ 给出所有订阅均支持的模型，未说明其他旧 ID 的存量权益。

### v152-glm-feedback

[官方来源](https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md)（`fetched`）。GLM-4.7 和 FlashX 型号说明，不授权派生的独立别名。

### v152-glm-mode

[官方来源](https://docs.bigmodel.cn/cn/guide/capabilities/thinking-mode.md)（`fetched`）。智谱思考模式文档。GLM-4.7 支持默认思考和按轮控制，未单独证明带 thinking 后缀的调用名。

### v152-glm-official

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/packages/shared/src/official-glm-model-id.ts)（`fetched`）。ZCode 官方型号规范表，按完整名称匹配，不能把模型思考模式当作独立型号。

### v152-glm-presets

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/model-provider-presets.md)（`fetched`）。ZCode 的供应商配置说明包含旧静态名单，并说明手动添加不改变服务端权益。

### v152-z-anthropic

[官方来源](https://api.z.ai/api/anthropic/v1/models)（`unreadable`）。国际 Anthropic 兼容端点返回 HTTP 200，但业务响应 success=false、code=1001，未获授权。

### v152-z-api-list

[官方来源](https://open.bigmodel.cn/api/paas/v4/models)（`unreadable`）。国内模型目录请求返回 HTTP 401，未取得可用名称清单。

### v152-z-plan-list

[官方来源](https://api.z.ai/api/coding/paas/v4/models)（`unreadable`）。国际 Coding Plan 的兼容目录查询返回 HTTP 401，未取得账号可选模型。

## 2026-12-26 批次 154 核查

复读 [ZCode 规则](#v152-glm-builtin)的 modelRules 与 modelApiRules。GLM-4.7 和 GLM-5-Turbo 各有专用模型表达式和 Anthropic Messages 思考开关映射。前者的客户端窗口与输出预算为 200000、131072，后者为 200000、64000。预算只用于本地规划，未作为账户硬上限登记。

### zcode-maintenance-v154

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/builtin-provider-maintenance/current-state.md)（`fetched`）。ZCode 内置配置说明。Z.AI 订阅 API、标准 API 和登录后的个人版等由不同模板管理，默认启用状态不等于型号实际可用性。

### zcode-turbo-switch-v154

[官方来源](https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/steps/todo-126-glm-flash-pdf-and-coding-plan-turbo-defaults.md)（`fetched`）。GLM-5-Turbo 在订阅 API 模板中的默认关闭机制，既有实例和手动配置不等同于默认成员。

### zai-switch-v154

[官方来源](https://docs.z.ai/devpack/latest-model.md)（`fetched`）。国际套餐模型切换文档列明 Claude Code 使用 Anthropic 兼容协议，其他客户端可能使用不同的接口。

### zai-keys-v154

[官方来源](https://docs.z.ai/devpack/notice/api-key-management.md)（`fetched`）。国际站从 2026-10-16 起按密钥类型核算额度，同一个兼容地址本身不能证明套餐权益。

## 2026-12-26 批次 158 来源补录

### glm-cn-price-v158

[官方正文](https://docs.bigmodel.cn/cn/guide/start/pricing.md) · 2026-12-26 · `fetched`。中国按量现行总价表。GLM-5.2 入、出、缓存读分别为 8、28、2 元/百万 token，存储限期免费，GLM-4.6 无精确价格条目。

### glm54-coding-model-switch-v158

[官方正文](https://docs.z.ai/devpack/latest-model.md) · 2026-12-26 · `fetched`。国际套餐 Claude Code 切换指南。示例为可选的 glm-5.4[1m]，1000000 是客户端压缩配置，不推出普通短名或其他模型的套餐硬限。

### glm54-card-v158

[官方正文](https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md) · 2026-12-26 · `fetched`。GLM-5.4 型号明示 1M/128K 和推荐采样、强制思考。推荐参数和兼容接口默认值分开。

## 2026-12-26 批次 159 精确输出与套餐计价复核

### glm-cn-output-matrix-v159

[官方正文](https://docs.bigmodel.cn/cn/guide/start/concept-param.md#max_tokens) · 2026-12-26 · `fetched`。国内标准模型逐精确 ID 的最大与默认 max_tokens 表，链接自国内 Chat Completions 参数参考。适用 V2 模型事实，Anthropic 兼容请求与海外套餐上限另核。

### glm-cn-overview-v159

[官方正文](https://docs.bigmodel.cn/cn/guide/start/model-overview.md) · 2026-12-26 · `fetched`。国内平台模型总览，保留旧型号的模型卡和 1M、200K、128K 窗口说明。当前目录未承诺个别端点或账号权限。

### glm-cn-launch-v159

[官方正文](https://docs.bigmodel.cn/cn/update/new-releases.md) · 2026-12-26 · `fetched`。国内正式发布记录，12 月 2 日明确 GLM-5.4 支持标准 API 和 Anthropic Messages，型号总窗口 1M 与最大输出 128K。

### glm-cn-tariff-v159

[官方正文](https://docs.bigmodel.cn/cn/guide/start/pricing.md) · 2026-12-26 · `fetched`。国内按量元/百万 token 价表及按长度阶梯。所列缓存存储限时免费，常规费率与限免截止日未列。

### glm-cn-messages-v159

[官方正文](https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md) · 2026-12-26 · `fetched`。国内 Anthropic Messages 兼容调用指南，样例使用 glm-5.4 与 glm-5.2。示例 max_tokens 1024 仅为请求长度参数。

### glm-cn-messages-map-v159

[官方正文](https://docs.bigmodel.cn/cn/coding-plan/latest-model.md) · 2026-12-26 · `fetched`。国内套餐 Claude Code 的 GLM-5.4 effort 转换与客户端自动压缩。adaptive 作为已开启，禁用转换成 low；配置示例不声明按量 Key 上限或价格。

### glm-intl-credits-v159

[官方正文](https://docs.z.ai/devpack/overview.md) · 2026-12-26 · `fetched`。国际个人 Coding Plan 支持的三条精确型号、输入/缓存/输出的积分公式、非高峰扣量及 GLM-5.3-Flash 的限时折扣。该页没有单次最大 token 限额。

### glm-intl-messages-v159

[官方正文](https://docs.z.ai/devpack/latest-model.md) · 2026-12-26 · `fetched`。国际套餐 Claude Code/Goose 使用 api.z.ai/api/anthropic。1M 工具示例使用 glm-5.4[1m]。示例客户端窗口不证明裸 ID 或单次账户限额。

### glm-cn-fees-20261228

[官方原文](https://docs.bigmodel.cn/cn/guide/start/pricing.md) · 2026-12-28 · `fetched`。国内 GLM-5.3 和 GLM-5.3-Flash 按量输入、输出和缓存命中单价。表中限免项目为缓存存储。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "zhipu",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "glm53",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.3.md",
      "kind": "official-doc",
      "scope": "智谱原厂 GLM-5.3 参数；套餐与账号权限独立核对",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "2ae550297e839b51498db0f487d9ba5cb0c44f996236546d0eb2e07ce43ef8d8",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.3.md"
    },
    {
      "id": "glm53-flash",
      "url": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md",
      "kind": "official-doc",
      "scope": "智谱原厂 Flash/FlashX 参数及中国区套餐限制",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "d9e2d56363f9e04e18c5bb60756edffaf565d2ccb28c420552da2ead3eecef9c",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md"
    },
    {
      "id": "glm-pricing",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "智谱中国区按量 API；CNY 标准价，不含限时折扣",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "7224d9566404ed86a97dbfb41cf1703f1f31a25d2b4e91953018ceb5be638d0b",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md"
    },
    {
      "id": "glm-plan",
      "url": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md",
      "kind": "official-doc",
      "scope": "中国区 GLM Coding Plan 文档（Claude Code 走 open.bigmodel.cn/api/anthropic）；国际 api.z.ai 可用性另核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "d5c5eb7ef0ddf5a89128018fffb1d96a7e4a6745c8c16dc53c5c4453e59891fc",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md"
    },
    {
      "id": "glm-plan-intl",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "scope": "Z.AI 国际 GLM Coding Plan 文档（Claude Code 走 api.z.ai/api/anthropic）",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "4cc2c1a526a96efbe4c9d90be887fd07dc93a49d6c23b2cd1884899f822aea43",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md"
    },
    {
      "id": "glm52-cn-api",
      "url": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md",
      "kind": "official-doc",
      "scope": "智谱中国原厂通用 Chat API；GLM5.2 的 effort 参数合同，不能证明国际套餐权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "9844803948f2c1fd80562d9c617b7cb9bc0ddbac66e97db7a3d65279c9753a8a",
      "resolvedUrl": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md"
    },
    {
      "id": "glm52-intl-api",
      "url": "https://docs.z.ai/api-reference/llm/chat-completion.md",
      "kind": "official-doc",
      "scope": "Z.AI 国际原厂 Chat API 的 GLM5.2 effort 合同；套餐实际账号权限另核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "b05ada5d25382772edafd1b12dd2ead1da430a8817b5b748f2fb8dee2d7a6c10",
      "resolvedUrl": "https://docs.z.ai/api-reference/llm/chat-completion.md"
    },
    {
      "id": "zhipu-glm-4-6-page",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md",
      "kind": "official-doc",
      "scope": "智谱开放平台 GLM-4.6 型号页；2026-10-05 只核对「能力支持」中的 Function Calling",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "07cdc1b271155ccf16d43a1c21b6c690e32c826c902fa92bac9f4cab367f53e6",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md"
    },
    {
      "id": "zhipu-glm-4-7-page",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md",
      "kind": "official-doc",
      "scope": "智谱开放平台 GLM-4.7 系列页（含 GLM-4.7-FlashX 页签）；2026-10-05 只核对系列「能力支持」中的 Function Calling",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "25ce7e68aa5afe76ee9d768f2556ff0a9577020244f8edc42a599eec181e41ba",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md"
    },
    {
      "id": "zhipu-model-overview",
      "url": "https://docs.bigmodel.cn/cn/guide/start/model-overview.md",
      "kind": "official-doc",
      "scope": "智谱开放平台模型概览；GLM-4.7-FlashX 条目指向 GLM-4.7 系列页",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "0b00f14c6071ef69fe48956d1199f534652309d63e859fae04c602dd734c6466",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/model-overview.md"
    },
    {
      "id": "glm-legal-20261116",
      "url": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md",
      "kind": "official-doc",
      "scope": "智谱原厂 GLM-5.3-FlashX-Legal 精确代码与同页文本参数合同；套餐名单单独判断",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "95df0dbf84d3ba3f95f51e210d20d67a44a7c71d0c468b62f8878f53264c9b3d",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash.md"
    },
    {
      "id": "glm-legal-pricing-20261116",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "智谱国内 Legal 按量标准价 CNY/百万 tokens；缓存存储限时免费",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "615f8993915c2aea98f5ed05b401a7701dc0381db7325553fadd680e71bec70b",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md"
    },
    {
      "id": "glm54-cn-20261212",
      "url": "https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md",
      "kind": "official-doc",
      "scope": "智谱国内型号、原厂上下文及输出简写、模态、工具与 JSON 能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "2416a7d7af60b9e257ba80fe973ee116418c4278b11726f82901ed8bb5b5588b",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md"
    },
    {
      "id": "glm54-cn-migration-20261212",
      "url": "https://docs.bigmodel.cn/cn/guide/start/migrate-to-glm-new.md",
      "kind": "official-doc",
      "scope": "国内 Chat Completions 迁移、采样默认值、强制思考和保留式思考语义。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "8713cc9d8b1b9a918a9f9edc5163f94db14145d6a97986bd1ec1ba38104deda6",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/migrate-to-glm-new.md"
    },
    {
      "id": "glm54-cn-anthropic-20261212",
      "url": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md",
      "kind": "official-doc",
      "scope": "国内 API Key 在 open.bigmodel.cn 的 Anthropic 兼容端点示例，精确模型 glm-5.4。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "5bbb149298f9d554513ce7b6b47eda9d0d262cd44a20806460016ca45fb18834",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md"
    },
    {
      "id": "glm54-cn-pricing-20261212",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "智谱国内 API 按量 CNY 标准价及缓存存储限时免费。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "8eec145238af85adadb9c8e6ce9c86dde89c5f069e16015818c3cfb51c2477f0",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md"
    },
    {
      "id": "glm54-intl-plan-20261212",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "scope": "Z.AI 国际套餐型号、api.z.ai Anthropic 接入、思考强度和 Claude Code 的长窗口配置说明。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "381b55ebb90be3d125d292874b22ef63d4ab35124e81382b68579fb577d47c94",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md"
    },
    {
      "id": "glm54-cn-plan-20261212",
      "url": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md",
      "kind": "official-doc",
      "scope": "智谱国内套餐、Claude Code endpoint 和 effort 映射，以及 512000 推荐客户端窗口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-12",
      "contentSha256": "f1818873b448add5a4907277e5eef43e647e5c939f69e6cdf0de55eecb0ea6d9",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md"
    },
    {
      "id": "zhipu-46v-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-4.6v.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-4.6v.md",
      "kind": "official-doc",
      "scope": "GLM-4.6V 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b8c30cbe640b738688e0ced95f85d173e7fbc7b4fd1a40a8c59e22f2552ad4bc"
    },
    {
      "id": "zhipu-5v-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5v-turbo.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/vlm/glm-5v-turbo.md",
      "kind": "official-doc",
      "scope": "GLM-5V-TURBO 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "4017de828926a98e8b998b0fcdae5818cd2e51b86b262923804876522865bfe4"
    },
    {
      "id": "zhipu-cn-api-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md",
      "kind": "official-doc",
      "scope": "智谱中国兼容 Anthropic 的接口与映射说明，不作为国际套餐授权证明。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5bbb149298f9d554513ce7b6b47eda9d0d262cd44a20806460016ca45fb18834"
    },
    {
      "id": "zhipu-coding-review-20261226",
      "url": "https://docs.z.ai/devpack/overview.md",
      "resolvedUrl": "https://docs.z.ai/devpack/overview.md",
      "kind": "official-doc",
      "scope": "国际 GLM Coding Plan 服务说明的支持范围，独立于国内按量 API。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "18195ccda754633ab387283bf738013c3ef841ea1ff78054190747c191378dd3"
    },
    {
      "id": "zhipu-context-review-20261226",
      "url": "https://docs.z.ai/devpack/faq.md",
      "resolvedUrl": "https://docs.z.ai/devpack/faq.md",
      "kind": "official-doc",
      "scope": "国际 GLM Coding Plan 的公开 FAQ，列明当期套餐支持模型。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5f0ad34cc3ba47c493be31b4dc1c7e7fd851162ea90825e3d0d10ad823aa2570"
    },
    {
      "id": "zhipu-current-api-review-20261226",
      "url": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md",
      "resolvedUrl": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E5%AF%B9%E8%AF%9D%E8%A1%A5%E5%85%A8.md",
      "kind": "official-doc",
      "scope": "智谱中国 Chat Completions 的精确模型名、最大输出与思考控制。Anthropic 协议的用法独立核验。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "16be7a490329c3c48d5548647aab08f2179a2e64096ef73650fb9412cecff07c"
    },
    {
      "id": "zhipu-embed-api-review-20261226",
      "url": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md",
      "resolvedUrl": "https://docs.bigmodel.cn/api-reference/%E6%A8%A1%E5%9E%8B-api/%E6%96%87%E6%9C%AC%E5%B5%8C%E5%85%A5.md",
      "kind": "official-doc",
      "scope": "文本嵌入 API 的精确 ID、单条与批次限制及可选向量维度。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "af2c4cdef4bb707388bf9154ccb5f37284babed0f326c72a0d2e6f5bfad9228a"
    },
    {
      "id": "zhipu-embedding-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/embedding/embedding-3.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/embedding/embedding-3.md",
      "kind": "official-doc",
      "scope": "Embedding-3 的 8K 窗口、单条文本与批次数量、默认维度和输入原价。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c7843cdea3ff4abfc9695f1672813aefb85a51e95d99f47ba412dda092a72273"
    },
    {
      "id": "zhipu-glm-4-6-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.6.md",
      "kind": "official-doc",
      "scope": "GLM-4.6 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b6ae5f80da5bccd5a4b69ef5ba00ad48bb540605e836b0a5e6e4bd89ad39e4d0"
    },
    {
      "id": "zhipu-glm-4-7-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md",
      "kind": "official-doc",
      "scope": "GLM-4.7 与 GLM-4.7-FlashX 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "990e91daa0e3dcd493ffc7bea01d4cbabcdc716a63cb2aa3c482f54225a14387"
    },
    {
      "id": "zhipu-glm-5-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.md",
      "kind": "official-doc",
      "scope": "GLM-5 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "83b8b46e305b534c13500303a0ce278f6fec3f6dc2412727b222c471ac5ee204"
    },
    {
      "id": "zhipu-glm-5-1-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.1.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.1.md",
      "kind": "official-doc",
      "scope": "GLM-5.1 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "86581f11064b7eebce56507876b270bfeb0fa7dd4747bee66c1b5b8b25d2cf3e"
    },
    {
      "id": "zhipu-glm-5-2-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5.2.md",
      "kind": "official-doc",
      "scope": "GLM-5.2 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "4cc00ef3586af9543ed2d87b20e5c3e20d2f5a465ce0232eed04d050490447ca"
    },
    {
      "id": "zhipu-plan-review-20261226",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "scope": "国际 Coding Plan 的切换模型说明。未列出的旧档位仍需账户核验。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "381b55ebb90be3d125d292874b22ef63d4ab35124e81382b68579fb577d47c94"
    },
    {
      "id": "zhipu-price-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "智谱中国按量价格及历史价表，包含输入长度、输出长度、缓存读和限时免费存储。历史价格不证明服务可用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8eec145238af85adadb9c8e6ce9c86dde89c5f069e16015818c3cfb51c2477f0"
    },
    {
      "id": "zhipu-turbo-review-20261226",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5-turbo.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-5-turbo.md",
      "kind": "official-doc",
      "scope": "GLM-5-TURBO 的原厂型号说明、输入模态和窗口。未将型号页上限视为套餐限额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8a283efa4a7873c58bd4cd52a513b1b3a887fa84433a6390d1f719edaaa0d2b0"
    },
    {
      "id": "v152-glm-builtin",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/config/provider/zcode-builtin.json",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/config/provider/zcode-builtin.json",
      "kind": "official-repository",
      "scope": "ZCode 官方配置 revision 53。按同一端点和认证模板核查 Z.AI Coding Plan 的内置模型目录及旧选项开关。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a62f7b29069bf9911eff5c326ccbe603c1679f0be9358cb5cf9ad7cc8448326b"
    },
    {
      "id": "v152-glm-evidence",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/research/builtin-provider-model-evidence-2026-08.md",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/research/builtin-provider-model-evidence-2026-08.md",
      "kind": "official-repository",
      "scope": "ZCode 2026-08 的历史套餐配置和模型能力边界，不作为当前可用性证明。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "94fe297b2e12d9cca3c141967737f38345d7121be026c0c869ff5aa7589e1240"
    },
    {
      "id": "v152-glm-faq",
      "url": "https://docs.z.ai/devpack/faq.md",
      "resolvedUrl": "https://docs.z.ai/devpack/faq.md",
      "kind": "official-doc",
      "scope": "国际 GLM Coding Plan FAQ 给出所有订阅均支持的模型，未说明其他旧 ID 的存量权益。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5f0ad34cc3ba47c493be31b4dc1c7e7fd851162ea90825e3d0d10ad823aa2570"
    },
    {
      "id": "v152-glm-feedback",
      "url": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/text/glm-4.7.md",
      "kind": "official-doc",
      "scope": "GLM-4.7 和 FlashX 型号说明，不授权派生的独立别名。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8a7fdf93263f176e9eb0569571772f5c6931abb5afbb4e9a620b9bb5c4c17aae"
    },
    {
      "id": "v152-glm-mode",
      "url": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking-mode.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/capabilities/thinking-mode.md",
      "kind": "official-doc",
      "scope": "智谱思考模式文档。GLM-4.7 支持默认思考和按轮控制，未单独证明带 thinking 后缀的调用名。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "755a8b2e7ee1ca397062a01ed48063835adcde756a675d1429ac7fc099d09117"
    },
    {
      "id": "v152-glm-official",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/packages/shared/src/official-glm-model-id.ts",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/packages/shared/src/official-glm-model-id.ts",
      "kind": "official-repository",
      "scope": "ZCode 官方型号规范表，按完整名称匹配，不能把模型思考模式当作独立型号。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "1cd1c586336a919fc953dd03ffe65cd90b34723003cb147b3e45748811f4bdd0"
    },
    {
      "id": "v152-glm-presets",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/model-provider-presets.md",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/model-provider-presets.md",
      "kind": "official-repository",
      "scope": "ZCode 的供应商配置说明包含旧静态名单，并说明手动添加不改变服务端权益。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "eab851abfe158a73de47a1b46f90a1bd1ddbe0060ed7ad3cb543bd9ea88b8b98"
    },
    {
      "id": "v152-z-anthropic",
      "url": "https://api.z.ai/api/anthropic/v1/models",
      "resolvedUrl": "https://api.z.ai/api/anthropic/v1/models",
      "kind": "official-api",
      "scope": "国际 Anthropic 兼容端点返回 HTTP 200，但业务响应 success=false、code=1001，未获授权。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-z-api-list",
      "url": "https://open.bigmodel.cn/api/paas/v4/models",
      "resolvedUrl": "https://open.bigmodel.cn/api/paas/v4/models",
      "kind": "official-api",
      "scope": "国内模型目录请求返回 HTTP 401，未取得可用名称清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-z-plan-list",
      "url": "https://api.z.ai/api/coding/paas/v4/models",
      "resolvedUrl": "https://api.z.ai/api/coding/paas/v4/models",
      "kind": "official-api",
      "scope": "国际 Coding Plan 的兼容目录查询返回 HTTP 401，未取得账号可选模型。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "zcode-maintenance-v154",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/builtin-provider-maintenance/current-state.md",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/builtin-provider-maintenance/current-state.md",
      "kind": "official-repository",
      "scope": "ZCode 内置配置说明。Z.AI 订阅 API、标准 API 和登录后的个人版等由不同模板管理，默认启用状态不等于型号实际可用性。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "e99a543e77ca94666e714f49542da05255e18ba69fae128b6c75546d582dbb4a"
    },
    {
      "id": "zcode-turbo-switch-v154",
      "url": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/steps/todo-126-glm-flash-pdf-and-coding-plan-turbo-defaults.md",
      "resolvedUrl": "https://github.com/zai-org/ZCode/blob/82a618d43999f50b22115cfba5d602ec2c6b9e8b/docs/working-memory/provider-refactor/steps/todo-126-glm-flash-pdf-and-coding-plan-turbo-defaults.md",
      "kind": "official-repository",
      "scope": "GLM-5-Turbo 在订阅 API 模板中的默认关闭机制，既有实例和手动配置不等同于默认成员。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "3d282d87af1dbc559e708c53db3722de3130e58553466f24df667eb4f1b029d7"
    },
    {
      "id": "zai-switch-v154",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "scope": "国际套餐模型切换文档列明 Claude Code 使用 Anthropic 兼容协议，其他客户端可能使用不同的接口。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "381b55ebb90be3d125d292874b22ef63d4ab35124e81382b68579fb577d47c94"
    },
    {
      "id": "zai-keys-v154",
      "url": "https://docs.z.ai/devpack/notice/api-key-management.md",
      "resolvedUrl": "https://docs.z.ai/devpack/notice/api-key-management.md",
      "kind": "official-doc",
      "scope": "国际站从 2026-10-16 起按密钥类型核算额度，同一个兼容地址本身不能证明套餐权益。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5ef47237932a8fbd74fb70104070ee741749d68686ae683798f51ee45003a1a1"
    },
    {
      "id": "glm-cn-price-v158",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "中国按量现行总价表。GLM-5.2 入、出、缓存读分别为 8、28、2 元/百万 token，存储限期免费，GLM-4.6 无精确价格条目。",
      "contentSha256": "8eec145238af85adadb9c8e6ce9c86dde89c5f069e16015818c3cfb51c2477f0"
    },
    {
      "id": "glm54-coding-model-switch-v158",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "国际套餐 Claude Code 切换指南。示例为可选的 glm-5.4[1m]，1000000 是客户端压缩配置，不推出普通短名或其他模型的套餐硬限。",
      "contentSha256": "381b55ebb90be3d125d292874b22ef63d4ab35124e81382b68579fb577d47c94"
    },
    {
      "id": "glm54-card-v158",
      "url": "https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/models/glm-5.4.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "scope": "GLM-5.4 型号明示 1M/128K 和推荐采样、强制思考。推荐参数和兼容接口默认值分开。",
      "contentSha256": "2416a7d7af60b9e257ba80fe973ee116418c4278b11726f82901ed8bb5b5588b"
    },
    {
      "id": "glm-cn-output-matrix-v159",
      "url": "https://docs.bigmodel.cn/cn/guide/start/concept-param.md#max_tokens",
      "kind": "official-doc",
      "scope": "国内标准模型逐精确 ID 的最大与默认 max_tokens 表，链接自国内 Chat Completions 参数参考。适用 V2 模型事实，Anthropic 兼容请求与海外套餐上限另核。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/concept-param.md?view=20261226",
      "contentSha256": "fff9576265f5fff561fae545ab00fd58fe890e98d3c432458a619e59c32036ee"
    },
    {
      "id": "glm-cn-overview-v159",
      "url": "https://docs.bigmodel.cn/cn/guide/start/model-overview.md",
      "kind": "official-doc",
      "scope": "国内平台模型总览，保留旧型号的模型卡和 1M、200K、128K 窗口说明。当前目录未承诺个别端点或账号权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/model-overview.md",
      "contentSha256": "77f8b1b6991a3f2e6bcd8c8ca1e880c2894297e218dfcecfe8d2a585f3306c51"
    },
    {
      "id": "glm-cn-launch-v159",
      "url": "https://docs.bigmodel.cn/cn/update/new-releases.md",
      "kind": "official-doc",
      "scope": "国内正式发布记录，12 月 2 日明确 GLM-5.4 支持标准 API 和 Anthropic Messages，型号总窗口 1M 与最大输出 128K。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/update/new-releases.md",
      "contentSha256": "10ff0f10039e63425aa36908811863da01f772643cde0f4e689487f64c6e087a"
    },
    {
      "id": "glm-cn-tariff-v159",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "国内按量元/百万 token 价表及按长度阶梯。所列缓存存储限时免费，常规费率与限免截止日未列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "contentSha256": "8eec145238af85adadb9c8e6ce9c86dde89c5f069e16015818c3cfb51c2477f0"
    },
    {
      "id": "glm-cn-messages-v159",
      "url": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md",
      "kind": "official-doc",
      "scope": "国内 Anthropic Messages 兼容调用指南，样例使用 glm-5.4 与 glm-5.2。示例 max_tokens 1024 仅为请求长度参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/develop/claude/introduction.md",
      "contentSha256": "5bbb149298f9d554513ce7b6b47eda9d0d262cd44a20806460016ca45fb18834"
    },
    {
      "id": "glm-cn-messages-map-v159",
      "url": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md",
      "kind": "official-doc",
      "scope": "国内套餐 Claude Code 的 GLM-5.4 effort 转换与客户端自动压缩。adaptive 作为已开启，禁用转换成 low；配置示例不声明按量 Key 上限或价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/coding-plan/latest-model.md",
      "contentSha256": "f1818873b448add5a4907277e5eef43e647e5c939f69e6cdf0de55eecb0ea6d9"
    },
    {
      "id": "glm-intl-credits-v159",
      "url": "https://docs.z.ai/devpack/overview.md",
      "kind": "official-doc",
      "scope": "国际个人 Coding Plan 支持的三条精确型号、输入/缓存/输出的积分公式、非高峰扣量及 GLM-5.3-Flash 的限时折扣。该页没有单次最大 token 限额。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.z.ai/devpack/overview.md",
      "contentSha256": "18195ccda754633ab387283bf738013c3ef841ea1ff78054190747c191378dd3"
    },
    {
      "id": "glm-intl-messages-v159",
      "url": "https://docs.z.ai/devpack/latest-model.md",
      "kind": "official-doc",
      "scope": "国际套餐 Claude Code/Goose 使用 api.z.ai/api/anthropic。1M 工具示例使用 glm-5.4[1m]。示例客户端窗口不证明裸 ID 或单次账户限额。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.z.ai/devpack/latest-model.md",
      "contentSha256": "381b55ebb90be3d125d292874b22ef63d4ab35124e81382b68579fb577d47c94"
    },
    {
      "id": "glm-cn-fees-20261228",
      "url": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "resolvedUrl": "https://docs.bigmodel.cn/cn/guide/start/pricing.md",
      "kind": "official-doc",
      "scope": "国内 GLM-5.3 和 GLM-5.3-Flash 按量输入、输出和缓存命中单价。表中限免项目为缓存存储。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    }
  ]
}
```
<!-- source-metadata:end -->
