# 腾讯混元：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### tencent

- 入口：[tencent](https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`tencent 官方入口；具体地域与接入面待该页面逐字段确认`。

### tokenhub-model-list

- 入口：[tokenhub-model-list](https://cloud.tencent.com/document/product/1823/130051)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：腾讯云 TokenHub 模型列表；2026-10-05 只核对各型号「能力支持」是否含 Function Calling。

### tencent-token-plan-doc

- 入口：[tencent-token-plan-doc](https://cloud.tencent.com/document/product/1823/130060)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：腾讯云 Token Plan 个人版套餐文档；2026-10-05 只核对可用模型名单、Model ID 与适配工具。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

2026-10-05 工具调用核对：以上 `tokenhub-model-list`、`tencent-token-plan-doc` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-11-16 Hy4 正式版与 Flash 核对

TokenHub 官方模型列表明确 `hy4`、`hy4-flash`，均为 1M 总窗口、960k 最大输入、64k 最大输出，支持思考、结构化输出、Function Calling、缓存和图片理解。本批采用十进制保守换算 1000000/960000/64000；没有取得更精确整数。与 `hy4-preview` 分开；预览版公告停止日为 2026-12-07，当前尚未停止。

刊例价分别为 Hy4 CNY 6/18/cache 0.3，Flash CNY 0.5/2/cache 0.02 每百万 tokens；Hy4 五折至 2026-12-31 23:59:59（北京时间），Flash 五折至 2026-11-30 12:00:00。计价不写入共享规格。Token Plan 当前明确列出两型号且给出 `https://tokenhub.tencentmaas.com/plan/v3`，但本仓旧套餐端点与模型名单属于历史合同；不通过切换整组 baseUrl 迁移，也不据此向旧 Hunyuan Provider 增加型号。本批只补精确共享规格，OpenRouter 接入以其官方目录独立核验。未做账号调用。

### tokenhub-models-20261116

- 入口：[tokenhub-models-20261116](https://cloud.tencent.com/document/product/1823/130051)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.tencent.com/document/product/1823/130051。
- 适用范围：腾讯 TokenHub 当前模型身份、窗口/输入/输出和工具/视觉能力；不证明旧 Hunyuan 端点可用。

### tokenhub-pricing-20261116

- 入口：[tokenhub-pricing-20261116](https://cloud.tencent.com/document/product/1823/130055/)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.tencent.com/document/product/1823/130055/。
- 适用范围：腾讯 TokenHub 国内在线按量刊例价及 Hy4/Flash 各自五折结束时间；与订阅积分分开。

### tokenhub-token-plan-20261116

- 入口：[tokenhub-token-plan-20261116](https://cloud.tencent.com/document/product/1823/130060)。
- 读取日期：2026-11-16；状态：`fetched`；最终地址：https://cloud.tencent.com/document/product/1823/130060。
- 适用范围：腾讯当前 Token Plan 支持 Hy4/Flash 和新接入地址；旧套餐端点兼容性未核实。

## 2026-12-26 增量核查

官方模型表于 12 月 24 日更新。命令行直接读取返回验证页面，网页读取器可见完整表格及该行正文。Hy4.1 flash 仍用 hy4-flash，保留 1M/960k/64k 的十进制预算。新增 OpenRouter 精确标识，不改变旧混元 API 和套餐的端点或名单。

### tokenhub-models-20261226

[tokenhub-models-20261226](https://cloud.tencent.com/document/product/1823/130051) · 2026-12-26 · `fetched`

TokenHub 的 Hy4.1 flash 行，沿用 hy4-flash 调用名。摘要为网页读取器提取的该行 UTF-8 文本，去掉行号和末尾换行。

## 2026-12-26 批次 150 的 TokenHub 迁移

批次 149 的 Hy4.1 Flash 核查只涉及共享规格和 OpenRouter。本轮单独核对旧平台停服、套餐下线与新平台接入。两条新接入默认禁用，均需单独填写凭据。官网未确认旧套餐域名整体关停，原地址和 Auto 保留作存量兼容。下线模型可能被转发并按其他型号结算。处理仅限腾讯渠道，其他渠道独立维护。

2026-12-26 从官网正文读取下列资料。每项摘要覆盖网页读取器返回的可见正文行，去除行号、空行、首尾空白和链接编号，保留链接文字后按 LF 连接并计算 UTF-8 的 SHA-256。旧混元、旧套餐、新按量及新套餐的 models 请求在未携带凭据时均返回 401。此结果只表明需要鉴权，不能证明模型可调用，也不能证明已停服的旧接口恢复服务。

### tx-old-api-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2287) · 2026-12-26 · `fetched`

腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。

### tx-old-hy-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2301) · 2026-12-26 · `fetched`

6 月 22 日起，个人套餐移除混元 2.0 的 Instruct、Think 和 Hunyuan T1、TurboS 四个旧型号。

### tx-old-m25-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2362) · 2026-12-26 · `fetched`

8 月 7 日起，腾讯云 MiniMax M2.5 下线。个人通用套餐旧名切换至 Auto。

### tx-old-kimi-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2414) · 2026-12-26 · `fetched`

8 月 31 日起，腾讯云 Kimi K2.5 下线。个人通用套餐旧名切换至 Auto。

### tx-old-glm-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2469) · 2026-12-26 · `fetched`

10 月 9 日起，腾讯云 GLM 5、5.1 下线。Token Plan 重定向至 GLM 5.3。

### tx-old-m27-20261226

[腾讯云官方公告](https://cloud.tencent.com/announce/detail/2511) · 2026-12-26 · `fetched`

11 月 17 日 23:59:59 起，腾讯云 MiniMax M2.7 下线，Token Plan 切换到 MiniMax M3。

### tx-migration-20261226

[腾讯云官方文档](https://cloud.tencent.com/document/product/1823/131382) · 2026-12-26 · `fetched`

TokenHub 迁移需要新地址与 API Key，按量 OpenAI 兼容地址为 https://tokenhub.tencentmaas.com/v1。部分旧混元 ID 在新平台不再支持。

### tx-plan-20261226

[腾讯云官方文档](https://cloud.tencent.com/document/product/1823/130060) · 2026-12-26 · `fetched`

通用 Token Plan 个人版四档支持 tc-code-latest、hy4、hy4-flash。OpenAI 接口地址为 https://tokenhub.tencentmaas.com/plan/v3。Hy 专属套餐的名单独立，不含 Auto。

### tx-models-20261226

[腾讯云官方文档](https://cloud.tencent.com/document/product/1823/130051) · 2026-12-26 · `fetched`

Hy4 与 Hy4.1 Flash 的 ID、上下文、独立输入输出上限、视觉、思考与工具能力。

### tx-price-20261226

[腾讯云官方文档](https://cloud.tencent.com/document/product/1823/130055/) · 2026-12-26 · `fetched`

广州在线推理按量人民币刊例价，按每百万 token 的输入、输出、缓存命中分别记录。Hy4 五折至北京时间 2026 年 12 月 31 日 23:59:59，之后恢复刊例价。

### tx-thinking-20261226

[腾讯云官方文档](https://cloud.tencent.com/document/product/1823/131208) · 2026-12-26 · `fetched`

Hy4 与 Hy4.1 Flash 的默认思考和推理档位，以及工具调用轮回填 reasoning_content 的要求。

## 2026-12-26 批次 151 的逐项复核

本节所列摘要取自官网网页读取器本次返回的正文行，去除行号、首尾空白和空行，保留链接文字后以 LF 拼接，按 UTF-8 计算 SHA-256。历史型号和迁移公告按具体接入面解释。 未执行付费调用。

### legacy-v151

[官方入口](https://cloud.tencent.com/document/api/1729/105701) · `fetched`。旧混元对话接口使用示例和模型限定。接口级说明不能证明所有日期快照的独立参数。

### old-auto-v151

[官方入口](https://cloud.tencent.com/document/product/1823/130062) · `fetched`。腾讯云 OpenClaw 官方配置示例列出旧域名、OpenAI 兼容协议和 Auto ID。示例数值不表示平台上限。

### teplan-v151

[官方入口](https://cloud.tencent.com/document/product/1823/130060) · `fetched`。TokenHub 个人套餐支持范围、通用套餐的 Auto、Hy4 及 Flash 名称与路由。

### teprice-v151

[官方入口](https://cloud.tencent.com/document/product/1823/133811) · `fetched`。通用个人套餐 Auto 按包型扣积分，Hy4 和 Flash 有独立计量和优惠说明。

### temodels-v151

[官方入口](https://cloud.tencent.com/document/product/1823/130051) · `fetched`。TokenHub 当前模型表，Hy3 的思考能力、256k 窗口、192k 输入、128k 输出。

### te3ret-v151

[官方入口](https://cloud.tencent.com/announce/detail/2602) · `fetched`。2026 年 12 月 30 日北京时间零点，TokenHub 的 Hy3 将对符合条件的用户改用 hy4-flash，未达条件可能报错。

### te3preview-v151

[官方入口](https://cloud.tencent.com/announce/detail/2391) · `fetched`。TokenHub 的 hy3-preview 于 8 月 31 日下线，后付费入口自动切换到 Hy3。

### tereleases-v151

[官方入口](https://cloud.tencent.com/document/product/1729/97765) · `fetched`。腾讯云产品动态，7 月 6 日支持 Hy3。

### migration-v151

[官方入口](https://cloud.tencent.com/document/product/1823/131382) · `fetched`。旧混元平台与 TokenHub 迁移边界，不支持的旧模型名称。

### tedates-v151

[官方入口](https://cloud.tencent.com/announce/detail/2301) · `fetched`。旧版混元下线通知。个人套餐短 ID 不足以证明旧按量日期版本的全部参数。

### teapi-v151

[官方入口](https://cloud.tencent.com/document/product/1823/130078) · `fetched`。TokenHub 协议支持表中的视觉型号和日期后缀。

### adp-vision-v151

[官方入口](https://cloud.tencent.com/announce/detail/2328) · `fetched`。腾讯云智能体开发平台的视觉模型迁移。仅核对历史名称，不能证明按量接口参数。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "tencent",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "tencent",
      "url": "https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/",
      "kind": "official-doc",
      "scope": "tencent 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "08770afd8e2b89d4c93be931d0a32b78e2eac1e97821ea86aa125305db5f085a",
      "resolvedUrl": "https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/"
    },
    {
      "id": "tokenhub-model-list",
      "url": "https://cloud.tencent.com/document/product/1823/130051",
      "kind": "official-doc",
      "scope": "腾讯云 TokenHub 模型列表；2026-10-05 只核对各型号「能力支持」是否含 Function Calling",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "ed3083e94bcf573f9b26d952197a7a1f363dc1a62295c50896d1a21d12abb8ae",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130051"
    },
    {
      "id": "tencent-token-plan-doc",
      "url": "https://cloud.tencent.com/document/product/1823/130060",
      "kind": "official-doc",
      "scope": "腾讯云 Token Plan 个人版套餐文档；2026-10-05 只核对可用模型名单、Model ID 与适配工具",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "f6e23cdd02bf3733791e6aafc60e9e263ecd4f1680f42f4a9e828b6ebc795054",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130060"
    },
    {
      "id": "tokenhub-models-20261116",
      "url": "https://cloud.tencent.com/document/product/1823/130051",
      "kind": "official-doc",
      "scope": "腾讯 TokenHub 当前模型身份、窗口/输入/输出和工具/视觉能力；不证明旧 Hunyuan 端点可用",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "ce76ca2478a38694804ee8d4bef0676bbfc084cc79eac19e67b81b97e9fbf521",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130051"
    },
    {
      "id": "tokenhub-pricing-20261116",
      "url": "https://cloud.tencent.com/document/product/1823/130055/",
      "kind": "official-doc",
      "scope": "腾讯 TokenHub 国内在线按量刊例价及 Hy4/Flash 各自五折结束时间；与订阅积分分开",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "30d75ab7e526e8358207820ed8b3b3c0b2fa34b8bbbb8d3e2f02d437fd52666c",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130055/"
    },
    {
      "id": "tokenhub-token-plan-20261116",
      "url": "https://cloud.tencent.com/document/product/1823/130060",
      "kind": "official-doc",
      "scope": "腾讯当前 Token Plan 支持 Hy4/Flash 和新接入地址；旧套餐端点兼容性未核实",
      "retrieval": "fetched",
      "checkedAt": "2026-11-16",
      "contentSha256": "eba2987c922e98ffa80f79605c0a088ffc8e6079230ccd1bd665b78d19217f09",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130060"
    },
    {
      "id": "tokenhub-models-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/130051",
      "kind": "official-doc",
      "scope": "TokenHub 的 Hy4.1 flash 行，沿用 hy4-flash 调用名。摘要为网页读取器提取的该行 UTF-8 文本，去掉行号和末尾换行。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130051",
      "contentSha256": "36b9114cb7c74c0bf40dccb03237b0bc50f66d048c2781c0441d60bc6813d63f"
    },
    {
      "id": "tx-old-api-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2287",
      "kind": "official-announcement",
      "scope": "腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2287",
      "contentSha256": "2bc4c4b912eb0bfe1affead5e2f2f66845339aa2165cd14c6c6639e97269775b"
    },
    {
      "id": "tx-old-hy-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2301",
      "kind": "official-announcement",
      "scope": "6 月 22 日起，个人套餐移除混元 2.0 的 Instruct、Think 和 Hunyuan T1、TurboS 四个旧型号。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2301",
      "contentSha256": "0fe4cf86e2167f2b73e36128f0bafcb064b5f8e96b6b683cc068fb1fe1bfc2b4"
    },
    {
      "id": "tx-old-m25-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2362",
      "kind": "official-announcement",
      "scope": "8 月 7 日起，腾讯云 MiniMax M2.5 下线。个人通用套餐旧名切换至 Auto。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2362",
      "contentSha256": "b440058d774e7d757ac0bd28ef5ea389dcdb270d25e64a6ea6c19dc6a39e867f"
    },
    {
      "id": "tx-old-kimi-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2414",
      "kind": "official-announcement",
      "scope": "8 月 31 日起，腾讯云 Kimi K2.5 下线。个人通用套餐旧名切换至 Auto。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2414",
      "contentSha256": "ceffe7e695d6e73f1a792ce3f691f41f63dcc46d19e9e49f857e3f0922299aaa"
    },
    {
      "id": "tx-old-glm-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2469",
      "kind": "official-announcement",
      "scope": "10 月 9 日起，腾讯云 GLM 5、5.1 下线。Token Plan 重定向至 GLM 5.3。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2469",
      "contentSha256": "b28a2ce9c7ed97866bbadbad7532138bb33cf983c1421e5c1c1cd4e03d0d85c6"
    },
    {
      "id": "tx-old-m27-20261226",
      "url": "https://cloud.tencent.com/announce/detail/2511",
      "kind": "official-announcement",
      "scope": "11 月 17 日 23:59:59 起，腾讯云 MiniMax M2.7 下线，Token Plan 切换到 MiniMax M3。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2511",
      "contentSha256": "2e56d375353dcbdd159deada721f56cf0d2584885ec7966d405d9747daab4e10"
    },
    {
      "id": "tx-migration-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/131382",
      "kind": "official-doc",
      "scope": "TokenHub 迁移需要新地址与 API Key，按量 OpenAI 兼容地址为 https://tokenhub.tencentmaas.com/v1。部分旧混元 ID 在新平台不再支持。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/131382",
      "contentSha256": "253f294a3f1b4565418ef6081458a6cf6b68ad03e92ee93d811f500bb9245d52"
    },
    {
      "id": "tx-plan-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/130060",
      "kind": "official-doc",
      "scope": "通用 Token Plan 个人版四档支持 tc-code-latest、hy4、hy4-flash。OpenAI 接口地址为 https://tokenhub.tencentmaas.com/plan/v3。Hy 专属套餐的名单独立，不含 Auto。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130060",
      "contentSha256": "bafbdebf4466b5ed2afcf0d44c4001940ca4d105bcc384c7040a0706b93b9d4e"
    },
    {
      "id": "tx-models-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/130051",
      "kind": "official-doc",
      "scope": "Hy4 与 Hy4.1 Flash 的 ID、上下文、独立输入输出上限、视觉、思考与工具能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130051",
      "contentSha256": "81cd4dbcfed37fbe992bf3aa90979701283116b44017d9286a5316d7c518b821"
    },
    {
      "id": "tx-price-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/130055/",
      "kind": "official-doc",
      "scope": "广州在线推理按量人民币刊例价，按每百万 token 的输入、输出、缓存命中分别记录。Hy4 五折至北京时间 2026 年 12 月 31 日 23:59:59，之后恢复刊例价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130055/",
      "contentSha256": "7c02c6a02fc926ed3f028731126f80a055e285f998adf8c8a4b7ae254a437fe5"
    },
    {
      "id": "tx-thinking-20261226",
      "url": "https://cloud.tencent.com/document/product/1823/131208",
      "kind": "official-doc",
      "scope": "Hy4 与 Hy4.1 Flash 的默认思考和推理档位，以及工具调用轮回填 reasoning_content 的要求。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/131208",
      "contentSha256": "f66b6265263ed7f426cb36476ac9b467b1edee05a410786cdb2176bbce339d40"
    },
    {
      "id": "legacy-v151",
      "url": "https://cloud.tencent.com/document/api/1729/105701",
      "resolvedUrl": "https://cloud.tencent.com/document/api/1729/105701",
      "kind": "official-doc",
      "scope": "旧混元对话接口使用示例和模型限定。接口级说明不能证明所有日期快照的独立参数。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b6dd582383516234d78db53f7d94f43aef22e9c8d0cf472d720e906c9158ef43"
    },
    {
      "id": "old-auto-v151",
      "url": "https://cloud.tencent.com/document/product/1823/130062",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130062",
      "kind": "official-doc",
      "scope": "腾讯云 OpenClaw 官方配置示例列出旧域名、OpenAI 兼容协议和 Auto ID。示例数值不表示平台上限。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "efb69646de78b3b1178586a9b65d2b58ac81174957d24e264ba58af98e34b66f"
    },
    {
      "id": "teplan-v151",
      "url": "https://cloud.tencent.com/document/product/1823/130060",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130060",
      "kind": "official-doc",
      "scope": "TokenHub 个人套餐支持范围、通用套餐的 Auto、Hy4 及 Flash 名称与路由。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "bafbdebf4466b5ed2afcf0d44c4001940ca4d105bcc384c7040a0706b93b9d4e"
    },
    {
      "id": "teprice-v151",
      "url": "https://cloud.tencent.com/document/product/1823/133811",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/133811",
      "kind": "official-doc",
      "scope": "通用个人套餐 Auto 按包型扣积分，Hy4 和 Flash 有独立计量和优惠说明。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "c8292f01a71eb47d84181dbeee5971b70039af1d43dcd35f43e8de0f46365e59"
    },
    {
      "id": "temodels-v151",
      "url": "https://cloud.tencent.com/document/product/1823/130051",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130051",
      "kind": "official-doc",
      "scope": "TokenHub 当前模型表，Hy3 的思考能力、256k 窗口、192k 输入、128k 输出。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "81cd4dbcfed37fbe992bf3aa90979701283116b44017d9286a5316d7c518b821"
    },
    {
      "id": "te3ret-v151",
      "url": "https://cloud.tencent.com/announce/detail/2602",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2602",
      "kind": "official-announcement",
      "scope": "2026 年 12 月 30 日北京时间零点，TokenHub 的 Hy3 将对符合条件的用户改用 hy4-flash，未达条件可能报错。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b415aed9d10ea544748562fc7629a63816ce821f79bb576b60e2f4d507e740cf"
    },
    {
      "id": "te3preview-v151",
      "url": "https://cloud.tencent.com/announce/detail/2391",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2391",
      "kind": "official-announcement",
      "scope": "TokenHub 的 hy3-preview 于 8 月 31 日下线，后付费入口自动切换到 Hy3。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a02f8c529ca7079fa1910e389e2f09a86d83a4b44e677946cf50c889b3e6e70e"
    },
    {
      "id": "tereleases-v151",
      "url": "https://cloud.tencent.com/document/product/1729/97765",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130675",
      "kind": "official-doc",
      "scope": "腾讯云产品动态，7 月 6 日支持 Hy3。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "40b4f0d89acc15efcbda4b6945d292b428370716806e1b51149ee2c3fd9bb806"
    },
    {
      "id": "migration-v151",
      "url": "https://cloud.tencent.com/document/product/1823/131382",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/131382",
      "kind": "official-doc",
      "scope": "旧混元平台与 TokenHub 迁移边界，不支持的旧模型名称。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "253f294a3f1b4565418ef6081458a6cf6b68ad03e92ee93d811f500bb9245d52"
    },
    {
      "id": "tedates-v151",
      "url": "https://cloud.tencent.com/announce/detail/2301",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2301",
      "kind": "official-announcement",
      "scope": "旧版混元下线通知。个人套餐短 ID 不足以证明旧按量日期版本的全部参数。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "0fe4cf86e2167f2b73e36128f0bafcb064b5f8e96b6b683cc068fb1fe1bfc2b4"
    },
    {
      "id": "teapi-v151",
      "url": "https://cloud.tencent.com/document/product/1823/130078",
      "resolvedUrl": "https://cloud.tencent.com/document/product/1823/130078",
      "kind": "official-doc",
      "scope": "TokenHub 协议支持表中的视觉型号和日期后缀。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "41e05e8002b671f8034e7fc0dd3816dc315b92d7836489e2d6b8e98a90c25349"
    },
    {
      "id": "adp-vision-v151",
      "url": "https://cloud.tencent.com/announce/detail/2328",
      "resolvedUrl": "https://cloud.tencent.com/announce/detail/2328",
      "kind": "official-announcement",
      "scope": "腾讯云智能体开发平台的视觉模型迁移。仅核对历史名称，不能证明按量接口参数。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "d99af2972e098d38b28fd1c6e7f5bd9b3b839578847a4b93f7c53fffff2e044b"
    }
  ]
}
```
<!-- source-metadata:end -->
