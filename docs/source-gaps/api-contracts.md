# 非模型 API 待核字段

[缺口总目录](README.md) · [API 来源总导航](../data-sources/README.md)

2026-12-26 复核三项搜索接入后，六项 API 合同都有部分字段证明。各项仅以对应记录的 `verifiedFields` 为准，尚未进行账号调用。

| 接入 | 已取得的官方证据 | 仍待核实 |
| --- | --- | --- |
| [Brave](../data-sources/api-providers/brave.md) | 端点、GET、认证头、响应路径和请求头示例 | 查询参数插值、数量限制、缺少日期时的客户端处理 |
| [豆包搜索 Global](../data-sources/api-providers/doubao-search-global.md) | Global 端点、POST、Bearer、网页检索、摘要长度、结果与成功示例 | 客户端数值插值、可选摘要和错误处理、地域与账号权限 |
| [Serper](../data-sources/api-providers/serper.md) | 官方示例中 `organic` 数组的标题、链接、摘要路径 | 端点、认证、方法与请求参数仍需 API 文档或控制台证据 |

[Tavily](../data-sources/api-providers/tavily.md)、[OpenAI 格式视觉](../data-sources/api-providers/configured-vision-openai.md) 和 [Anthropic 格式视觉](../data-sources/api-providers/configured-vision-anthropic.md) 沿用各自原有核验日期与范围。本轮没有重验这些接口的模板插值、兼容网关认证、API 版本或输出预算。
