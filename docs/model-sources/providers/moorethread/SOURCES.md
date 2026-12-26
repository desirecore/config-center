# 摩尔线程：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### moorethread

- 入口：[moorethread](https://code.mthreads.com/)
- 类型：`official-doc`；当前读取状态：`shell`；地域/接入面：`moorethread 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

官网当前只返回应用壳。模型路由别名与服务端映射需要账号模型清单确认。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 的逐项复核

本节链接在 2026-12-26 读取，成功项记录官方 HTML、Markdown 或文本的原始响应正文摘要。早期页面壳和失败记录保留。 未执行付费调用。

### mt-plan-v151

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/) · `fetched`。夸娥云编程套餐公开概览，列出支持的模型及工具。

### mt-tools-v151

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/) · `fetched`。夸娥云的 OpenAI 兼容入口及 GLM-4.7 示例，不能证明旧入口与新入口复用凭据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moorethread",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "moorethread",
      "url": "https://code.mthreads.com/",
      "kind": "official-doc",
      "scope": "moorethread 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "contentSha256": "9e00ed825718527aa14241054147d5ee0db12e59cd630b0ae559df4678262a52",
      "resolvedUrl": "https://code.mthreads.com/"
    },
    {
      "id": "mt-plan-v151",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/",
      "kind": "official-doc",
      "scope": "夸娥云编程套餐公开概览，列出支持的模型及工具。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "1d5fe457621330c3cce7910b0577987ce78b32d685f0de37d68999364d29263e"
    },
    {
      "id": "mt-tools-v151",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/",
      "kind": "official-doc",
      "scope": "夸娥云的 OpenAI 兼容入口及 GLM-4.7 示例，不能证明旧入口与新入口复用凭据。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "d12401c39f08fd7bfb5d5c791b53efed92b0023564cbaa437a8c6e908ba73a30"
    }
  ]
}
```
<!-- source-metadata:end -->
