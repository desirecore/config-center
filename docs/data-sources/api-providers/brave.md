# Brave Search API

## 2026-12-26 核查

[Brave Web Search GET 参考](https://api-dashboard.search.brave.com/api-reference/web/search/get) 的请求示例列出当前端点、订阅令牌请求头及 JSON 和 gzip 请求头。查询参数 `q` 为必填文本，`count` 为整数，最多 20 条。响应表列出 `web.results` 中的 `title`、`url`、`description` 和可空的 `page_age`，后者可能取网页发布或最后修改日期。

模板变量和本地凭据引用不属于官方参数。未测试用户账号、返回数量或日期缺失时的展示。

## 2026-10-03 历史记录

本轮读取失败，以下仅锁定现有待核合同，尚未证明字段有效。补官网正文并核实字段后再提升状态。

仅下列 `verifiedFields` 有本轮字段证明。模板插值、凭据配置与实际调用需在客户端单独验收。

<!-- data-source:start -->
```json
{
  "kind": "api-contract",
  "config": "api-providers/web-search/brave.json",
  "checkedAt": "2026-12-26",
  "status": "partial",
  "sources": [
    {
      "url": "https://api.search.brave.com/app/documentation/web-search/get-started",
      "retrieval": "failed",
      "checkedAt": "2026-10-03",
      "resolvedUrl": null,
      "contentSha256": null,
      "failure": "HTTP Error 403: Forbidden"
    },
    {
      "url": "https://api-dashboard.search.brave.com/api-reference/web/search/get",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://api-dashboard.search.brave.com/api-reference/web/search/get",
      "contentSha256": "25319703cf8027d8ff564605f33af28e15ef1d36cbe90690b9b62f90b2f516eb"
    }
  ],
  "verifiedFields": [
    "endpoint",
    "method",
    "auth.type",
    "auth.headerName",
    "request.headers.Accept",
    "request.headers.Accept-Encoding",
    "response.resultsPath",
    "response.item.titlePath",
    "response.item.urlPath",
    "response.item.snippetPath",
    "response.item.pageAgePath"
  ],
  "claims": {
    "endpoint": "https://api.search.brave.com/res/v1/web/search",
    "method": "GET",
    "auth": {
      "type": "header",
      "headerName": "X-Subscription-Token",
      "apiKeyRef": "brave"
    },
    "request": {
      "headers": {
        "Accept": "application/json",
        "Accept-Encoding": "gzip"
      },
      "queryParams": {
        "q": "${query}",
        "count": "${maxResults}"
      }
    },
    "response": {
      "resultsPath": "web.results",
      "item": {
        "titlePath": "title",
        "urlPath": "url",
        "snippetPath": "description",
        "pageAgePath": "page_age"
      }
    }
  }
}
```
<!-- data-source:end -->
