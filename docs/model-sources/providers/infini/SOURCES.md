# 无问芯穹：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### infini

- 入口：[infini](https://docs.infini-ai.com/)
- 类型：`official-doc`；当前读取状态：`unreadable`；地域/接入面：`infini 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

本次官网连接失败，没有将第三方对套餐的介绍当官方清单。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 的逐项复核

本节链接在 2026-12-26 读取，成功项记录官方 HTML、Markdown 或文本的原始响应正文摘要。早期页面壳和失败记录保留。 未执行付费调用。

### infini-mod-v151

[官方入口](https://docs.infini-ai.com/gen-studio/models/) · `fetched`。GenStudio 公开预置模型列表及查询入口。未提供本仓旧 Coding 包的精确模型合同。

### infini-code-v151

[官方入口](https://docs.infini-ai.com/shared/gen-studio/coding-tools/gs-use-zcode.html) · `fetched`。ZCode 的 GenStudio 接入示例使用普通 /maas/v1，不能据此确认 /maas/coding/v1。

### infini-deepseek-v151

[官方入口](https://docs.infini-ai.com/gen-studio/api/text-generation/tutorial-reasoning/deepseek.html) · `fetched`。GenStudio 的 DeepSeek 推理文档。未找到旧套餐 deepseek-v3 的专属参数。

## 2026-12-26 批次 152 深入核查

对比预置模型目录的发现机制与公开集成示例。GenStudio 按量服务与旧 Coding Plan 的路径不同，保留旧地址和原密钥边界。

### infini-id37-v152

[官方入口](https://docs.infini-ai.com/_copy/gen-studio/models/index.md) · `fetched`。可用 ID、上下文和生成长度由当前租户服务详情或认证后的 /maas/v1/models 提供。

### infini-oc-v152

[官方入口](https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-opencode.md) · `fetched`。OpenCode 指南明确 GenStudio 的普通模型地址和按账号读取模型列表的方式。

### infini-cc-v152

[官方入口](https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-cc-switch.md) · `fetched`。CC Switch 用例区分 Chat Completions、Responses 和 Anthropic，并未给出旧套餐 deepseek-v3 约束。

### infini-public-models-v152

[官方入口](https://cloud.infini-ai.com/maas/coding/v1/models) · `unreadable`。原先登记的 Coding Plan 列表地址匿名请求返回 HTTP 401，未能确认该别名。

### infini-maas-v152

[官方入口](https://cloud.infini-ai.com/maas/v1/models) · `unreadable`。GenStudio 公布的模型列表地址也返回 HTTP 401，未跨合同外推限制。

## 2026-12-26 批次 154 核查

### infini-cc-guide-v154

[官方来源](https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-claude-code.md)（`fetched`）。GenStudio 的 Claude Code 配置指南要求从通用模型目录获取 ID，不保证旧套餐基址和型号继续可用。

### infini-thinking-v154

[官方来源](https://docs.infini-ai.com/_copy/gen-studio/api/text-generation/tutorial-reasoning/deepseek.md)（`fetched`）。无问芯穹的 DeepSeek 推理参数示例使用通用接入与指定的 V4 系列 ID，不能作为旧 Coding 接入 deepseek-v3 的能力证据。

## 2026-12-26 批次 155 复核

本次重读官方文档，并沿模型广场公开页面的脚本引用核实个人用户服务调整公告。收到的均为 HTTP 200，下面的摘要按解压后响应原始字节计算。个人套餐目录匿名请求仍返回 401，此鉴权结果没有用作判断停服的依据。

### infini-portal-v155

[官方来源](https://cloud.infini-ai.com/genstudio/model) · `shell`。GenStudio 模型广场入口返回应用壳。其页面引用下列无问芯穹官方静态资源，入口本身未提供套餐清单。

### infini-sunset-v155

[官方来源](https://content.cloud.infini-ai.com/platform-web-prod/assets/js/main.ebcab7ee.js) · `fetched`。《关于无问芯穹平台个人用户服务调整的公告》列明个人 Infini 编码套餐服务于 2026-06-26 23:59:59 终止，次日零时开始统一退订。仅核实个人套餐的服务范围和时间，不能证明企业版已停服。

### infini-general-v155

[官方来源](https://docs.infini-ai.com/_copy/gen-studio/api/get-started/overview.md) · `fetched`。GenStudio API 概览指示以具体租户服务列表、模型 ID 和兼容端点为准。不能将普通模型服务等同于个人编程套餐。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "infini",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "infini",
      "url": "https://docs.infini-ai.com/",
      "kind": "official-doc",
      "scope": "infini 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "unreadable",
      "checkedAt": "2026-10-03",
      "contentSha256": null,
      "resolvedUrl": null
    },
    {
      "id": "infini-mod-v151",
      "url": "https://docs.infini-ai.com/gen-studio/models/",
      "resolvedUrl": "https://docs.infini-ai.com/gen-studio/models/",
      "kind": "official-doc",
      "scope": "GenStudio 公开预置模型列表及查询入口。未提供本仓旧 Coding 包的精确模型合同。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "64ffb5dec95f61e544b1d3af6651b20ac57d442ece51a2d7fa80a806bb7917c0"
    },
    {
      "id": "infini-code-v151",
      "url": "https://docs.infini-ai.com/shared/gen-studio/coding-tools/gs-use-zcode.html",
      "resolvedUrl": "https://docs.infini-ai.com/shared/gen-studio/coding-tools/gs-use-zcode.html",
      "kind": "official-doc",
      "scope": "ZCode 的 GenStudio 接入示例使用普通 /maas/v1，不能据此确认 /maas/coding/v1。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "382e27d06fe41ff49bc967b854222a984122a04dc71e71cde9a633603f3b6ecd"
    },
    {
      "id": "infini-deepseek-v151",
      "url": "https://docs.infini-ai.com/gen-studio/api/text-generation/tutorial-reasoning/deepseek.html",
      "resolvedUrl": "https://docs.infini-ai.com/gen-studio/api/text-generation/tutorial-reasoning/deepseek.html",
      "kind": "official-doc",
      "scope": "GenStudio 的 DeepSeek 推理文档。未找到旧套餐 deepseek-v3 的专属参数。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ac99a5cd3d5dcbc78b85edca98217b742d7cc88e504e73b20faadb8821550845"
    },
    {
      "id": "infini-id37-v152",
      "url": "https://docs.infini-ai.com/_copy/gen-studio/models/index.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "可用 ID、上下文和生成长度由当前租户服务详情或认证后的 /maas/v1/models 提供。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/gen-studio/models/index.md",
      "contentSha256": "fd36412d5d9c472c16f1d0381b481e811d7e133a22f4643802dd4444b9163a05"
    },
    {
      "id": "infini-oc-v152",
      "url": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-opencode.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "OpenCode 指南明确 GenStudio 的普通模型地址和按账号读取模型列表的方式。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-opencode.md",
      "contentSha256": "fc2d1d126122a80def6935fc53f56c75f4b8e11e614a20d79f8a4880a2d9b6c8"
    },
    {
      "id": "infini-cc-v152",
      "url": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-cc-switch.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "CC Switch 用例区分 Chat Completions、Responses 和 Anthropic，并未给出旧套餐 deepseek-v3 约束。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-cc-switch.md",
      "contentSha256": "0c961b2f64c0cfc8bde9dd0afd2db4392e46903be37cfc095c0ff3151a08651d"
    },
    {
      "id": "infini-public-models-v152",
      "url": "https://cloud.infini-ai.com/maas/coding/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "原先登记的 Coding Plan 列表地址匿名请求返回 HTTP 401，未能确认该别名。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.infini-ai.com/maas/coding/v1/models"
    },
    {
      "id": "infini-maas-v152",
      "url": "https://cloud.infini-ai.com/maas/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "GenStudio 公布的模型列表地址也返回 HTTP 401，未跨合同外推限制。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://cloud.infini-ai.com/maas/v1/models"
    },
    {
      "id": "infini-cc-guide-v154",
      "url": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-claude-code.md",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/shared/gen-studio/coding-tools/gs-use-claude-code.md",
      "kind": "official-doc",
      "scope": "GenStudio 的 Claude Code 配置指南要求从通用模型目录获取 ID，不保证旧套餐基址和型号继续可用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "402320e1aba395ceb746a4563b429787335571a71fef2997fbce1798c6272b66"
    },
    {
      "id": "infini-thinking-v154",
      "url": "https://docs.infini-ai.com/_copy/gen-studio/api/text-generation/tutorial-reasoning/deepseek.md",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/gen-studio/api/text-generation/tutorial-reasoning/deepseek.md",
      "kind": "official-doc",
      "scope": "无问芯穹的 DeepSeek 推理参数示例使用通用接入与指定的 V4 系列 ID，不能作为旧 Coding 接入 deepseek-v3 的能力证据。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "ce1f6bce22ad5dc426940df3be8d1d97f05136cb3bcf3ca47edf9b606e6fdf9a"
    },
    {
      "id": "infini-portal-v155",
      "url": "https://cloud.infini-ai.com/genstudio/model",
      "resolvedUrl": "https://cloud.infini-ai.com/genstudio/model",
      "kind": "official-doc",
      "scope": "GenStudio 模型广场入口返回应用壳。其页面引用下列无问芯穹官方静态资源，入口本身未提供套餐清单。",
      "retrieval": "shell",
      "checkedAt": "2026-12-26",
      "contentSha256": "03a6de0c33364964841ee40e0a25ca79635aac224dc61b2df804d6b8392ecd3d"
    },
    {
      "id": "infini-sunset-v155",
      "url": "https://content.cloud.infini-ai.com/platform-web-prod/assets/js/main.ebcab7ee.js",
      "resolvedUrl": "https://content.cloud.infini-ai.com/platform-web-prod/assets/js/main.ebcab7ee.js",
      "kind": "official-announcement",
      "scope": "《关于无问芯穹平台个人用户服务调整的公告》列明个人 Infini 编码套餐服务于 2026-06-26 23:59:59 终止，次日零时开始统一退订。仅核实个人套餐的服务范围和时间，不能证明企业版已停服。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4d668df8eb23f7f0676d457aafc2a04498bf95f6dc02b83f9cdfd26621c5457b"
    },
    {
      "id": "infini-general-v155",
      "url": "https://docs.infini-ai.com/_copy/gen-studio/api/get-started/overview.md",
      "resolvedUrl": "https://docs.infini-ai.com/_copy/gen-studio/api/get-started/overview.md",
      "kind": "official-doc",
      "scope": "GenStudio API 概览指示以具体租户服务列表、模型 ID 和兼容端点为准。不能将普通模型服务等同于个人编程套餐。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "cb2dd59aacbb88dae7e06d644c8e269012a2d48f6f50020c470367c2089f66f9"
    }
  ]
}
```
<!-- source-metadata:end -->
