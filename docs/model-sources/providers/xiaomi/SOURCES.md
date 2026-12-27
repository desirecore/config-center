# 小米 MiMo：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### xiaomi

- 入口：[xiaomi](https://mimo.mi.com/docs/en-US/news/latest/v2-6)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`xiaomi 官方入口；具体地域与接入面待该页面逐字段确认`。

### xiaomi-models

- 入口：[xiaomi-models](https://mimo.mi.com/docs/en-US/quick-start/summary/model)
- 本轮实际读取正文；MiMo API 模型目录；窗口/输出K换算取现有二进制K，1M按百万。

### xiaomi-price

- 入口：[xiaomi-price](https://mimo.mi.com/docs/en-US/price/pay-as-you-go)
- 本轮实际读取正文；国内实时API CNY/M 与海外USD/M 分表；不是Token Plan额度。

### xiaomi-plan

- 入口：[xiaomi-plan](https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription)
- 本轮实际读取正文；MiMo Token Plan独立Credit额度和编程工具限制。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-03 字段复核：xiaomi-models

目录明示当前文本型号1M上下文、128K输出，ASR 8K/2K，TTS 8K/8K。1M采用1000000，128K采用131072、8K8192、2K2048；短写换算是明确的本仓约定，精确整数与API响应仍需进一步核实。V2.5两型号北京时间2026-10-21 10:00退役；未到期不删除历史模型。

## 2026-10-03 字段复核：xiaomi-price

实际读取国内实时单价：Pro 3/6/cache0.025，Flash1/2/cache0.02，UltraSpeed30/60/cache0.25；V2.5-Pro沿用Pro单价。ASR按小时、TTS限时免费、Batch价格不同，不能套入每百万token字段。

## 2026-10-03 字段复核：xiaomi-plan

明确列8个模型，套餐与普通API余额不互通；没有UltraSpeed。仅提升实际列出的套餐modelName证明，不把API价格/窗口直接作为套餐合同。

## 2026-12-26 增量核查

### xiaomi-list-20261226

[官网原文](https://mimo.mi.com/docs/en-US/quick-start/summary/model)（`fetched`）。小米官方 API 模型页正文明确 2026-10-21 北京时间 10:00 退役 mimo-v2.5-pro 与 mimo-v2.5，原 ID 失效。2.5 语音识别与合成仍在支持列表中。

### xiaomi-deprecation-20261226

[官网原文](https://mimo.mi.com/docs/updates/deprecate)（`shell`）。退役详情链接只返回页面壳，停服时点使用上述模型页可读正文。

## 2026-12-26 旧记录逐项复核

区分桌面邀测名与开放平台 API，系统切换日与最终停服日分别记录。

### xm-cn-preview-review-20261226

[官方原文](https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop)（`fetched`）。小米 MiMo Desktop 邀测公告，只证明预览代号与桌面使用场景。

### xm-list-review-20261226

[官方原文](https://mimo.mi.com/docs/en-US/quick-start/summary/model)（`fetched`）。小米开放平台公开 API 型号表。语音合成的窗口和输出单元格共同覆盖三条 TTS 型号。

### xm-price-review-20261226

[官方原文](https://mimo.mi.com/docs/en-US/price/pay-as-you-go)（`fetched`）。小米按量价格表。未列入的 TTS 及内测型号没有据此填入零价。

### xm-retire-review-20261226

[官方原文](https://mimo.mi.com/docs/zh-CN/updates/deprecate)（`fetched`）。小米下线公告。系统替换时间与原始 ID 最终失效时间分别核对。

### xm-tts-cn-review-20261226

[官方原文](https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/audio/speech-synthesis-v2.5)（`fetched`）。MiMo-V2.5-TTS 三款语音合成模型的精确名称和使用方式，区分预设、复刻和音色设计。

## 2026-12-26 目录与源码复核（批次 152）

桌面端邀测公告和开放平台 API 分开核对。客户端动态获取的目录不能作为期望型号的硬编码能力证明。

### v152-xiaomi-catalog

[官方来源](https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/provider/models-catalog.ts)（`fetched`）。MiMo Code 的模型清单实现依赖运行时目录，可用实体由当前目录控制。静态快照不能证明账号已获预览权限。

### v152-xiaomi-plugin

[官方来源](https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/plugin/mimo.ts)（`fetched`）。MiMo Code 官方插件按登录端点区分供应商，未给出这两个预览 ID 在公共 API 的独立调用合同。

### v152-xm-latest

[官方来源](https://mimo.mi.com/docs/zh-CN/updates/model)（`fetched`）。小米开放平台的版本发布历史，未见两个桌面邀测代号作为独立 API 型号。

### v152-xm-list

[官方来源](https://api.xiaomimimo.com/v1/models)（`unreadable`）。小米开放平台模型目录请求返回 HTTP 401，未取得当前账号的预览模型能力或上限。

### v152-xm-mimo-api

[官方来源](https://mimo.mi.com/docs/en-US/quick-start/summary/model)（`fetched`）。小米 API 的当前公开型号及限制，未列出桌面邀测代号。

### v152-xm-mimo-cn

[官方来源](https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop)（`fetched`）。小米桌面端邀测公告列出两款预览代号，适用范围为 MiMo Desktop。

## 2026-12-26 批次 154 核查

### mimo-desktop-en-v154

[官方来源](https://mimo.mi.com/docs/en-US/news/latest/mimo-desktop)（`fetched`）。桌面应用英文公告将两款 MiMo-X Preview 标为限时邀测代号，未提供同名公开 API 的请求示例。

### mimo-model-cn-v154

[官方来源](https://mimo.mi.com/docs/zh-CN/quick-start/summary/model)（`fetched`）。小米开放平台中文模型总览。无法通过该表确认两款桌面预览名的 API 窗口、图像能力和价格。

## 2026-12-26 批次 155 复核

重读 [原桌面邀测公告](#v152-xm-mimo-cn)、[开放平台中文型号表](#mimo-model-cn-v154)、更新与下线说明。小米文档最终域名为 `mimo.mi.com`，三份源码资料的页面均在 `github.com` 返回 HTTP 200，摘要按固定提交的中文 README 文件字节计算。匿名复查[开放平台目录](#v152-xm-list)返回 HTTP 401，未取得账号权限清单。

[本仓旧预设](https://github.com/desirecore/config-center/commit/b4ff98c38c9747442d90fc83a1e2430bef275502)由早期桌面邀测名称建立。桌面正式公开后，官方说明已换用 V2.6 系列。本仓撤下两个未经证实的公开 API 预设，仍保留旧身份及原始快照。没有把桌面发布日当作 API 停服日，亦未推断新旧 ID 之间存在转发关系。

### mimo-invite-v155

[官方资料](https://github.com/XiaomiMiMo/MiMo-Code/blob/eab323a9e5e59ca756eb6451c093df31c57202be/README.zh.md#L21-L35) · `fetched`。桌面正式开放前的中文 README。两个 MiMo-X 代号属于限时限量邀测，未给出开放平台调用合同。

### mimo-ga-v155

[官方资料](https://github.com/XiaomiMiMo/MiMo-Code/blob/c7dbd85d815438c128b8e578ec57da313b696784/README.zh.md#L21-L35) · `fetched`。2026-10-13 正式开放变更在同一段撤去邀测及两款 X-Preview 代号，改列 MiMo-V2.6-Pro 和 MiMo-V2.6-Flash。

### mimo-current-v155

[官方资料](https://github.com/XiaomiMiMo/MiMo-Code/blob/0be6ddd91514c906440b2c6503d3009f909efa39/README.zh.md#L21-L35) · `fetched`。本次核查时官方主分支仍以 V2.6 Pro、Flash 介绍桌面端，没有将 X-Preview 定义成这两个 API 的别名。

## 2026-12-26 批次 158

### xm-thinking-api-v158

[官方原文](https://mimo.mi.com/docs/en-US/api/chat/openai-api-post) · `fetched`。三款 V2.6 指定型号的 thinking.type 默认 enabled，可关闭。

### xm-retirement-v158

[官方原文](https://mimo.mi.com/docs/zh-CN/updates/deprecate) · `fetched`。V2.5 旧请求名 2026-10-14 临时转发、10-21 下线。

### xm-cn-fees-20261228

[官方原文](https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go) · 2026-12-28 · `fetched`。小米中国大陆按量 API 的实时与批量推理、缓存命中、语音识别的计量精度。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xiaomi",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "xiaomi",
      "url": "https://mimo.mi.com/docs/en-US/news/latest/v2-6",
      "kind": "official-doc",
      "scope": "xiaomi 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "101d0e7233e16966073506c525bc95ae192b906eb7d2e31659598e04b22a94b0",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/news/latest/v2-6"
    },
    {
      "id": "xiaomi-models",
      "url": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "kind": "official-doc",
      "scope": "MiMo API 模型目录；窗口/输出K换算取现有二进制K，1M按百万",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "b1237c793e11793d5b0dfc7451af0c0efe8319bdca6b8be2720ace532dfe93be",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/quick-start/summary/model"
    },
    {
      "id": "xiaomi-price",
      "url": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
      "kind": "official-doc",
      "scope": "国内实时API CNY/M 与海外USD/M 分表；不是Token Plan额度",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "d0292517cfd66072dc8d11bda632aa0bb9f21e9f295b6e5a9129b404a4b62319",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go"
    },
    {
      "id": "xiaomi-plan",
      "url": "https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription",
      "kind": "official-doc",
      "scope": "MiMo Token Plan独立Credit额度和编程工具限制",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "757af8dfd5c3ec8ab8576349e072489fc2bcf2ab436ed9f427e21ca8a44a335c",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/tokenplan/Token%20Plan/subscription"
    },
    {
      "id": "xiaomi-list-20261226",
      "url": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "kind": "official-doc",
      "scope": "小米官方 API 模型页正文明确 2026-10-21 北京时间 10:00 退役 mimo-v2.5-pro 与 mimo-v2.5，原 ID 失效。2.5 语音识别与合成仍在支持列表中。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5f0cae198d228243f136058e39ff6e64c2ef09a638a2acae7c4bde2f5594b03e",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/quick-start/summary/model"
    },
    {
      "id": "xiaomi-deprecation-20261226",
      "url": "https://mimo.mi.com/docs/updates/deprecate",
      "kind": "official-doc",
      "scope": "退役详情链接只返回页面壳，停服时点使用上述模型页可读正文。",
      "retrieval": "shell",
      "checkedAt": "2026-12-26",
      "contentSha256": null,
      "resolvedUrl": "https://mimo.mi.com/docs/updates/deprecate"
    },
    {
      "id": "xm-cn-preview-review-20261226",
      "url": "https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop",
      "kind": "official-doc",
      "scope": "小米 MiMo Desktop 邀测公告，只证明预览代号与桌面使用场景。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ac67b50c1c177ed05b258b7023597e116d1483f67b222ad69bddc00f37d5d756"
    },
    {
      "id": "xm-list-review-20261226",
      "url": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "kind": "official-doc",
      "scope": "小米开放平台公开 API 型号表。语音合成的窗口和输出单元格共同覆盖三条 TTS 型号。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5f0cae198d228243f136058e39ff6e64c2ef09a638a2acae7c4bde2f5594b03e"
    },
    {
      "id": "xm-price-review-20261226",
      "url": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/price/pay-as-you-go",
      "kind": "official-doc",
      "scope": "小米按量价格表。未列入的 TTS 及内测型号没有据此填入零价。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "40f8eedad2b7032389d579e89cf4d8010e5664b879d418ca8013905b36a29199"
    },
    {
      "id": "xm-retire-review-20261226",
      "url": "https://mimo.mi.com/docs/zh-CN/updates/deprecate",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/updates/deprecate",
      "kind": "official-doc",
      "scope": "小米下线公告。系统替换时间与原始 ID 最终失效时间分别核对。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "fe2ff864d56587daca4f2f24f4e600b582e0be5907e36bb3a84046ec7fb74f1d"
    },
    {
      "id": "xm-tts-cn-review-20261226",
      "url": "https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/audio/speech-synthesis-v2.5",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/quick-start/usage-guide/audio/speech-synthesis-v2.5",
      "kind": "official-doc",
      "scope": "MiMo-V2.5-TTS 三款语音合成模型的精确名称和使用方式，区分预设、复刻和音色设计。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "0f45cec5d0961259d284708e1550d374baf5d5b274f3940db6af01b631b5872d"
    },
    {
      "id": "v152-xiaomi-catalog",
      "url": "https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/provider/models-catalog.ts",
      "resolvedUrl": "https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/provider/models-catalog.ts",
      "kind": "official-repository",
      "scope": "MiMo Code 的模型清单实现依赖运行时目录，可用实体由当前目录控制。静态快照不能证明账号已获预览权限。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "9fbc78f10f10d399664bbc0bfb2d48c67cb1954b7a73a3ccb431fc6a8c90677c"
    },
    {
      "id": "v152-xiaomi-plugin",
      "url": "https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/plugin/mimo.ts",
      "resolvedUrl": "https://github.com/XiaomiMiMo/MiMo-Code/blob/8aa8307e32859e49f76fe2563a10ecc09b368e93/packages/cli/src/plugin/mimo.ts",
      "kind": "official-repository",
      "scope": "MiMo Code 官方插件按登录端点区分供应商，未给出这两个预览 ID 在公共 API 的独立调用合同。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "b3be7eef52fb5d6336b92c266785f7df22b34eb2756d184a31b8f19e9823726d"
    },
    {
      "id": "v152-xm-latest",
      "url": "https://mimo.mi.com/docs/zh-CN/updates/model",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/updates/model",
      "kind": "official-doc",
      "scope": "小米开放平台的版本发布历史，未见两个桌面邀测代号作为独立 API 型号。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8aa64975633b5afec85be04ae25bb31e9217508a357fa06860c3b213146f666a"
    },
    {
      "id": "v152-xm-list",
      "url": "https://api.xiaomimimo.com/v1/models",
      "resolvedUrl": "https://api.xiaomimimo.com/v1/models",
      "kind": "official-api",
      "scope": "小米开放平台模型目录请求返回 HTTP 401，未取得当前账号的预览模型能力或上限。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable",
      "contentSha256": null
    },
    {
      "id": "v152-xm-mimo-api",
      "url": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/quick-start/summary/model",
      "kind": "official-doc",
      "scope": "小米 API 的当前公开型号及限制，未列出桌面邀测代号。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5f0cae198d228243f136058e39ff6e64c2ef09a638a2acae7c4bde2f5594b03e"
    },
    {
      "id": "v152-xm-mimo-cn",
      "url": "https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/news/latest/mimo-desktop",
      "kind": "official-doc",
      "scope": "小米桌面端邀测公告列出两款预览代号，适用范围为 MiMo Desktop。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ac67b50c1c177ed05b258b7023597e116d1483f67b222ad69bddc00f37d5d756"
    },
    {
      "id": "mimo-desktop-en-v154",
      "url": "https://mimo.mi.com/docs/en-US/news/latest/mimo-desktop",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/news/latest/mimo-desktop",
      "kind": "official-doc",
      "scope": "桌面应用英文公告将两款 MiMo-X Preview 标为限时邀测代号，未提供同名公开 API 的请求示例。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "11a94668ac0c5140db3b3b44901b8af4ae87af8f5beab6845dbfc04b08c6239c"
    },
    {
      "id": "mimo-model-cn-v154",
      "url": "https://mimo.mi.com/docs/zh-CN/quick-start/summary/model",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/quick-start/summary/model",
      "kind": "official-doc",
      "scope": "小米开放平台中文模型总览。无法通过该表确认两款桌面预览名的 API 窗口、图像能力和价格。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "7efa46397b0eac604d7d38ddfd54373ca74091eae610552ae363e155e21b31de"
    },
    {
      "id": "mimo-invite-v155",
      "url": "https://github.com/XiaomiMiMo/MiMo-Code/blob/eab323a9e5e59ca756eb6451c093df31c57202be/README.zh.md#L21-L35",
      "resolvedUrl": "https://github.com/XiaomiMiMo/MiMo-Code/blob/eab323a9e5e59ca756eb6451c093df31c57202be/README.zh.md#L21-L35",
      "kind": "official-repository",
      "scope": "桌面正式开放前的中文 README。两个 MiMo-X 代号属于限时限量邀测，未给出开放平台调用合同。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "48f8df94c93d3852124a956ad07c2f7555ecd4805bcf8c38f2e1c97786bcf6c8"
    },
    {
      "id": "mimo-ga-v155",
      "url": "https://github.com/XiaomiMiMo/MiMo-Code/blob/c7dbd85d815438c128b8e578ec57da313b696784/README.zh.md#L21-L35",
      "resolvedUrl": "https://github.com/XiaomiMiMo/MiMo-Code/blob/c7dbd85d815438c128b8e578ec57da313b696784/README.zh.md#L21-L35",
      "kind": "official-repository",
      "scope": "2026-10-13 正式开放变更在同一段撤去邀测及两款 X-Preview 代号，改列 MiMo-V2.6-Pro 和 MiMo-V2.6-Flash。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "86c9a9411ed4fe9c257359209e29ff623d4823b23a6993bb7a7966a417eb67f3"
    },
    {
      "id": "mimo-current-v155",
      "url": "https://github.com/XiaomiMiMo/MiMo-Code/blob/0be6ddd91514c906440b2c6503d3009f909efa39/README.zh.md#L21-L35",
      "resolvedUrl": "https://github.com/XiaomiMiMo/MiMo-Code/blob/0be6ddd91514c906440b2c6503d3009f909efa39/README.zh.md#L21-L35",
      "kind": "official-repository",
      "scope": "本次核查时官方主分支仍以 V2.6 Pro、Flash 介绍桌面端，没有将 X-Preview 定义成这两个 API 的别名。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "8c4bfe86a0a5cb93592b9d6ed5ca3e92365a27ed0699309c5d343bcc2760382a"
    },
    {
      "id": "xm-thinking-api-v158",
      "url": "https://mimo.mi.com/docs/en-US/api/chat/openai-api-post",
      "resolvedUrl": "https://mimo.mi.com/docs/en-US/api/chat/openai-api-post",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "三款 V2.6 指定型号的 thinking.type 默认 enabled，可关闭。",
      "checkedAt": "2026-12-26",
      "contentSha256": "b65c5e3a3cab3f8523a3f930331b9c6b9b3955019932b0222b1706fdd5f528e8"
    },
    {
      "id": "xm-retirement-v158",
      "url": "https://mimo.mi.com/docs/zh-CN/updates/deprecate",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/updates/deprecate",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "V2.5 旧请求名 2026-10-14 临时转发、10-21 下线。",
      "checkedAt": "2026-12-26",
      "contentSha256": "fe2ff864d56587daca4f2f24f4e600b582e0be5907e36bb3a84046ec7fb74f1d"
    },
    {
      "id": "xm-cn-fees-20261228",
      "url": "https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go",
      "resolvedUrl": "https://mimo.mi.com/docs/zh-CN/price/pay-as-you-go",
      "kind": "official-doc",
      "scope": "小米中国大陆按量 API 的实时与批量推理、缓存命中、语音识别的计量精度。",
      "checkedAt": "2026-12-28",
      "retrieval": "fetched"
    }
  ]
}
```
<!-- source-metadata:end -->
