# DeepSeek：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### deepseek-pricing

- 入口：[deepseek-pricing](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`DeepSeek 国内 CNY 按量 API；峰谷价格分别列出`。
### deepseek-thinking

- 入口：[deepseek-thinking](https://api-docs.deepseek.com/guides/thinking_mode/)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`DeepSeek 原厂 Chat/Anthropic/Responses 的思考合同`。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

官网窗口/输出使用 1M/384K 简写，本仓保留十进制 1000000/384000 的保守解释；不是官网返回的逐 token 精确整数。若未来 API 返回明文上限，应以对应接入面的明文值复核。

## 2026-12-26 增量核查

### deepseek-news-20261226

[官网原文](https://api-docs.deepseek.com/zh-cn/updates/)（`fetched`）。原厂 12 月 14 日更新 DeepSeek-V4.1-Flash-1214，仍使用 deepseek-flash。9 月 10 日起旧 V4 Flash 与 Vision Exp 请求转发。

### deepseek-price-20261226

[官网原文](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)（`fetched`）。原厂国内 Chat Completions 端点、当前版本、视觉和工具、1M 窗口及 384K 最大输出、峰谷时段、缓存命中和并发数。计价单位为人民币每百万 token。

### deepseek-cn-thinking-20261226

[官网原文](https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/)（`fetched`）。中文原厂思考指南列出 low、high 和 max 三档及默认值，说明关闭方式、不同型号的采样限制和工具轮次思考回传要求。英文入口重试超时，使用此页正文。

## 2026-12-26 批次 151 逐项复核

旧名称和固定版本分别核查。下线或转发只针对 DeepSeek 的直连入口，不把其他供应商仍使用的版本名判为全局停服。权重配置的位置数与托管 API 对外公布的预算独立记录。

### ds-events-v151

[官方入口](https://api-docs.deepseek.com/zh-cn/updates/) · `fetched`。历史兼容名称在 V4 上对应的思考模式、7 月切换、视觉实验版与 9 月转发记录。

### ds-apr-v151

[官方入口](https://api-docs.deepseek.com/zh-cn/news/news260424/) · `fetched`。2026 年 4 月 V4 Flash 与 Pro 的 1M 窗口。

### ds-aug-v151

[官方入口](https://api-docs.deepseek.com/zh-cn/news/news260813/) · `fetched`。0813 正式版、V4 Pro 与 Flash 的思考档位和协议支持。

### ds-now-v151

[官方入口](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/) · `fetched`。直连 Pro 当前是 0813，支持思考和非思考，1M 总窗口、最大输出 384K。

### ds-0731-v151

[官方入口](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json) · `fetched`。Flash 0731 权重的最大位置数为 1048576，不能当作托管端的输入上限。

### ds-0813-v151

[官方入口](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json) · `fetched`。Pro 0813 最大位置数与原厂托管窗口分开。

## 批次 157 官方参数复核

### ds-thinking-v157

[官方来源](https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/)。DeepSeek 原厂思考模式与非思考模式的温度、top_p、思维回传与档位限制。

### ds-pricing-v157

[官方来源](https://api-docs.deepseek.com/zh-cn/quick_start/pricing/)。DeepSeek 中国大陆原厂接入，明确模型版本、上下文、输出与峰谷价。

### ds-updates-v157

[官方来源](https://api-docs.deepseek.com/zh-cn/updates/)。原厂升级日志，含旧兼容请求名、各代快照与停服后转派。

### ds-weights-0731-v157

[官方来源](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json)。核对公开权重的精确身份与上下文，独立于托管合同。

### ds-weights-0813-v157

[官方来源](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json)。核对公开权重的精确身份与上下文，独立于托管合同。

### ds-legacy-flash-v157

[官方来源](https://api-docs.deepseek.com/zh-cn/news/news260910/)。原厂说明旧 V4 Flash 与视觉实验版退出，旧请求名转派。

## 2026-12-26 批次 158

### ds-identities-v158

[官方原文](https://api-docs.deepseek.com/zh-cn/updates/) · `fetched`。版本记录区分 0731、0813、1214 和原厂无版本请求 ID。

### ds-0731-weights-v158

[官方原文](https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json) · `fetched`。权重配置报告 1048576 个位置，适用模型权重。

### ds-thinking-api-v158

[官方原文](https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/) · `fetched`。原厂采样参数随模型与思考模式处理。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "deepseek",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "deepseek-pricing",
      "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "kind": "official-doc",
      "scope": "DeepSeek 国内 CNY 按量 API；峰谷价格分别列出",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "5a7b1832592387340f2fc456399b34b89b05f3fa167c2e35909e2fa4afe021e3",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
    },
    {
      "id": "deepseek-thinking",
      "url": "https://api-docs.deepseek.com/guides/thinking_mode/",
      "kind": "official-doc",
      "scope": "DeepSeek 原厂 Chat/Anthropic/Responses 的思考合同",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "35350389e59872d3733f7b7f99f5485c6cbc95f1bc2a71a47ba3ecf30bd7a060",
      "resolvedUrl": "https://api-docs.deepseek.com/guides/thinking_mode/"
    },
    {
      "id": "deepseek-news-20261226",
      "url": "https://api-docs.deepseek.com/zh-cn/updates/",
      "kind": "official-doc",
      "scope": "原厂 12 月 14 日更新 DeepSeek-V4.1-Flash-1214，仍使用 deepseek-flash。9 月 10 日起旧 V4 Flash 与 Vision Exp 请求转发。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "dcbc1471d1ef15c754aa5d4920ab24b093760c6d4110db3cf4d2f1848a5c5cf2",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/updates/"
    },
    {
      "id": "deepseek-price-20261226",
      "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "kind": "official-doc",
      "scope": "原厂国内 Chat Completions 端点、当前版本、视觉和工具、1M 窗口及 384K 最大输出、峰谷时段、缓存命中和并发数。计价单位为人民币每百万 token。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ee96605e4f544e39919083e282456a783cc99786a68b505fb8c3442bc7892b39",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
    },
    {
      "id": "deepseek-cn-thinking-20261226",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/",
      "kind": "official-doc",
      "scope": "中文原厂思考指南列出 low、high 和 max 三档及默认值，说明关闭方式、不同型号的采样限制和工具轮次思考回传要求。英文入口重试超时，使用此页正文。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2bef8f1baa83d3031a0aa9797a849818ffcea113554f7b1e89eeca9a9e7baab7",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/"
    },
    {
      "id": "ds-events-v151",
      "url": "https://api-docs.deepseek.com/zh-cn/updates/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/updates/",
      "kind": "official-doc",
      "scope": "历史兼容名称在 V4 上对应的思考模式、7 月切换、视觉实验版与 9 月转发记录。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "dcbc1471d1ef15c754aa5d4920ab24b093760c6d4110db3cf4d2f1848a5c5cf2"
    },
    {
      "id": "ds-apr-v151",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news260424/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/news/news260424/",
      "kind": "official-doc",
      "scope": "2026 年 4 月 V4 Flash 与 Pro 的 1M 窗口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "221bfe8670d7db0be673c0420e841d529d61bf8bd9394fcd5f74f49a4271d569"
    },
    {
      "id": "ds-aug-v151",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news260813/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/news/news260813/",
      "kind": "official-doc",
      "scope": "0813 正式版、V4 Pro 与 Flash 的思考档位和协议支持。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d7a60e2da133128cc5f82d73b556e4fd52bc543785d3a323be1bb86d0253baa8"
    },
    {
      "id": "ds-now-v151",
      "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "kind": "official-doc",
      "scope": "直连 Pro 当前是 0813，支持思考和非思考，1M 总窗口、最大输出 384K。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ee96605e4f544e39919083e282456a783cc99786a68b505fb8c3442bc7892b39"
    },
    {
      "id": "ds-0731-v151",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "kind": "official-repository",
      "scope": "Flash 0731 权重的最大位置数为 1048576，不能当作托管端的输入上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6c8f3d2d3b48707541b88f32f22ef3f0f8a6b57d8523281e2b8d3cdb0ae9a023"
    },
    {
      "id": "ds-0813-v151",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json",
      "kind": "official-repository",
      "scope": "Pro 0813 最大位置数与原厂托管窗口分开。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9dd2a89255469e120b333668ef5a169b7ae46c00f6bbab786bf0be457546aec0"
    },
    {
      "id": "ds-thinking-v157",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/",
      "kind": "official-doc",
      "scope": "DeepSeek 原厂思考模式与非思考模式的温度、top_p、思维回传与档位限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/",
      "contentSha256": "cefd2213fe0fceb86a90a5e6292cd62b3b4d68102f2e5ac8a6f96406b31352db"
    },
    {
      "id": "ds-pricing-v157",
      "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "kind": "official-doc",
      "scope": "DeepSeek 中国大陆原厂接入，明确模型版本、上下文、输出与峰谷价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/",
      "contentSha256": "ee96605e4f544e39919083e282456a783cc99786a68b505fb8c3442bc7892b39"
    },
    {
      "id": "ds-updates-v157",
      "url": "https://api-docs.deepseek.com/zh-cn/updates/",
      "kind": "official-announcement",
      "scope": "原厂升级日志，含旧兼容请求名、各代快照与停服后转派。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/updates/",
      "contentSha256": "8dff40e885f0c2aa45f3a47a84f4b20ee3cf988dda84c4cb1eb4478b1ed863f6"
    },
    {
      "id": "ds-weights-0731-v157",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "kind": "official-doc",
      "scope": "核对公开权重的精确身份与上下文，独立于托管合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "contentSha256": "6c8f3d2d3b48707541b88f32f22ef3f0f8a6b57d8523281e2b8d3cdb0ae9a023"
    },
    {
      "id": "ds-weights-0813-v157",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json",
      "kind": "official-doc",
      "scope": "核对公开权重的精确身份与上下文，独立于托管合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813/raw/main/config.json",
      "contentSha256": "9dd2a89255469e120b333668ef5a169b7ae46c00f6bbab786bf0be457546aec0"
    },
    {
      "id": "ds-legacy-flash-v157",
      "url": "https://api-docs.deepseek.com/zh-cn/news/news260910/",
      "kind": "official-doc",
      "scope": "原厂说明旧 V4 Flash 与视觉实验版退出，旧请求名转派。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/news/news260910/",
      "contentSha256": "d18ff29c128897a32b37bc90b7abf1f2e477adc67e29ee9c4966c853dd9d5416"
    },
    {
      "id": "ds-identities-v158",
      "url": "https://api-docs.deepseek.com/zh-cn/updates/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/updates/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "版本记录区分 0731、0813、1214 和原厂无版本请求 ID。",
      "checkedAt": "2026-12-26",
      "contentSha256": "82dc20e574227969cc070c5ee8785966c13c38574a74443e7f1e168d83d98a4b"
    },
    {
      "id": "ds-0731-weights-v158",
      "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731/raw/main/config.json",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "权重配置报告 1048576 个位置，适用模型权重。",
      "checkedAt": "2026-12-26",
      "contentSha256": "6c8f3d2d3b48707541b88f32f22ef3f0f8a6b57d8523281e2b8d3cdb0ae9a023"
    },
    {
      "id": "ds-thinking-api-v158",
      "url": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/",
      "resolvedUrl": "https://api-docs.deepseek.com/zh-cn/guides/thinking_mode/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "原厂采样参数随模型与思考模式处理。",
      "checkedAt": "2026-12-26",
      "contentSha256": "cb736615a253bb01e4b2adc1c1cddcf4b730d4de45a7b9f9b27a5c4ed8061eac"
    }
  ]
}
```
<!-- source-metadata:end -->
