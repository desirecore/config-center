# Stability AI：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### stability

- 入口：[stability](https://stability.ai/news-updates)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`stability 官方入口；具体地域与接入面待该页面逐字段确认`。

### sd35-release

- 入口：[sd35-release](https://stability.ai/news-updates/introducing-stable-diffusion-3-5)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Stability原厂SD3.5发布公告；本地权重与PlatformAPI端点可用性分开核。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### s-model-v151

[官方入口](https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md) · `fetched`。Stable Audio 3 的实际模型 ID、文本转音频端点及轮询方式。

### s-retire-v151

[官方入口](https://docs.stability.ai/release-notes.md) · `fetched`。官方发布时间表确认 Stable Audio 3.0 的能力与日期，以及 2026-12-10 23:59 EST 图像接口停止服务。

### s-image-v151

[官方入口](https://stability.ai/news-updates/introducing-stable-diffusion-3-5) · `fetched`。Stable Diffusion 3.5 Large 的权重和图像能力，不涉及云端当前可用性。

## 批次 157 官方参数复核

### s-release-v157

[官方来源](https://docs.stability.ai/release-notes.md)。Stability 官方已停止的图像 API 及继续维护的音频产品。

### s-audio-v157

[官方来源](https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md)。Stable Audio 原厂文本生成服务 ID、参数与轮询。

### s-weights-v157

[官方来源](https://stability.ai/news-updates/introducing-stable-diffusion-3-5)。Stable Diffusion 3.5 Large 的公开权重身份与历史模型能力。

## 2026-12-26 批次 158

### s-sd35-card-v158

[官方原文](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) · `fetched`。Stability AI 发布的精确 SD 3.5 Large 权重仓库。

### s-image-end-v158

[官方原文](https://docs.stability.ai/release-notes.md) · `fetched`。原厂 API 历史请求名 sd3.5-large，图像接口已终止。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "stability",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "stability",
      "url": "https://stability.ai/news-updates",
      "kind": "official-doc",
      "scope": "本轮读取 stability 官方 stability 页面；按单模型记录限定字段与接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "89d63195c184b398f48647563610a8918eefff9b65b999ace04d543f152d2cfa",
      "resolvedUrl": "https://stability.ai/news-updates"
    },
    {
      "id": "sd35-release",
      "url": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
      "kind": "official-doc",
      "scope": "Stability原厂SD3.5发布公告；本地权重与PlatformAPI端点可用性分开核",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "87614737504ac9cf47baf41287092121031b02c759e12c4d5a824bd4b86a07c6",
      "resolvedUrl": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5"
    },
    {
      "id": "s-model-v151",
      "url": "https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md",
      "kind": "official-doc",
      "scope": "Stable Audio 3 的实际模型 ID、文本转音频端点及轮询方式。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md",
      "contentSha256": "d1c89cc63758f9209a177dd474f841ae4609fed600b8966b91b3fb4061bbdcf3"
    },
    {
      "id": "s-retire-v151",
      "url": "https://docs.stability.ai/release-notes.md",
      "kind": "official-doc",
      "scope": "官方发布时间表确认 Stable Audio 3.0 的能力与日期，以及 2026-12-10 23:59 EST 图像接口停止服务。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.stability.ai/release-notes.md",
      "contentSha256": "6b7e7675e3d5c861cd0da947a2f4a783590529618022d1de2345dd69ef55777d"
    },
    {
      "id": "s-image-v151",
      "url": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
      "kind": "official-doc",
      "scope": "Stable Diffusion 3.5 Large 的权重和图像能力，不涉及云端当前可用性。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
      "contentSha256": "0b659763a23fb52d8ff5dc7024a8c4ef34d6643d649d8f89130bb4257b000f09"
    },
    {
      "id": "s-release-v157",
      "url": "https://docs.stability.ai/release-notes.md",
      "kind": "official-announcement",
      "scope": "Stability 官方已停止的图像 API 及继续维护的音频产品。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.stability.ai/release-notes.md",
      "contentSha256": "6b7e7675e3d5c861cd0da947a2f4a783590529618022d1de2345dd69ef55777d"
    },
    {
      "id": "s-audio-v157",
      "url": "https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md",
      "kind": "official-doc",
      "scope": "Stable Audio 原厂文本生成服务 ID、参数与轮询。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.stability.ai/api-reference/stable-audio/text-to-audio.md",
      "contentSha256": "d1c89cc63758f9209a177dd474f841ae4609fed600b8966b91b3fb4061bbdcf3"
    },
    {
      "id": "s-weights-v157",
      "url": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
      "kind": "official-announcement",
      "scope": "Stable Diffusion 3.5 Large 的公开权重身份与历史模型能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://stability.ai/news-updates/introducing-stable-diffusion-3-5",
      "contentSha256": "0b659763a23fb52d8ff5dc7024a8c4ef34d6643d649d8f89130bb4257b000f09"
    },
    {
      "id": "s-sd35-card-v158",
      "url": "https://huggingface.co/stabilityai/stable-diffusion-3.5-large",
      "resolvedUrl": "https://huggingface.co/stabilityai/stable-diffusion-3.5-large",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "Stability AI 发布的精确 SD 3.5 Large 权重仓库。",
      "checkedAt": "2026-12-26",
      "contentSha256": "909f5494b3cdfffd30e9aadeb3e327f2a0d39e42d19f700cab47acd0688381c0"
    },
    {
      "id": "s-image-end-v158",
      "url": "https://docs.stability.ai/release-notes.md",
      "resolvedUrl": "https://docs.stability.ai/release-notes.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "原厂 API 历史请求名 sd3.5-large，图像接口已终止。",
      "checkedAt": "2026-12-26",
      "contentSha256": "6b7e7675e3d5c861cd0da947a2f4a783590529618022d1de2345dd69ef55777d"
    }
  ]
}
```
<!-- source-metadata:end -->
