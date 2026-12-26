# 豆包搜索 Global

## 2026-12-26 核查

[火山引擎豆包搜索 Global 版](https://docs.volcengine.com/docs/networked-search/doubao-search-global-edition?lang=zh) 的接口页明确指定 `open.feedcoopapi.com/search_api/global_search`、POST 和 Bearer 认证。该服务仅支持按量后付费。网页查询使用 `SearchType=web`，`Query` 为文本，`DocCount` 为数字且最多 20 条，`MaxSnippetLength` 的默认值为 500。

响应结构和成功示例列出 `Result.Documents`、`Title`、`Url`、`Snippet[].Text`、`DocumentInfo.PublishTime` 及 `Result.ErrorCode=0`。只取首个摘要是本仓策略。文档允许摘要和发布时间缺失，失败时 `Result` 也可能为空。未实测客户端数值插值、错误处理及账号地域限制。

## 2026-10-03 历史记录

火山文档读取失败；不能认定其证明 feedcoopapi 的合同。需确认该具体域名所属服务、地域、认证和结果映射。

仅下列 `verifiedFields` 有本轮字段证明。模板插值、凭据配置与实际调用需在客户端单独验收。

<!-- data-source:start -->
```json
{
  "kind": "api-contract",
  "config": "api-providers/web-search/doubao-search-global.json",
  "checkedAt": "2026-12-26",
  "status": "partial",
  "sources": [
    {
      "url": "https://www.volcengine.com/docs/85508/1650263",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "resolvedUrl": "https://docs.volcengine.com/docs/NetworkedQAAgent/FusionInformationSearchAPI?lang=zh",
      "contentSha256": "98f4de231487390a83d6929b01e41e83de77b884dccc3f93e2adeb8036eb1bcc"
    },
    {
      "url": "https://docs.volcengine.com/docs/networked-search/doubao-search-global-edition",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.volcengine.com/docs/networked-search/doubao-search-global-edition?lang=zh",
      "contentSha256": "8829c7271392490f84d771417f42803cdc0d80a9bb5c604ebb1b3301fa41925b"
    }
  ],
  "verifiedFields": [
    "endpoint",
    "method",
    "auth.type",
    "request.bodyTemplate.SearchType",
    "request.bodyTemplate.MaxSnippetLength",
    "response.resultsPath",
    "response.item.titlePath",
    "response.item.urlPath",
    "response.item.snippetPath",
    "response.item.pageAgePath",
    "response.successCondition.path",
    "response.successCondition.equals"
  ],
  "claims": {
    "endpoint": "https://open.feedcoopapi.com/search_api/global_search",
    "method": "POST",
    "auth": {
      "type": "bearer",
      "apiKeyRef": "doubao-search-global"
    },
    "request": {
      "bodyTemplate": {
        "Query": "${query}",
        "SearchType": "web",
        "DocCount": "${maxResults}",
        "MaxSnippetLength": 500
      }
    },
    "response": {
      "resultsPath": "Result.Documents",
      "item": {
        "titlePath": "Title",
        "urlPath": "Url",
        "snippetPath": "Snippet.0.Text",
        "pageAgePath": "DocumentInfo.PublishTime"
      },
      "successCondition": {
        "path": "Result.ErrorCode",
        "equals": 0
      }
    }
  }
}
```
<!-- data-source:end -->
