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

## 2026-12-26 批次 152 深入核查

结合新接口的创建请求、旧版模型表和更新记录核对。保留视频 2.0 Master 的旧 ID 和最高分辨率。视频模式名不再作为独立 ID 发送，历史图像短名也不再参与视频选型。保留的任务入口继续等待客户端实现适配。

### kling3-v152

[官方入口](https://kling.ai/llms.txt) · `fetched`。官方索引列出视频 2.0 的精确标识 kling-v2-master、最长 10 秒和最高 1080p，并在图像价格部分列出 kling-v2。

### kl-models-v152

[官方入口](https://kling.ai/document-api/guides/capability-map/image.md) · `fetched`。图像能力表区分当前图像版本和旧版图像标识。

### kling-map-v152

[官方入口](https://kling.ai/document-api/guides/capability-map/video.md) · `fetched`。视频能力表列出 3.0 Turbo、3.0 以及 2.5 Turbo 的精确 ID、时长和分辨率。

### kling-history-v152

[官方入口](https://kling.ai/document-api/updates/api.md) · `fetched`。发布记录区分图像 V2 与视频 V2 Master。2.5 Turbo 的 PRO、STD 是生成模式。

### kl-api-76-v152

[官方入口](https://kling.ai/document-api/api/video/3-0-turbo/text-to-video/create-text-to-video.md) · `fetched`。3.0 Turbo 文生视频的独立路径及设置。

### kl-api-80-v152

[官方入口](https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md) · `fetched`。3.0 Turbo 图生视频支持 3 至 15 秒、720p 或 1080p。

### kl-api-84-v152

[官方入口](https://kling.ai/document-api/api/video/3-0-omni/text-to-video/create-text-to-video.md) · `fetched`。3.0 文生视频支持 3 至 15 秒、720p、1080p 或 4K。

### kl-api-88-v152

[官方入口](https://kling.ai/document-api/api/video/3-0-omni/image-to-video/create-image-to-video.md) · `fetched`。3.0 图生视频接口的参数和素材限制。

### kl-api-140-v152

[官方入口](https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md) · `fetched`。2.5 Turbo 文生视频的独立路径、分辨率和秒数。

### kl-api-144-v152

[官方入口](https://kling.ai/document-api/api/video/2-5-turbo/image-to-video/create-image-to-video.md) · `fetched`。2.5 Turbo 图生视频按设置选择 5 或 10 秒，未给出独立的 turbo-pro 视频 ID。

## 批次 157 官方参数复核

### kl-video-v157

[官方来源](https://kling.ai/document-api/guides/capability-map/video.md)。精确视频 ID 的输入、生成时长和分辨率组合。

### kl-index-v157

[官方来源](https://kling.ai/llms.txt)。官方模型索引，包括旧视频 Master 与图像 V2。

### kl-price-v157

[官方来源](https://kling.ai/document-api/pricing/base/video.md)。国际站视频按输出秒计费，区分生成模式。

### kl-updates-v157

[官方来源](https://kling.ai/document-api/updates/api.md)。可灵国际 API 更新日志，说明新端点与旧端点的兼容策略。

### kl-image-v157

[官方来源](https://kling.ai/document-api/guides/capability-map/image.md)。图像 ID 及模式，独立于视频模型。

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
    },
    {
      "id": "kling3-v152",
      "url": "https://kling.ai/llms.txt",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "官方索引列出视频 2.0 的精确标识 kling-v2-master、最长 10 秒和最高 1080p，并在图像价格部分列出 kling-v2。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/llms.txt",
      "contentSha256": "aac9ad5ccbdc221748caff66cac8ee7c7fbbfd176d0564f5d25839b36cc2abde"
    },
    {
      "id": "kl-models-v152",
      "url": "https://kling.ai/document-api/guides/capability-map/image.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "图像能力表区分当前图像版本和旧版图像标识。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/guides/capability-map/image.md",
      "contentSha256": "f6edc802458275ecced75f2bb007c4521e58090b6fa340feb2149383cbff2cd4"
    },
    {
      "id": "kling-map-v152",
      "url": "https://kling.ai/document-api/guides/capability-map/video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "视频能力表列出 3.0 Turbo、3.0 以及 2.5 Turbo 的精确 ID、时长和分辨率。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/guides/capability-map/video.md",
      "contentSha256": "69191134266508ed7656eb1fb15a2264fc63c5d092dd8faed44d97d2e58423dd"
    },
    {
      "id": "kling-history-v152",
      "url": "https://kling.ai/document-api/updates/api.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "发布记录区分图像 V2 与视频 V2 Master。2.5 Turbo 的 PRO、STD 是生成模式。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/updates/api.md",
      "contentSha256": "46551eaf9521588f310fb8535eb6d7bf3b67f62416d11aad159c3dd816dfc13c"
    },
    {
      "id": "kl-api-76-v152",
      "url": "https://kling.ai/document-api/api/video/3-0-turbo/text-to-video/create-text-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "3.0 Turbo 文生视频的独立路径及设置。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-turbo/text-to-video/create-text-to-video.md",
      "contentSha256": "5336d7c688f6c362f2d908e231b45ea31b5d7b6bda62359d1933a4cda20e9cb1"
    },
    {
      "id": "kl-api-80-v152",
      "url": "https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "3.0 Turbo 图生视频支持 3 至 15 秒、720p 或 1080p。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-turbo/image-to-video/create-image-to-video.md",
      "contentSha256": "6dbe006382c36cd43a5b0b73eec2bb544e1f65b0fe13e1fe47ae8b32b0f57ae6"
    },
    {
      "id": "kl-api-84-v152",
      "url": "https://kling.ai/document-api/api/video/3-0-omni/text-to-video/create-text-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "3.0 文生视频支持 3 至 15 秒、720p、1080p 或 4K。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-omni/text-to-video/create-text-to-video.md",
      "contentSha256": "034109a5f3b28af5877cfc4b1a1344d4b1bf19336aeaa5a9e521ac470719cdd9"
    },
    {
      "id": "kl-api-88-v152",
      "url": "https://kling.ai/document-api/api/video/3-0-omni/image-to-video/create-image-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "3.0 图生视频接口的参数和素材限制。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/3-0-omni/image-to-video/create-image-to-video.md",
      "contentSha256": "805430c9bd87d489092ceff14df62d7fa9e1b18491126bf7d4266d738958945a"
    },
    {
      "id": "kl-api-140-v152",
      "url": "https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "2.5 Turbo 文生视频的独立路径、分辨率和秒数。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/2-5-turbo/text-to-video/create-text-to-video.md",
      "contentSha256": "5b180b74f8572b2b801a7f322534fefa2385911f558c1124f28bbea530b24a18"
    },
    {
      "id": "kl-api-144-v152",
      "url": "https://kling.ai/document-api/api/video/2-5-turbo/image-to-video/create-image-to-video.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "2.5 Turbo 图生视频按设置选择 5 或 10 秒，未给出独立的 turbo-pro 视频 ID。",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/api/video/2-5-turbo/image-to-video/create-image-to-video.md",
      "contentSha256": "f5ae3b5a69091db9b47f8b92e9884c1ed2514869e409ac0d049bcdde34064a1d"
    },
    {
      "id": "kl-video-v157",
      "url": "https://kling.ai/document-api/guides/capability-map/video.md",
      "kind": "official-doc",
      "scope": "精确视频 ID 的输入、生成时长和分辨率组合。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/guides/capability-map/video.md",
      "contentSha256": "69191134266508ed7656eb1fb15a2264fc63c5d092dd8faed44d97d2e58423dd"
    },
    {
      "id": "kl-index-v157",
      "url": "https://kling.ai/llms.txt",
      "kind": "official-doc",
      "scope": "官方模型索引，包括旧视频 Master 与图像 V2。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/llms.txt",
      "contentSha256": "aac9ad5ccbdc221748caff66cac8ee7c7fbbfd176d0564f5d25839b36cc2abde"
    },
    {
      "id": "kl-price-v157",
      "url": "https://kling.ai/document-api/pricing/base/video.md",
      "kind": "official-doc",
      "scope": "国际站视频按输出秒计费，区分生成模式。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/pricing/base/video.md",
      "contentSha256": "2ae6297c2cfa3f4c3ce832a497eb2b505c68abf759aa66ffeb5ce7329efae93f"
    },
    {
      "id": "kl-updates-v157",
      "url": "https://kling.ai/document-api/updates/api.md",
      "kind": "official-doc",
      "scope": "可灵国际 API 更新日志，说明新端点与旧端点的兼容策略。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/updates/api.md",
      "contentSha256": "46551eaf9521588f310fb8535eb6d7bf3b67f62416d11aad159c3dd816dfc13c"
    },
    {
      "id": "kl-image-v157",
      "url": "https://kling.ai/document-api/guides/capability-map/image.md",
      "kind": "official-doc",
      "scope": "图像 ID 及模式，独立于视频模型。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://kling.ai/document-api/guides/capability-map/image.md",
      "contentSha256": "f6edc802458275ecced75f2bb007c4521e58090b6fa340feb2149383cbff2cd4"
    }
  ]
}
```
<!-- source-metadata:end -->
