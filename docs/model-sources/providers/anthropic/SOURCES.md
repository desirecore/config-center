# Anthropic：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### claude-models

- 入口：[claude-models](https://platform.claude.com/docs/en/models/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 模型目录；订阅权限另核`。
### claude-opus55

- 入口：[claude-opus55](https://platform.claude.com/docs/en/models/opus-5-5/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 Opus 5.5；USD 标准价格`。
### claude-sonnet55

- 入口：[claude-sonnet55](https://platform.claude.com/docs/en/models/sonnet-5-5/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 Sonnet 5.5；USD 标准价格`。

### claude-fable51

- 入口：[claude-fable51](https://platform.claude.com/docs/en/models/fable-5-1/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限`。

### claude-opus5

- 入口：[claude-opus5](https://platform.claude.com/docs/en/models/opus-5/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限`。

### claude-sonnet5

- 入口：[claude-sonnet5](https://platform.claude.com/docs/en/models/sonnet-5/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限`。

### claude-effort

- 入口：[claude-effort](https://platform.claude.com/docs/en/build-with-claude/effort.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限`。

### claude-haiku45

- 入口：[claude-haiku45](https://platform.claude.com/docs/en/models/haiku-4-5/overview.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限`。

## 已知边界与核验说明

Opus 5.5 和 Sonnet 5.5 的窗口、输出、默认 effort、强制工具选择限制已再次核对。订阅接入与直连价格分别记录；Opus 5/Sonnet 5 原厂默认均为 high，清除旧 xhigh 默认与重复扁平 defaultEffort；共享 routing 的 xhigh 仍是本仓策略，与 API 默认分开记录。未取得单型号证明的其他历史型号不据此声明已核实。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-28 新型号核对

Haiku 5.5 的 1M/128K 沿用本仓 Anthropic 十进制换算为 1000000/128000，官网为简写而非明文整数。支持五档 effort，默认 medium；本仓统一采用 adaptive，不暴露 disabled 与高 effort 的无效组合。价格必须按 100000 输入 token 阈值区分两档，Batch 300K 不作为同步上限。Claude Code 页面只确认型号映射；订阅账号的访问和额度未实测。

### claude-haiku55

- 入口：[claude-haiku55](https://platform.claude.com/docs/en/models/haiku-5-5/overview.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/models/haiku-5-5/overview.md。
- 适用范围：Claude API Haiku 5.5；ID、1M/128K 简写、模态、阶梯/缓存 USD 价格。

### claude-haiku55-effort

- 入口：[claude-haiku55-effort](https://platform.claude.com/docs/en/build-with-claude/effort.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/build-with-claude/effort.md。
- 适用范围：Haiku 5.5 五档 effort、默认 medium；disabled 在 xhigh/max 被拒绝，当前预置统一使用 adaptive。

### claude-haiku55-changes

- 入口：[claude-haiku55-changes](https://platform.claude.com/docs/en/models/haiku-5-5/whats-new-haiku-5-5.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/models/haiku-5-5/whats-new-haiku-5-5.md。
- 适用范围：Haiku 5.5 采样参数拒绝、manual budget 不再支持；不启用新的 computer toolset。

### claude-haiku55-code

- 入口：[claude-haiku55-code](https://code.claude.com/docs/en/model-config.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://code.claude.com/docs/en/model-config.md。
- 适用范围：Claude Code 官方 haiku 别名映射与最低 Claude Code 版本；不将其当 DesireCore 最低版本。

### claude-haiku55-migration

- 入口：[claude-haiku55-migration](https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide.md)；2026-10-28 实际读取 Markdown 正文，最终地址同入口。
- 回传完整签名思考块；强制 tool_choice（any/命名工具）可用，其响应不含 thinking。因此声明原生回放，并允许无思考工具回合；不从 Sonnet/Opus 复制 forcedToolChoiceUnsupported。

## 2026-11-16 新型号核对

Fable 5.2 的 1M/128K 仍是官网简写，沿本仓十进制记录为 1000000/128000。五档 effort、默认 high，始终 adaptive，禁止 disabled、manual budget 及强制 tool_choice。USD/M 原厂 8/40、5分钟缓存写10、1小时写16、读0.20。历史 prefix 检查错误已升级为 400：改写 system、tools 或较早消息后继续回传思考块需要专项适配验证；目录身份、协议名称或 Schema 通过不能替代这项验收。30天保留期和账号权限另核，不从 API 存在推断订阅可用。

### claude-fable52

- 入口：[claude-fable52](https://platform.claude.com/docs/en/models/fable-5-2/overview.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/models/fable-5-2/overview.md。
- 适用范围：Claude API Fable 5.2；精确ID、1M/128K简写、模态、Active、USD原厂价格和缓存。

### claude-fable52-changes

- 入口：[claude-fable52-changes](https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2.md。
- 适用范围：Claude API Fable 5.2；强制adaptive、tool_choice限制、prefix校验变更及平台边界。

### claude-fable52-migration

- 入口：[claude-fable52-migration](https://platform.claude.com/docs/en/models/fable-5-2/migration-guide.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/models/fable-5-2/migration-guide.md。
- 适用范围：Claude API Fable 5.2；采样限制、思考回放、账户绑定、保留期及迁移边界。

### claude-fable52-effort

- 入口：[claude-fable52-effort](https://platform.claude.com/docs/en/build-with-claude/effort.md)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://platform.claude.com/docs/en/build-with-claude/effort.md。
- 适用范围：Claude API Fable 5.2；low/medium/high/xhigh/max五档及默认high；不证明订阅权限。

## 2026-12-26 增量核查

2026-12-26 读取到下列官方正文。两款 5.6 在原厂侧仅登记共享规格，完整对话回放、历史压缩和账号权限待验。标准 API 按量费率仅用于原厂接入。

### claude-opus56

[官方文档](https://platform.claude.com/docs/en/models/opus-5-6/overview.md)。Claude Opus 5.6 原厂 ID、发布日期、状态、输入输出、上下文、始终开启的自适应思考及数据保留条件。

### claude-opus56-guide

[官方文档](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide.md)。Claude Opus 5.6 回放校验、思考、采样和强制工具选择的迁移限制。

### claude-sonnet56

[官方文档](https://platform.claude.com/docs/en/models/sonnet-5-6/overview.md)。Claude Sonnet 5.6 原厂 ID、发布日期、状态、输入输出、上下文及始终开启的自适应思考。

### claude-sonnet56-guide

[官方文档](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide.md)。Claude Sonnet 5.6 历史前缀校验、采样与强制工具选择限制。

### claude-effort-20261226

[官方文档](https://platform.claude.com/docs/en/build-with-claude/effort.md)。两款 5.6 均支持 low、medium、high、xhigh 和 max，默认 medium。

### claude-pricing-20261226

[官方文档](https://platform.claude.com/docs/en/about-claude/pricing.md)。Claude API 标准费率及缓存费率。Sonnet 5.5、5.6 的缓存读均为 0.10 美元/百万 token。

### claude-code-model-20261226

[官方文档](https://code.claude.com/docs/en/model-config.md)。Claude Code 对 5.6 的版本建议和组织限制，不能据此保证本客户端订阅调用。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### a-code-models-v151

[官方入口](https://code.claude.com/docs/en/model-config.md) · `fetched`。Claude Code 订阅的模型选择、别名、默认上下文和 effort 表，组织或个人设置可能覆盖默认值。

### a-fable-5-1-v151

[官方入口](https://platform.claude.com/docs/en/models/fable-5-1/overview.md) · `fetched`。claude-fable-5-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### a-opus-4-7-v151

[官方入口](https://platform.claude.com/docs/en/models/opus-4-7/overview.md) · `fetched`。claude-opus-4-7 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### a-retire-archive-v151

[官方入口](https://platform.claude.com/docs/en/release-notes/overview.md) · `fetched`。原厂发布记录，Sonnet 4.5 的长窗口测试结束和 Opus 4.7、4.8 采样限制。

### a-opus-4-8-v151

[官方入口](https://platform.claude.com/docs/en/models/opus-4-8/overview.md) · `fetched`。claude-opus-4-8 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### a-opus-5-v151

[官方入口](https://platform.claude.com/docs/en/models/opus-5/overview.md) · `fetched`。claude-opus-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### a-overview-v151

[官方入口](https://platform.claude.com/docs/en/about-claude/models/overview.md) → [实际地址](https://platform.claude.com/docs/en/models/overview.md) · `fetched`。原厂按代际发布的型号表，用于区分真实 ID 和本仓家族兜底键。

### a-retirement-v151

[官方入口](https://platform.claude.com/docs/en/about-claude/model-deprecations.md) · `fetched`。Claude 型号生命周期，Sonnet 4.5 的日期快照与无日期版本均包括在退役范围。

### a-sonnet-4-6-v151

[官方入口](https://platform.claude.com/docs/en/models/sonnet-4-6/overview.md) · `fetched`。claude-sonnet-4-6 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### a-sonnet-5-v151

[官方入口](https://platform.claude.com/docs/en/models/sonnet-5/overview.md) · `fetched`。claude-sonnet-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

## 批次 152 复核

2026-12-26 逐条复核。系列与具体模型版本分开。短名仅用于客户端回退。 GitHub 链接固定到本次读取的提交，摘要对文件原文计算。未进行付费调用。

### claude-line-v152

[官方源码](https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_line.py) · `fetched`。官方 Python SDK 将 opus、sonnet 列为模型系列，与可请求的具体版本分开。

### claude-id-v152

[官方源码](https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model.py) · `fetched`。SDK 的已知模型枚举为代际标识。类型还接受通用字符串，不能由枚举缺失推定服务端拒绝。

### claude-info-v152

[官方源码](https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_info.py) · `fetched`。SDK 用独立字段表示系列、具体 ID、输入上限、输出上限和服务生命周期。

### claude-retrieve-v152

[官方入口](https://platform.claude.com/docs/en/api/models/retrieve.md) · `fetched`。官方 Models API 按具体模型或别名取得独立 ID、参数和功能清单。

### claude-catalog-v152

[官方入口](https://api.anthropic.com/v1/models) · `unreadable`。无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。

## 2026-12-26 批次 154 复核

重读[Claude Code 版本映射](#a-code-models-v151)、[型号表](#a-overview-v151)和[退役表](#a-retirement-v151)。映射表中 Anthropic API 的 opus 和 sonnet 目前均指向各自的 5.6 版本，网关配置或组织限制可能改变解析结果。本仓 claude-opus 和 claude-sonnet 是系列匹配键，不能由此绑定具体版本或退役日期。

## 2026-12-26 批次 155 模型家族分类

对照系列字段、现行型号总览和 Messages 接口。claude-opus、claude-sonnet 是本仓家族匹配键，不能直接作为通用 API 请求名。仅将现行系列的文本对话交集登记到本地分类，不扩展到所有同前缀名称。

### a-family-lines-v155

[官方文档](https://platform.claude.com/docs/en/api/models/list.md) · `fetched`。Models API 将 opus、sonnet 作为 line 枚举，和完整 ID、生命周期、窗口上限分列。不要根据 ID 前缀推定官方系列归属。

### a-family-chat-v155

[官方文档](https://platform.claude.com/docs/en/api/messages/create.md) · `fetched`。Messages 接口接收文本消息并返回下一条对话回复。model 枚举分别列出带版本的 Claude Opus 和 Sonnet。仅核对系列中的对话用途。

### a-family-overview-v155

[官方文档](https://platform.claude.com/docs/en/models/overview.md) · `fetched`。现行模型总览声明各当前模型均能接收和生成文本，版本表列出 Opus、Sonnet 的完整请求名。不能把当前版本上限下放到家族键。

## 2026-12-26 批次 157 来源复核

### a-price-v157

Claude API 价格表，标准部署的模型基本费率、5 分钟和 1 小时缓存写入、缓存读与 Web Search 调用。 [官方资料](https://platform.claude.com/docs/en/about-claude/pricing.md)

### a-adaptive-v157

Adaptive Thinking 功能页，逐型号列出自适应思考与 Claude API 支持范围。 [官方资料](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking.md)

## 2026-12-26 批次 158 复核

### anthropic-a-cli-v158

Claude Code 订阅和终端选型、别名和 1M 上下文。独立单次输出限额依 CLI 与账户。 [官方资料](https://code.claude.com/docs/en/model-config.md)

### anthropic-a-life-v158

Claude API 生命周期，按精确 ID 区分当前可用、停服和计划。 [官方资料](https://platform.claude.com/docs/en/about-claude/model-deprecations.md)

### anthropic-a-thinking-v158

Messages 采样支持矩阵。新版禁用，旧版依型号和思考状态限制。 [官方资料](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md)

### anthropic-a-tools-v158

Fable 5.1 强制 tool_choice 为 any 或 tool 时返回 400。 [官方资料](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools.md)

### anthropic-a-effort-v158

原厂 Messages 逐型号列思考档位，Claude Code 终端配置单独适用。 [官方资料](https://platform.claude.com/docs/en/build-with-claude/effort.md)

## 2026-12-26 批次 159 复核

### a-env-v159

Claude Code 的 CLAUDE_CODE_MAX_OUTPUT_TOKENS 客户端封顶规则。超过对应型号上限时按模型限制截断。 [官方资料](https://code.claude.com/docs/en/env-vars.md)

### a-limits-v159

Messages 精确型号逐项列同步与 Batch 输出限制，并按 API 版本说明 temperature、top_p 和 top_k。 [官方资料](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md)

### a-life-v159

Claude API 逐模型生命周期；Active Legacy 与确定停服日期分列。 [官方资料](https://platform.claude.com/docs/en/about-claude/model-deprecations.md)

### a-family-v159

Anthropic 官方型号目录，按 Opus、Sonnet 等家族列出具体版本和请求标识。 [官方资料](https://platform.claude.com/docs/en/about-claude/models/overview.md)

### a-fable51-v159

Claude API 精确型号卡的同步最大输出与上下文。 [官方资料](https://platform.claude.com/docs/en/models/fable-5-1/overview.md)

### a-haiku55-v159

Claude API 精确型号卡的同步最大输出与上下文。 [官方资料](https://platform.claude.com/docs/en/models/haiku-5-5/overview.md)

### a-opus5-v159

Claude API 精确型号卡的同步最大输出与上下文。 [官方资料](https://platform.claude.com/docs/en/models/opus-5/overview.md)

### a-sonnet5-v159

Claude API 精确型号卡的同步最大输出与上下文。 [官方资料](https://platform.claude.com/docs/en/models/sonnet-5/overview.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "anthropic",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "claude-models",
      "url": "https://platform.claude.com/docs/en/models/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 模型目录；订阅权限另核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "9d3c37c0d62e0d466d461fad29a3cba34e7ea54a1d313e2a2c025864acdfe7f3",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/overview.md"
    },
    {
      "id": "claude-opus55",
      "url": "https://platform.claude.com/docs/en/models/opus-5-5/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 Opus 5.5；USD 标准价格",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "42d880d368fbe9784c80828b482dcfd5cdd96dcf79704e3da732b3eff198553d",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5-5/overview.md"
    },
    {
      "id": "claude-sonnet55",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-5/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 Sonnet 5.5；USD 标准价格",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "0d7f0d48ddb9a796caf739e677f5cf882089ffd70dcb3fdb400432af43b83120",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5-5/overview.md"
    },
    {
      "id": "claude-fable51",
      "url": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "f32fbe39812dd73d0bfc8e58de18da67a59571ac5abb43a4c0bc645d9c8a8904",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md"
    },
    {
      "id": "claude-opus5",
      "url": "https://platform.claude.com/docs/en/models/opus-5/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "18a78d2967ab31b92fb5651ead59c539b45ece7c33b5e857a6f8f3e72c74272d",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5/overview.md"
    },
    {
      "id": "claude-sonnet5",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "68f590298ac0f5e6271fd2d9707084e4f9d2e7e22358d4bfa8f5279cbd690708",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md"
    },
    {
      "id": "claude-effort",
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "073ce24b7a8922388477281126b05dca553ed3d95efa86e3256402b55044bd64",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/effort.md"
    },
    {
      "id": "claude-haiku45",
      "url": "https://platform.claude.com/docs/en/models/haiku-4-5/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 原厂 API 单型号规格/effort；不证明订阅账号权限",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "be8631fdf43f4edd374e980f82d5578e9795a09637c9a0b70d353139a0fec173",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/haiku-4-5/overview.md"
    },
    {
      "id": "claude-haiku55",
      "url": "https://platform.claude.com/docs/en/models/haiku-5-5/overview.md",
      "kind": "official-doc",
      "scope": "Claude API Haiku 5.5；ID、1M/128K 简写、模态、阶梯/缓存 USD 价格",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "07e630ee67bb9f1344b09d9c2d0557d5e4ed89ac9b756a4b9716f92ec9398a4c",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/haiku-5-5/overview.md"
    },
    {
      "id": "claude-haiku55-effort",
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "kind": "official-doc",
      "scope": "Haiku 5.5 五档 effort、默认 medium；disabled 在 xhigh/max 被拒绝，当前预置统一使用 adaptive",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "955bb76bb6ff339bcf291fa40a50d7a5172ce5ec173e8e5b822c813886826272",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/effort.md"
    },
    {
      "id": "claude-haiku55-changes",
      "url": "https://platform.claude.com/docs/en/models/haiku-5-5/whats-new-haiku-5-5.md",
      "kind": "official-doc",
      "scope": "Haiku 5.5 采样参数拒绝、manual budget 不再支持；不启用新的 computer toolset",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "0de44c3c67e38f1001ff2d5e13e94a88a7b8d2d0e6322e48cc39a197fff8429a",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/haiku-5-5/whats-new-haiku-5-5.md"
    },
    {
      "id": "claude-haiku55-code",
      "url": "https://code.claude.com/docs/en/model-config.md",
      "kind": "official-doc",
      "scope": "Claude Code 官方 haiku 别名映射与最低 Claude Code 版本；不将其当 DesireCore 最低版本",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "dc68a8ca89a4824b43ab08bccce85d15e0aa389a1e754ac0ada25f2fa313a6fb",
      "resolvedUrl": "https://code.claude.com/docs/en/model-config.md"
    },
    {
      "id": "claude-haiku55-migration",
      "url": "https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide.md",
      "kind": "official-doc",
      "scope": "Haiku 5.5 原生 Messages：签名思考块必须原样回传；允许 forced tool_choice、此时无 thinking 块；不在共享规格混入接入回放形态",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "4dccb1c238e33adf5e0c0045eb1998a0192d1de390e6ad9712d2aea3227828b3",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/haiku-5-5/migration-guide.md"
    },
    {
      "id": "claude-fable52",
      "url": "https://platform.claude.com/docs/en/models/fable-5-2/overview.md",
      "kind": "official-doc",
      "scope": "Claude API Fable 5.2；精确ID、1M/128K简写、模态、Active、USD原厂价格和缓存",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "da0d5c0705d0cc7ea46f828fb6ba236fd92d0f9ee26c4d223743df6f6d65ac65",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-2/overview.md"
    },
    {
      "id": "claude-fable52-changes",
      "url": "https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2.md",
      "kind": "official-doc",
      "scope": "Claude API Fable 5.2；强制adaptive、tool_choice限制、prefix校验变更及平台边界",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "cebf978deb078d4ecd447c0e1fe690d6d78794b12b3a184f147e416bb3fa1ed5",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-2/whats-new-fable-5-2.md"
    },
    {
      "id": "claude-fable52-migration",
      "url": "https://platform.claude.com/docs/en/models/fable-5-2/migration-guide.md",
      "kind": "official-doc",
      "scope": "Claude API Fable 5.2；采样限制、思考回放、账户绑定、保留期及迁移边界",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "d5e20ba369480fdf64908540b08ca9b1c1402984104c5eb6d6f8fbe19321334f",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-2/migration-guide.md"
    },
    {
      "id": "claude-fable52-effort",
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "kind": "official-doc",
      "scope": "Claude API Fable 5.2；low/medium/high/xhigh/max五档及默认high；不证明订阅权限",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "ed97da9bd61afde31998c4f3e5885c620c6992b8e39fd10d01f1d81baf7efd9b",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/effort.md"
    },
    {
      "id": "claude-opus56",
      "url": "https://platform.claude.com/docs/en/models/opus-5-6/overview.md",
      "kind": "official-doc",
      "scope": "Claude Opus 5.6 原厂 ID、发布日期、状态、输入输出、上下文、始终开启的自适应思考及数据保留条件。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "76acdbbd91bc87ec704cdba392267d2806073eed8c437a8fade1d7b2d773bfec",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5-6/overview.md"
    },
    {
      "id": "claude-opus56-guide",
      "url": "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide.md",
      "kind": "official-doc",
      "scope": "Claude Opus 5.6 回放校验、思考、采样和强制工具选择的迁移限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2dd70e220fdeaf52a6c800e8e0e6e5590f81140e81c7c0a577429e950c626818",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5-6/migration-guide.md"
    },
    {
      "id": "claude-sonnet56",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-6/overview.md",
      "kind": "official-doc",
      "scope": "Claude Sonnet 5.6 原厂 ID、发布日期、状态、输入输出、上下文及始终开启的自适应思考。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5a1f37fe6344862cdd1f6f95e363fe399aa0cacedbfcdcad0fd9164c56841995",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5-6/overview.md"
    },
    {
      "id": "claude-sonnet56-guide",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide.md",
      "kind": "official-doc",
      "scope": "Claude Sonnet 5.6 历史前缀校验、采样与强制工具选择限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ace4ef6666f98f1c0e001fc962505e2b252dacc7c59e320bc75216cc5109898d",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide.md"
    },
    {
      "id": "claude-effort-20261226",
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "kind": "official-doc",
      "scope": "两款 5.6 均支持 low、medium、high、xhigh 和 max，默认 medium。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e26fd27126cd8d93f82949d991bc7ff6ae5a84983332cc127affe37e43a9dc09",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/effort.md"
    },
    {
      "id": "claude-pricing-20261226",
      "url": "https://platform.claude.com/docs/en/about-claude/pricing.md",
      "kind": "official-doc",
      "scope": "Claude API 标准费率及缓存费率。Sonnet 5.5、5.6 的缓存读均为 0.10 美元/百万 token。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "04f664dbf11c8bcafb8317f951666f3b4d736c542b754cb82b47c92933d7d5c2",
      "resolvedUrl": "https://platform.claude.com/docs/en/about-claude/pricing.md"
    },
    {
      "id": "claude-code-model-20261226",
      "url": "https://code.claude.com/docs/en/model-config.md",
      "kind": "official-doc",
      "scope": "Claude Code 对 5.6 的版本建议和组织限制，不能据此保证本客户端订阅调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "98edd75bbee36199df565ef3368bd9ff7a6fff6c1e658252e2d61026a74ee6c3",
      "resolvedUrl": "https://code.claude.com/docs/en/model-config.md"
    },
    {
      "id": "a-code-models-v151",
      "url": "https://code.claude.com/docs/en/model-config.md",
      "kind": "official-doc",
      "scope": "Claude Code 订阅的模型选择、别名、默认上下文和 effort 表，组织或个人设置可能覆盖默认值。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://code.claude.com/docs/en/model-config.md",
      "contentSha256": "98edd75bbee36199df565ef3368bd9ff7a6fff6c1e658252e2d61026a74ee6c3"
    },
    {
      "id": "a-fable-5-1-v151",
      "url": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md",
      "kind": "official-doc",
      "scope": "claude-fable-5-1 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md",
      "contentSha256": "92727ba3120c0cdf5a5ed7c1c3e06e7fb637d5690779d57790cd6ab594d72676"
    },
    {
      "id": "a-opus-4-7-v151",
      "url": "https://platform.claude.com/docs/en/models/opus-4-7/overview.md",
      "kind": "official-doc",
      "scope": "claude-opus-4-7 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-4-7/overview.md",
      "contentSha256": "7575cd7fd39fa61a1bf213693e0bd45b222dd258e904ec1b6f4fb6261d3f5315"
    },
    {
      "id": "a-retire-archive-v151",
      "url": "https://platform.claude.com/docs/en/release-notes/overview.md",
      "kind": "official-doc",
      "scope": "原厂发布记录，Sonnet 4.5 的长窗口测试结束和 Opus 4.7、4.8 采样限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/release-notes/overview.md",
      "contentSha256": "40b6a1c1e0985e42fcc75faf8f9c5151072ba744b7f9458b2292a4ff51ebc00f"
    },
    {
      "id": "a-opus-4-8-v151",
      "url": "https://platform.claude.com/docs/en/models/opus-4-8/overview.md",
      "kind": "official-doc",
      "scope": "claude-opus-4-8 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-4-8/overview.md",
      "contentSha256": "ae26216a3725e398f905acd44a666605546b6f2ec8c338a93b22bd4edcebe800"
    },
    {
      "id": "a-opus-5-v151",
      "url": "https://platform.claude.com/docs/en/models/opus-5/overview.md",
      "kind": "official-doc",
      "scope": "claude-opus-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5/overview.md",
      "contentSha256": "9bac1d78231d2f17b852dfdc3a95e2080c2ae38c08605187dcf44bb4426c8784"
    },
    {
      "id": "a-overview-v151",
      "url": "https://platform.claude.com/docs/en/about-claude/models/overview.md",
      "kind": "official-doc",
      "scope": "原厂按代际发布的型号表，用于区分真实 ID 和本仓家族兜底键。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/overview.md",
      "contentSha256": "1eb4d520c2aee253ca3a435bf01e12d55302697659980238385c2e110e6e439b"
    },
    {
      "id": "a-retirement-v151",
      "url": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "kind": "official-doc",
      "scope": "Claude 型号生命周期，Sonnet 4.5 的日期快照与无日期版本均包括在退役范围。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "contentSha256": "4a5b122a9ea5b3587fa1dd1af34bdeb5ef9741c3aa0aaa10249f3fd7bfcd53b3"
    },
    {
      "id": "a-sonnet-4-6-v151",
      "url": "https://platform.claude.com/docs/en/models/sonnet-4-6/overview.md",
      "kind": "official-doc",
      "scope": "claude-sonnet-4-6 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-4-6/overview.md",
      "contentSha256": "05d9a1198f4aa246eaf7a0e804b538c369892a022198614e20ca0d17add3704b"
    },
    {
      "id": "a-sonnet-5-v151",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md",
      "kind": "official-doc",
      "scope": "claude-sonnet-5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md",
      "contentSha256": "6a43e2b62b6f8b7f6858661bdce5c2bd39384b4e5c8ac31f8a00c7eda2750add"
    },
    {
      "id": "claude-line-v152",
      "url": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_line.py",
      "kind": "official-repository",
      "scope": "官方 Python SDK 将 opus、sonnet 列为模型系列，与可请求的具体版本分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3bae99f730d8b1e32285c2ebfad1f9bfe2082699b8d5e5b9e29ab6662c1de95d",
      "resolvedUrl": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_line.py"
    },
    {
      "id": "claude-id-v152",
      "url": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model.py",
      "kind": "official-repository",
      "scope": "SDK 的已知模型枚举为代际标识。类型还接受通用字符串，不能由枚举缺失推定服务端拒绝。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3bd53311c796490b8cf4a293551b541c52826078381bb69a8dee0e3c60288cd6",
      "resolvedUrl": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model.py"
    },
    {
      "id": "claude-info-v152",
      "url": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_info.py",
      "kind": "official-repository",
      "scope": "SDK 用独立字段表示系列、具体 ID、输入上限、输出上限和服务生命周期。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "8ae60e57e20ae9e32a497745ae7cb0260ff469a75c88ed93d8d52f6c35bbedd5",
      "resolvedUrl": "https://github.com/anthropics/anthropic-sdk-python/blob/d95e7cfb36b3e0096bb969283ec6e069e849c8b1/src/anthropic/types/model_info.py"
    },
    {
      "id": "claude-retrieve-v152",
      "url": "https://platform.claude.com/docs/en/api/models/retrieve.md",
      "kind": "official-doc",
      "scope": "官方 Models API 按具体模型或别名取得独立 ID、参数和功能清单。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.claude.com/docs/en/api/models/retrieve.md",
      "contentSha256": "eebb73fd1e1f5a78706890b7484fac3c568688114f5240fad3b217b1bf381647"
    },
    {
      "id": "claude-catalog-v152",
      "url": "https://api.anthropic.com/v1/models",
      "kind": "official-api",
      "scope": "无凭据访问返回 HTTP 401。未取得账号模型清单，不用作字段证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api.anthropic.com/v1/models"
    },
    {
      "id": "a-family-lines-v155",
      "url": "https://platform.claude.com/docs/en/api/models/list.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/api/models/list.md",
      "kind": "official-doc",
      "scope": "Models API 将 opus、sonnet 作为 line 枚举，和完整 ID、生命周期、窗口上限分列。不要根据 ID 前缀推定官方系列归属。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9ac1ca972f109144348d2f8f487c0fdffa78ffb6f6de013c4753452360a068fb"
    },
    {
      "id": "a-family-chat-v155",
      "url": "https://platform.claude.com/docs/en/api/messages/create.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/api/messages/create.md",
      "kind": "official-doc",
      "scope": "Messages 接口接收文本消息并返回下一条对话回复。model 枚举分别列出带版本的 Claude Opus 和 Sonnet。仅核对系列中的对话用途。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "110531f7924936722cb18b68865037792aaf072f432fb0b33b5e745c37975a37"
    },
    {
      "id": "a-family-overview-v155",
      "url": "https://platform.claude.com/docs/en/models/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/overview.md",
      "kind": "official-doc",
      "scope": "现行模型总览声明各当前模型均能接收和生成文本，版本表列出 Opus、Sonnet 的完整请求名。不能把当前版本上限下放到家族键。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1eb4d520c2aee253ca3a435bf01e12d55302697659980238385c2e110e6e439b"
    },
    {
      "id": "a-price-v157",
      "url": "https://platform.claude.com/docs/en/about-claude/pricing.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/about-claude/pricing.md",
      "kind": "official-doc",
      "scope": "Claude API 价格表，标准部署的模型基本费率、5 分钟和 1 小时缓存写入、缓存读与 Web Search 调用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "04f664dbf11c8bcafb8317f951666f3b4d736c542b754cb82b47c92933d7d5c2"
    },
    {
      "id": "a-adaptive-v157",
      "url": "https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive.md",
      "kind": "official-doc",
      "scope": "Adaptive Thinking 功能页，逐型号列出自适应思考与 Claude API 支持范围。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "225360d6103ca274068ca9347f502f4f5bc7974ada46e73d1c5fd57be58d78a9"
    },
    {
      "id": "anthropic-a-cli-v158",
      "url": "https://code.claude.com/docs/en/model-config.md",
      "resolvedUrl": "https://code.claude.com/docs/en/model-config.md",
      "kind": "official-doc",
      "scope": "Claude Code 订阅和终端选型、别名和 1M 上下文。独立单次输出限额依 CLI 与账户。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "98edd75bbee36199df565ef3368bd9ff7a6fff6c1e658252e2d61026a74ee6c3"
    },
    {
      "id": "anthropic-a-life-v158",
      "url": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "kind": "official-doc",
      "scope": "Claude API 生命周期，按精确 ID 区分当前可用、停服和计划。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4a5b122a9ea5b3587fa1dd1af34bdeb5ef9741c3aa0aaa10249f3fd7bfcd53b3"
    },
    {
      "id": "anthropic-a-thinking-v158",
      "url": "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md",
      "kind": "official-doc",
      "scope": "Messages 采样支持矩阵。新版禁用，旧版依型号和思考状态限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "78890e4a16634d7184580953db5fd7c9b45a6c6ae93b12480729e1b5f03d0a3c"
    },
    {
      "id": "anthropic-a-tools-v158",
      "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools.md",
      "kind": "official-doc",
      "scope": "Fable 5.1 强制 tool_choice 为 any 或 tool 时返回 400。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "08c7f29b0ff0fcf6ddb480250625c0353ee47afe8b52346da0720b7c0c2d2155"
    },
    {
      "id": "anthropic-a-effort-v158",
      "url": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/effort.md",
      "kind": "official-doc",
      "scope": "原厂 Messages 逐型号列思考档位，Claude Code 终端配置单独适用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e26fd27126cd8d93f82949d991bc7ff6ae5a84983332cc127affe37e43a9dc09"
    },
    {
      "id": "a-env-v159",
      "url": "https://code.claude.com/docs/en/env-vars.md",
      "resolvedUrl": "https://code.claude.com/docs/en/env-vars.md",
      "kind": "official-doc",
      "scope": "Claude Code 的 CLAUDE_CODE_MAX_OUTPUT_TOKENS 客户端封顶规则。超过对应型号上限时按模型限制截断。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3778dc8526d646f5e3ba59b396eb6903956de056421bda73dc4878e738097753"
    },
    {
      "id": "a-limits-v159",
      "url": "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration.md",
      "kind": "official-doc",
      "scope": "Messages 精确型号逐项列同步与 Batch 输出限制，并按 API 版本说明 temperature、top_p 和 top_k。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "78890e4a16634d7184580953db5fd7c9b45a6c6ae93b12480729e1b5f03d0a3c"
    },
    {
      "id": "a-life-v159",
      "url": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/about-claude/model-deprecations.md",
      "kind": "official-doc",
      "scope": "Claude API 逐模型生命周期；Active Legacy 与确定停服日期分列。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4a5b122a9ea5b3587fa1dd1af34bdeb5ef9741c3aa0aaa10249f3fd7bfcd53b3"
    },
    {
      "id": "a-family-v159",
      "url": "https://platform.claude.com/docs/en/about-claude/models/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/overview.md",
      "kind": "official-doc",
      "scope": "Anthropic 官方型号目录，按 Opus、Sonnet 等家族列出具体版本和请求标识。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "1eb4d520c2aee253ca3a435bf01e12d55302697659980238385c2e110e6e439b"
    },
    {
      "id": "a-fable51-v159",
      "url": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/fable-5-1/overview.md",
      "kind": "official-doc",
      "scope": "Claude API 精确型号卡的同步最大输出与上下文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "92727ba3120c0cdf5a5ed7c1c3e06e7fb637d5690779d57790cd6ab594d72676"
    },
    {
      "id": "a-haiku55-v159",
      "url": "https://platform.claude.com/docs/en/models/haiku-5-5/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/haiku-5-5/overview.md",
      "kind": "official-doc",
      "scope": "Claude API 精确型号卡的同步最大输出与上下文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "82cf4a08832dd46eff8ef200b38abd5a4e23240486589c6b27328904395f8779"
    },
    {
      "id": "a-opus5-v159",
      "url": "https://platform.claude.com/docs/en/models/opus-5/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/opus-5/overview.md",
      "kind": "official-doc",
      "scope": "Claude API 精确型号卡的同步最大输出与上下文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9bac1d78231d2f17b852dfdc3a95e2080c2ae38c08605187dcf44bb4426c8784"
    },
    {
      "id": "a-sonnet5-v159",
      "url": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md",
      "resolvedUrl": "https://platform.claude.com/docs/en/models/sonnet-5/overview.md",
      "kind": "official-doc",
      "scope": "Claude API 精确型号卡的同步最大输出与上下文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6a43e2b62b6f8b7f6858661bdce5c2bd39384b4e5c8ac31f8a00c7eda2750add"
    }
  ]
}
```
<!-- source-metadata:end -->
