# Serper

## 2026-12-26 核查

[Serper 官方首页](https://serper.dev/) 的 Google Search 响应示例明确列出 `organic` 数组中每条结果的 `title`、`link` 和 `snippet`。仅据该示例确认四个响应路径。

[Playground](https://serper.dev/playground) 在公开读取时仅返回页面壳，尝试的 `/docs` 入口返回 HTTP 404。尚无足够证据确认请求端点、POST 方法、认证头及 `q`、`num` 参数，也未验证所有响应是否都含上述字段。

## 2026-10-03 历史记录

首页可读，但未找到认证请求与完整响应契约，本轮不能据此确认 X-API-KEY、organic 等字段。需官方控制台文档或示例。

仅下列 `verifiedFields` 有本轮字段证明。模板插值、凭据配置与实际调用需在客户端单独验收。

<!-- data-source:start -->
```json
{
  "kind": "api-contract",
  "config": "api-providers/web-search/serper.json",
  "checkedAt": "2026-12-26",
  "status": "partial",
  "sources": [
    {
      "url": "https://serper.dev/",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "resolvedUrl": "https://serper.dev/",
      "contentSha256": "ad5b407c075ef4357fc4674cafb1b215d2713dc17d65d0607504bfec29b62c6c"
    },
    {
      "url": "https://serper.dev/",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://serper.dev/",
      "contentSha256": "0d002ac38123f019c7a73c4aa5d6c50db67600b4f1dbfc3af5d3623b166e57c2"
    },
    {
      "url": "https://serper.dev/playground",
      "retrieval": "shell",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://serper.dev/playground",
      "contentSha256": "1da5d367512173f275576e6849619ab5a2ece2eedcefe5973f77f934e3db7f8d"
    },
    {
      "url": "https://serper.dev/docs",
      "retrieval": "failed",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://serper.dev/docs",
      "contentSha256": null,
      "failure": "HTTP 404"
    }
  ],
  "verifiedFields": [
    "response.resultsPath",
    "response.item.titlePath",
    "response.item.urlPath",
    "response.item.snippetPath"
  ],
  "claims": {
    "endpoint": "https://google.serper.dev/search",
    "method": "POST",
    "auth": {
      "type": "header",
      "headerName": "X-API-KEY",
      "apiKeyRef": "serper"
    },
    "request": {
      "bodyTemplate": {
        "q": "${query}",
        "num": "${maxResults}"
      }
    },
    "response": {
      "resultsPath": "organic",
      "item": {
        "titlePath": "title",
        "urlPath": "link",
        "snippetPath": "snippet"
      }
    }
  }
}
```
<!-- data-source:end -->
