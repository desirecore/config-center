# 百川：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### baichuan

- 入口：[baichuan](https://www.baichuan-ai.com/blog/baichuan-M3)
- 类型：`official-doc`；当前读取状态：`unreadable`；地域/接入面：`baichuan 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

2026-10-03 旧入口正文读取失败。保留官网入口和配置快照，所有尚未核实字段明确 pending。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 逐项复核

医疗模型页只返回导航，公开价格表可读。对 M2、M3 与各自的 Plus 同时核实窗口与费用。单次输出上限未公开，不再把整个上下文填作最大输出。每千 token 价乘以 1000 得出每百万 token 价。

### bc-prices-v151

[官方入口](https://platform.baichuan-ai.com/prices) · `fetched`。四个独立型号的 32k 总窗口、按量人民币价和 Plus 自动医疗搜索的独立费用。

### bc-med-v151

[官方入口](https://platform.baichuan-ai.com/docs-v2/medical) · `shell`。医疗模型文档的可读部分只有导航，未用作输出上限、输入模态或采样参数证明。

## 2026-12-26 批次 158

### bc-price-v158

[官方原文](https://platform.baichuan-ai.com/prices) · `fetched`。四款医疗模型的人民币按千 token 费率、32k 窗口及 Plus 搜索费。

### bc-sampling-v158

[官方原文](https://platform.baichuan-ai.com/docs-v2/medical) · `shell`。仅取得导航正文，无法证明四款型号的采样默认值。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "baichuan",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "baichuan",
      "url": "https://www.baichuan-ai.com/blog/baichuan-M3",
      "kind": "official-doc",
      "scope": "baichuan 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "unreadable",
      "checkedAt": "2026-10-03",
      "contentSha256": null,
      "resolvedUrl": null
    },
    {
      "id": "bc-prices-v151",
      "url": "https://platform.baichuan-ai.com/prices",
      "resolvedUrl": "https://platform.baichuan-ai.com/prices",
      "kind": "official-doc",
      "scope": "四个独立型号的 32k 总窗口、按量人民币价和 Plus 自动医疗搜索的独立费用。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "64deb64b0a91f876ed3e36c4b1b468358ef57cb1edc5323ba0f915236d92d36a"
    },
    {
      "id": "bc-med-v151",
      "url": "https://platform.baichuan-ai.com/docs-v2/medical",
      "resolvedUrl": "https://platform.baichuan-ai.com/docs-v2/medical",
      "kind": "official-doc",
      "scope": "医疗模型文档的可读部分只有导航，未用作输出上限、输入模态或采样参数证明。",
      "retrieval": "shell",
      "checkedAt": "2026-12-26"
    },
    {
      "id": "bc-price-v158",
      "url": "https://platform.baichuan-ai.com/prices",
      "resolvedUrl": "https://platform.baichuan-ai.com/prices",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "四款医疗模型的人民币按千 token 费率、32k 窗口及 Plus 搜索费。",
      "checkedAt": "2026-12-26",
      "contentSha256": "64deb64b0a91f876ed3e36c4b1b468358ef57cb1edc5323ba0f915236d92d36a"
    },
    {
      "id": "bc-sampling-v158",
      "url": "https://platform.baichuan-ai.com/docs-v2/medical",
      "resolvedUrl": "https://platform.baichuan-ai.com/docs-v2/medical",
      "kind": "official-doc",
      "retrieval": "shell",
      "scope": "仅取得导航正文，无法证明四款型号的采样默认值。",
      "checkedAt": "2026-12-26",
      "contentSha256": "8c19bef558604baf591f644a4434aee5b79fdeece07a05bddd61d798d5107487"
    }
  ]
}
```
<!-- source-metadata:end -->
