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
    }
  ]
}
```
<!-- source-metadata:end -->
