# 快手 StreamLake Coding：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### kwai-current

- 入口：[kwai-current](https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`StreamLake 国际 Coding Plan；不覆盖国内 wanqing 别名`。

## 已知边界与核验说明

已找到 StreamLake 官网文档，确认国际 Coding Plan 使用 vanchin.streamlake.ai 和 kat-coder-pro-v2.5。当前仓库是国内 wanqing.streamlakeapi.com 的 kwai-coder 接入；不能将国际端点直接覆盖国内配置。原先论文入口不作为这里的官网主证据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 的逐项复核

本节链接在 2026-12-26 读取，成功项记录官方 HTML、Markdown 或文本的原始响应正文摘要。早期页面壳和失败记录保留。 未执行付费调用。

### kwai-code-v151

[官方入口](https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq) · `fetched`。国内万擎 OpenCode 指南，区分套餐 /api/gateway/coding/v1 和按量 /api/gateway/v1/endpoints。

### kwai-open-v151

[官方入口](https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p) · `fetched`。国内万擎 OpenClaw 接入步骤和套餐端点。示例型号不等于完整套餐清单。

### kwai-plan-v151

[官方入口](https://www.streamlake.com/marketing/coding-plan) · `unreadable`。国内 Coding Plan 活动页本次返回 HTTP 404。

## 2026-12-26 批次 152 深入核查

区分万擎国内和海外域名。原厂文档给出的示例不保证套餐实际接受每一个历史别名。

### kwai-code-v152

[官方入口](https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq) · `fetched`。国内 OpenCode 指南区分按量地址和已订阅 Coding Plan 地址，例子使用 kat-coder-air-v1 并要求按实际型号配置。

### kwai-open-v152

[官方入口](https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p) · `fetched`。国内 OpenClaw 接入要求从推理点详情取得实际 Model ID。

### kw-launch-v152

[官方入口](https://www.streamlake.com/document/WANQING/mdptas54hptu5uvllco) · `fetched`。国内模型公告中已标记 KAT-Coder-Pro-V1 和 V2 停止服务，另有 2.5 ID。未找到 kwai-coder 的别名映射。

### kwai-current-v152

[官方入口](https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9) · `fetched`。国际工具指南使用 vanchin.streamlake.ai 和 kat-coder-pro-v2.5，不能作为国内网关的同名授权证明。

### kwai-public-models-v152

[官方入口](https://wanqing.streamlakeapi.com/api/gateway/coding/v1/models) · `unreadable`。国内 Coding 网关的 GET /models 返回 HTTP 400 并提示缺少 Action，未取得模型列表。

## 2026-12-26 批次 155 复核

本次分别查看国内模型列表、价格表和订阅协议，均由 www.streamlake.com 直接返回 HTTP 200。国内 OpenCode 指南中的旧例 kat-coder-air-v1 也已列入下线清单。活动页返回 404，匿名套餐目录请求提示缺少 Action。后两项都不作为停服证据。

### kwai-models-v155

[官方来源](https://www.streamlake.com/document/WANQING/mdrax1ixkgpgh1ms1na) · `fetched`。2026-12-17 更新的国内万擎模型列表将 KAT-Coder 和 Pro、Air、Exp 的旧版本逐项标为停止服务，包括 Pro V2.5 和 Air V2.5。此状态来自现行列表，不沿用发布时介绍。

### kwai-pricing-v155

[官方来源](https://www.streamlake.com/document/WANQING/mdsorb4ejjptsmfyrn) · `fetched`。2026-12-16 更新的模型服务价格表在 KwaiKAT 系列下将六个版本均标记为已下线。价格更新时间不能当作停服日期，旧按量价格不能当作套餐价格。

### kwai-contract-v155

[官方来源](https://www.streamlake.com/document/WANQING/mjzs5jkkvzy1t7r3n8) · `fetched`。订阅协议将 KwaiKAT Coding Plan 的通常使用范围约定为指定或认可的编码工具。没有核实其他模型或第三方应用的额外授权。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "kwai",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "kwai-current",
      "url": "https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9",
      "kind": "official-doc",
      "scope": "StreamLake 国际 Coding Plan；不覆盖国内 wanqing 别名",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "8775665035fa5f6f4edfae825828e6e75d715e3705dac7de37583e35b2d04b23",
      "resolvedUrl": "https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9"
    },
    {
      "id": "kwai-code-v151",
      "url": "https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq",
      "kind": "official-doc",
      "scope": "国内万擎 OpenCode 指南，区分套餐 /api/gateway/coding/v1 和按量 /api/gateway/v1/endpoints。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ffc54435a3e0d4e2fe80bcf5e34a6e6082796d516ee1e42327d04f327e99a92e"
    },
    {
      "id": "kwai-open-v151",
      "url": "https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p",
      "kind": "official-doc",
      "scope": "国内万擎 OpenClaw 接入步骤和套餐端点。示例型号不等于完整套餐清单。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ea96c0c200581fe8ee6cbafd8f33f2ecb304d95c4aef4b0b4e11caccd6fa43b2"
    },
    {
      "id": "kwai-plan-v151",
      "url": "https://www.streamlake.com/marketing/coding-plan",
      "resolvedUrl": "https://www.streamlake.com/marketing/coding-plan",
      "kind": "official-doc",
      "scope": "国内 Coding Plan 活动页本次返回 HTTP 404。",
      "checkedAt": "2026-12-26",
      "retrieval": "unreadable"
    },
    {
      "id": "kwai-code-v152",
      "url": "https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "国内 OpenCode 指南区分按量地址和已订阅 Coding Plan 地址，例子使用 kat-coder-air-v1 并要求按实际型号配置。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mmbwl465t71egh812sq",
      "contentSha256": "ffc54435a3e0d4e2fe80bcf5e34a6e6082796d516ee1e42327d04f327e99a92e"
    },
    {
      "id": "kwai-open-v152",
      "url": "https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "国内 OpenClaw 接入要求从推理点详情取得实际 Model ID。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mmaj4mk45nity5j3k3p",
      "contentSha256": "ea96c0c200581fe8ee6cbafd8f33f2ecb304d95c4aef4b0b4e11caccd6fa43b2"
    },
    {
      "id": "kw-launch-v152",
      "url": "https://www.streamlake.com/document/WANQING/mdptas54hptu5uvllco",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "国内模型公告中已标记 KAT-Coder-Pro-V1 和 V2 停止服务，另有 2.5 ID。未找到 kwai-coder 的别名映射。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mdptas54hptu5uvllco",
      "contentSha256": "0a75b1690bae53d4aa9be27bbfd725622db6e15b8a3be9f45e4f0a6c8e54c0f0"
    },
    {
      "id": "kwai-current-v152",
      "url": "https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "国际工具指南使用 vanchin.streamlake.ai 和 kat-coder-pro-v2.5，不能作为国内网关的同名授权证明。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://www.streamlake.ai/document/DOC/mg6k6nlp8j6qxicx4c9",
      "contentSha256": "e0e1d5d16ef10b2fd03346e56551ef4647677da0862f3a7cf8f161bef3d69082"
    },
    {
      "id": "kwai-public-models-v152",
      "url": "https://wanqing.streamlakeapi.com/api/gateway/coding/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "国内 Coding 网关的 GET /models 返回 HTTP 400 并提示缺少 Action，未取得模型列表。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://wanqing.streamlakeapi.com/api/gateway/coding/v1/models"
    },
    {
      "id": "kwai-models-v155",
      "url": "https://www.streamlake.com/document/WANQING/mdrax1ixkgpgh1ms1na",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mdrax1ixkgpgh1ms1na",
      "kind": "official-doc",
      "scope": "2026-12-17 更新的国内万擎模型列表将 KAT-Coder 和 Pro、Air、Exp 的旧版本逐项标为停止服务，包括 Pro V2.5 和 Air V2.5。此状态来自现行列表，不沿用发布时介绍。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e445f07ce17b5a610374db61b3063b67b33462a065c3c492b0072d4d53827a8a"
    },
    {
      "id": "kwai-pricing-v155",
      "url": "https://www.streamlake.com/document/WANQING/mdsorb4ejjptsmfyrn",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mdsorb4ejjptsmfyrn",
      "kind": "official-doc",
      "scope": "2026-12-16 更新的模型服务价格表在 KwaiKAT 系列下将六个版本均标记为已下线。价格更新时间不能当作停服日期，旧按量价格不能当作套餐价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "643d3f621c4d3951af5d695780a7ef3b054fc02c8eb885cabba257a769cecb8d"
    },
    {
      "id": "kwai-contract-v155",
      "url": "https://www.streamlake.com/document/WANQING/mjzs5jkkvzy1t7r3n8",
      "resolvedUrl": "https://www.streamlake.com/document/WANQING/mjzs5jkkvzy1t7r3n8",
      "kind": "official-doc",
      "scope": "订阅协议将 KwaiKAT Coding Plan 的通常使用范围约定为指定或认可的编码工具。没有核实其他模型或第三方应用的额外授权。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4984ab43a683edeb12e6dc41909633b3b44acb9fe90bcb1799c5b1740be24a64"
    }
  ]
}
```
<!-- source-metadata:end -->
