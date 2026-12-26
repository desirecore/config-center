# 可灵：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### kling

- 入口：[kling](https://kling.ai/document-api/api/video/3-0-omni/text-to-video/legacy)
- 类型：`official-doc`；当前读取状态：`shell`；地域/接入面：`kling 官方入口；具体地域与接入面待该页面逐字段确认`。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 的逐项复核

本节链接在 2026-12-26 读取，成功项记录官方 HTML、Markdown 或文本的原始响应正文摘要。早期页面壳和失败记录保留。 未执行付费调用。

### kling-map-v151

[官方入口](https://kling.ai/document-api/guides/capability-map/video.md) · `fetched`。官网视频能力表的 API ID、输出时长与分辨率。

### kling3-v151

[官方入口](https://kling.ai/llms.txt) · `fetched`。官网模型索引的旧版视频 API ID、时长、最高分辨率。

### kling-history-v151

[官方入口](https://kling.ai/document-api/updates/api.md) · `fetched`。官网更新记录。区分视频 V2 Master 和图像 V2，2.5 Turbo 的 STD 与 PRO 模式，以及新旧 API 差异。

### kling-price-v151

[官方入口](https://kling.ai/document-api/pricing/base/video.md) · `fetched`。国际站视频按秒计价表。美元或资源单位不能换作中国区每次固定金额。

### kling-25-v151

[官方入口](https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md) · `fetched`。新版 2.5 Turbo 文生视频接口。独立路径与旧版 model_name 不混用。

### kling-30-v151

[官方入口](https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md) · `fetched`。新版 3.0 Turbo 图生视频接口，不能据此开放旧版接入。

### kling-auth-v151

[官方入口](https://kling.ai/document-api/guides/get-started/quick-start.md) · `fetched`。国际站快速开始列出新平台的区域入口。不证明本仓旧地址可直接调用。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "kling",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "kling",
      "url": "https://kling.ai/document-api/api/video/3-0-omni/text-to-video/legacy",
      "kind": "official-doc",
      "scope": "kling 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "shell",
      "checkedAt": "2026-10-03",
      "contentSha256": "bc7c2eb4a6a83460c944054c4b1610c799adab2c1902910b828eee891d48a2e5",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-omni/text-to-video/legacy"
    },
    {
      "id": "kling-map-v151",
      "url": "https://kling.ai/document-api/guides/capability-map/video.md",
      "resolvedUrl": "https://kling.ai/document-api/guides/capability-map/video.md",
      "kind": "official-doc",
      "scope": "官网视频能力表的 API ID、输出时长与分辨率。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "69191134266508ed7656eb1fb15a2264fc63c5d092dd8faed44d97d2e58423dd"
    },
    {
      "id": "kling3-v151",
      "url": "https://kling.ai/llms.txt",
      "resolvedUrl": "https://kling.ai/llms.txt",
      "kind": "official-doc",
      "scope": "官网模型索引的旧版视频 API ID、时长、最高分辨率。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "aac9ad5ccbdc221748caff66cac8ee7c7fbbfd176d0564f5d25839b36cc2abde"
    },
    {
      "id": "kling-history-v151",
      "url": "https://kling.ai/document-api/updates/api.md",
      "resolvedUrl": "https://kling.ai/document-api/updates/api.md",
      "kind": "official-doc",
      "scope": "官网更新记录。区分视频 V2 Master 和图像 V2，2.5 Turbo 的 STD 与 PRO 模式，以及新旧 API 差异。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "46551eaf9521588f310fb8535eb6d7bf3b67f62416d11aad159c3dd816dfc13c"
    },
    {
      "id": "kling-price-v151",
      "url": "https://kling.ai/document-api/pricing/base/video.md",
      "resolvedUrl": "https://kling.ai/document-api/pricing/base/video.md",
      "kind": "official-doc",
      "scope": "国际站视频按秒计价表。美元或资源单位不能换作中国区每次固定金额。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "2ae6297c2cfa3f4c3ce832a497eb2b505c68abf759aa66ffeb5ce7329efae93f"
    },
    {
      "id": "kling-25-v151",
      "url": "https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md",
      "resolvedUrl": "https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md",
      "kind": "official-doc",
      "scope": "新版 2.5 Turbo 文生视频接口。独立路径与旧版 model_name 不混用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "5b180b74f8572b2b801a7f322534fefa2385911f558c1124f28bbea530b24a18"
    },
    {
      "id": "kling-30-v151",
      "url": "https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md",
      "kind": "official-doc",
      "scope": "新版 3.0 Turbo 图生视频接口，不能据此开放旧版接入。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "6dbe006382c36cd43a5b0b73eec2bb544e1f65b0fe13e1fe47ae8b32b0f57ae6"
    },
    {
      "id": "kling-auth-v151",
      "url": "https://kling.ai/document-api/guides/get-started/quick-start.md",
      "resolvedUrl": "https://kling.ai/document-api/guides/get-started/quick-start.md",
      "kind": "official-doc",
      "scope": "国际站快速开始列出新平台的区域入口。不证明本仓旧地址可直接调用。",
      "checkedAt": "2026-12-26",
      "retrieval": "fetched",
      "contentSha256": "a36fa2b0fb88b359f9351fd3c3de819c1eec52c7c9bc45703e8fc1f5778e5581"
    }
  ]
}
```
<!-- source-metadata:end -->
