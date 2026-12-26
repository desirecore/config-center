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

## 2026-12-26 批次 152 深入核查

官方夸娥云 OpenCode 说明列出独立网关、专属密钥和 GLM-4.7。老地址读取失败本身不能证明已停服，不迁移用户密钥。

### mt-plan-v152

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/) · `fetched`。官方套餐页列出 GLM-4.7 的代码编写和工具调用支持，按提示词的次数为估算。

### mt-svc-v152

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/) · `fetched`。OpenCode 的 OpenAI 兼容地址和 GLM-4.7 大小写，Claude Code 使用其他接入路径。

### mt-guide-v152

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/user_guide/) · `fetched`。新套餐在夸娥云控制台申请独立 API Key。

### mt-faq-v152

[官方入口](https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/faq/) · `fetched`。五小时动态用量窗口及一次 prompt 可能触发多次底层调用，不能折算为模型上下文。

### mt-public-models-v152

[官方入口](https://api.mthreads.com/v1/models) · `unreadable`。旧地址的匿名 GET /models 在 TLS 握手阶段失败。未断定旧服务已停用。

### mt-new-public-models-v152

[官方入口](https://coding-plan-endpoint.kuaecloud.net/v1/models) · `unreadable`。夸娥云公开指南采用配置指定的模型 ID，GET /v1/models 返回 HTTP 404，不能以此否认聊天接口。

## 2026-12-26 批次 155 复核

重读 code.mthreads.com 官网首页、其直接引用的前端资源及 docs.mthreads.com 的配置指南。首页与静态资源均返回 HTTP 200。旧 API 的匿名目录查询在收到 HTTP 响应前超时。没有用新套餐的权益、用量周期或其他同名模型补充旧入口参数。

### mt-portal-v155

[官方来源](https://code.mthreads.com/) · `shell`。摩尔线程原编程套餐入口为应用壳，正文由下列官方页面资源加载。

### mt-offers-v155

[官方来源](https://code.mthreads.com/assets/index-CppsjlAh.js) · `fetched`。套餐展示页的官方静态资源将各档权益关联至 GLM-4.7，控制台指向 coding-plan.kuaecloud.net。未找到旧 mt-coder 请求名与新模型的映射。

### mt-legacy-console-v155

[官方来源](https://www.mthreads.com/console) · `unreadable`。原预设附带的控制台链接返回 HTTP 404。无法据此断定旧 API 网关已停服。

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
    },
    {
      "id": "mt-plan-v152",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "官方套餐页列出 GLM-4.7 的代码编写和工具调用支持，按提示词的次数为估算。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/plan_overview/",
      "contentSha256": "1d5fe457621330c3cce7910b0577987ce78b32d685f0de37d68999364d29263e"
    },
    {
      "id": "mt-svc-v152",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "OpenCode 的 OpenAI 兼容地址和 GLM-4.7 大小写，Claude Code 使用其他接入路径。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/tools_config/",
      "contentSha256": "d12401c39f08fd7bfb5d5c791b53efed92b0023564cbaa437a8c6e908ba73a30"
    },
    {
      "id": "mt-guide-v152",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/user_guide/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "新套餐在夸娥云控制台申请独立 API Key。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/user_guide/",
      "contentSha256": "8723da695753bf6164457993c493c1d1dfb25d7c3fc75831f637369e4248b7ce"
    },
    {
      "id": "mt-faq-v152",
      "url": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/faq/",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "五小时动态用量窗口及一次 prompt 可能触发多次底层调用，不能折算为模型上下文。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.mthreads.com/kuaecloud/kuaecloud-doc-online/coding_plan/faq/",
      "contentSha256": "a446b8aae89d1487cbf8f51f9ae165168696686f2ea25f40572432cbddd6bf27"
    },
    {
      "id": "mt-public-models-v152",
      "url": "https://api.mthreads.com/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "旧地址的匿名 GET /models 在 TLS 握手阶段失败。未断定旧服务已停用。",
      "checkedAt": "2026-12-26"
    },
    {
      "id": "mt-new-public-models-v152",
      "url": "https://coding-plan-endpoint.kuaecloud.net/v1/models",
      "kind": "official-api",
      "retrieval": "unreadable",
      "scope": "夸娥云公开指南采用配置指定的模型 ID，GET /v1/models 返回 HTTP 404，不能以此否认聊天接口。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://coding-plan-endpoint.kuaecloud.net/v1/models"
    },
    {
      "id": "mt-portal-v155",
      "url": "https://code.mthreads.com/",
      "resolvedUrl": "https://code.mthreads.com/",
      "kind": "official-doc",
      "scope": "摩尔线程原编程套餐入口为应用壳，正文由下列官方页面资源加载。",
      "retrieval": "shell",
      "checkedAt": "2026-12-26",
      "contentSha256": "9e00ed825718527aa14241054147d5ee0db12e59cd630b0ae559df4678262a52"
    },
    {
      "id": "mt-offers-v155",
      "url": "https://code.mthreads.com/assets/index-CppsjlAh.js",
      "resolvedUrl": "https://code.mthreads.com/assets/index-CppsjlAh.js",
      "kind": "official-doc",
      "scope": "套餐展示页的官方静态资源将各档权益关联至 GLM-4.7，控制台指向 coding-plan.kuaecloud.net。未找到旧 mt-coder 请求名与新模型的映射。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c04ecb912d48567174e6ae9721123a226f04e8bb781524698018e4a361d48cbd"
    },
    {
      "id": "mt-legacy-console-v155",
      "url": "https://www.mthreads.com/console",
      "resolvedUrl": "https://www.mthreads.com/console",
      "kind": "official-doc",
      "scope": "原预设附带的控制台链接返回 HTTP 404。无法据此断定旧 API 网关已停服。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "contentSha256": "fea6e3ed44fae59f5681d55c2d9cb04ade7e6edc0a836d6415358532637c7925"
    }
  ]
}
```
<!-- source-metadata:end -->
