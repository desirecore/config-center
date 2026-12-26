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
    }
  ]
}
```
<!-- source-metadata:end -->
