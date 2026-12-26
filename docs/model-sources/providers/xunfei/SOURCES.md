# 讯飞星火：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### xunfei

- 入口：[xunfei](https://www.xfyun.cn/doc/spark/X1http.html)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`讯飞 X2/X1.5 的 HTTP 文档；端点与独立输入/输出限制`。

## 已知边界与核验说明

X2 的 65536 是最大输入，不是已公开的总窗口；本仓 contextWindow 保留为现有客户端的保守预算，未登记为已核字段。输出上限有明文整数 131072。独立最大输入预算须按客户端/schema 兼容规范另行完成。

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 旧记录逐项复核

本轮仅更新 v1 HTTP 的 4.0Ultra。独立 X2 接入保持原配置。

### xf-http-review-20261226

[官方原文](https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html)（`fetched`）。星火 v1 HTTP 的 Ultra 调用名、非思考后端、采样与输出参数、内置插件及函数调用。

### xf-index-review-20261226

[官方原文](https://www.xfyun.cn/doc/spark/Web.html)（`fetched`）。星火 WebSocket 参数用于识别协议差异，不外推到 v1 HTTP。

## 2026-12-26 批次 158

### xf-ultra-limits-v158

[官方原文](https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html) · `fetched`。HTTP /v1 精确 4.0Ultra 最大输入和输出分别为 32K。

### xf-x2-limits-v158

[官方原文](https://www.xfyun.cn/doc/spark/X1http.html) · `fetched`。spark-x 的 /x2 与 /v2 界限。X2 输入 64K、输出 131072，X1.5 输出 65535。

## 2026-12-26 批次 159

### xf-ultra-v159

[官方原文](https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html) · `fetched`。HTTP /v1 Ultra 分列 32K 最大输入和输出上限 32768。

### xf-x2-v159

[官方原文](https://www.xfyun.cn/doc/spark/X1http.html) · `fetched`。/x2 输入 64K、最大输出 131072。/v2 所用 X1.5 有独立上限。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xunfei",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "xunfei",
      "url": "https://www.xfyun.cn/doc/spark/X1http.html",
      "kind": "official-doc",
      "scope": "讯飞 X2/X1.5 的 HTTP 文档；端点与独立输入/输出限制",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "324d06b132ff4ab16a0543157467283dc789153303cf456b44af45d1fc6f1548",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/X1http.html"
    },
    {
      "id": "xf-http-review-20261226",
      "url": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "kind": "official-doc",
      "scope": "星火 v1 HTTP 的 Ultra 调用名、非思考后端、采样与输出参数、内置插件及函数调用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "32ce01143a421ca74dddf837e07af13c2e334e5b2fdfe0ec3592a0181a4e242e"
    },
    {
      "id": "xf-index-review-20261226",
      "url": "https://www.xfyun.cn/doc/spark/Web.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/Web.html",
      "kind": "official-doc",
      "scope": "星火 WebSocket 参数用于识别协议差异，不外推到 v1 HTTP。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "33b8b565f6d1fe3e3cda65ea339d1a49dbc3ce85abcbb86f2c82b89a1eb26baa"
    },
    {
      "id": "xf-ultra-limits-v158",
      "url": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "HTTP /v1 精确 4.0Ultra 最大输入和输出分别为 32K。",
      "checkedAt": "2026-12-26",
      "contentSha256": "32ce01143a421ca74dddf837e07af13c2e334e5b2fdfe0ec3592a0181a4e242e"
    },
    {
      "id": "xf-x2-limits-v158",
      "url": "https://www.xfyun.cn/doc/spark/X1http.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/X1http.html",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "spark-x 的 /x2 与 /v2 界限。X2 输入 64K、输出 131072，X1.5 输出 65535。",
      "checkedAt": "2026-12-26",
      "contentSha256": "8330cedfcd1b181099e1510656c70288befd666ba4c01c3810031e6cb9a27a4d"
    },
    {
      "id": "xf-ultra-v159",
      "url": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "HTTP /v1 Ultra 分列 32K 最大输入和输出上限 32768。",
      "checkedAt": "2026-12-26",
      "contentSha256": "32ce01143a421ca74dddf837e07af13c2e334e5b2fdfe0ec3592a0181a4e242e"
    },
    {
      "id": "xf-x2-v159",
      "url": "https://www.xfyun.cn/doc/spark/X1http.html",
      "resolvedUrl": "https://www.xfyun.cn/doc/spark/X1http.html",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "/x2 输入 64K、最大输出 131072。/v2 所用 X1.5 有独立上限。",
      "checkedAt": "2026-12-26",
      "contentSha256": "8330cedfcd1b181099e1510656c70288befd666ba4c01c3810031e6cb9a27a4d"
    }
  ]
}
```
<!-- source-metadata:end -->
