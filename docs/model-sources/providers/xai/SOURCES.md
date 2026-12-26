# xAI：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### xai

- 入口：[xai](https://docs.x.ai/developers/release-notes)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`xai 官方入口；具体地域与接入面待该页面逐字段确认`。

### grok43-model

- 入口：[grok43-model](https://docs.x.ai/developers/models/grok-4.3)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：xAI Grok4.3 直连 API；USD 标准价格。

## 已知边界与核验说明

已登记官方入口并尝试读取。表中仅标为已核字段的部分有此次核对记录；其余存量参数待逐字段复核。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 增量核查

2026-12-26 访问 docs.x.ai 后跳转到 docs.grok.com，以下链接均读取到正文。三款现有文本模型的提示词达到 200000 token 时整次请求按长上下文价计费。未做收费调用。

### xai-release-20261226

[官方文档](https://docs.x.ai/developers/release-notes.md) → [最终地址](https://docs.grok.com/developers/release-notes.md)。xAI 公告确认 grok-build-0.1 于 2026-11-19 停止 API 服务。

### xai-grok420-20261226

[官方文档](https://docs.x.ai/developers/models/grok-4.20-0309-reasoning.md) → [最终地址](https://docs.grok.com/developers/models/grok-4.20-0309-reasoning.md)。Grok 4.20 0309 Reasoning 精确 ID、1000000 token 上下文、模态、计价和别名。

### xai-grok43-20261226

[官方文档](https://docs.x.ai/developers/models/grok-4.3.md) → [最终地址](https://docs.grok.com/developers/models/grok-4.3.md)。Grok 4.3 原厂型号页的 Markdown 版本，含上下文、阶梯价及推理档位。

### xai-grok43-html-20261226

[官方文档](https://docs.x.ai/developers/models/grok-4.3) → [最终地址](https://docs.grok.com/developers/models/grok-4.3)。同一型号的网页版本，Capabilities 仍只列 none、low、medium 和 high。与 Markdown 档位表的差异仍待确认。

### xai-grok47-20261226

[官方文档](https://docs.x.ai/developers/models/grok-4.7.md) → [最终地址](https://docs.grok.com/developers/models/grok-4.7.md)。Grok 4.7 原厂模型 ID、窗口、推理档位及标准和长上下文费率。

## 批次 151 字段核查

2026-12-26 读取下列官方资料。记录各模型的独立上限、计费单位和接入范围。只有单模型记录中列出的字段获得对应证明，本次未做账号调用。

### x-old-v151

[官方入口](https://docs.grok.com/developers/migration/may-15-retirement.md) · `fetched`。Grok 4.1 Fast 于 2026-05-15 停服并转向 Grok 4.3。

### x-grok-4-1-fast-reasoning-v151

[官方入口](https://docs.grok.com/developers/models/grok-4-1-fast-reasoning.md) · `unreadable`。候选型号地址 HTTP 404，未取得 grok-4-1-fast-reasoning 的独立参数，不能作为字段级证明。

### x-grok-4-3-v151

[官方入口](https://docs.grok.com/developers/models/grok-4.3.md) · `fetched`。grok-4-3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### x-change-v151

[官方入口](https://docs.grok.com/developers/release-notes.md) · `fetched`。xAI 型号发布与区域适用性，窗口和输出参数另查精确型号页。

### x-grok-4-5-v151

[官方入口](https://docs.grok.com/developers/models/grok-4.5.md) · `fetched`。grok-4.5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

### x-grok-4-7-v151

[官方入口](https://docs.grok.com/developers/models/grok-4.7.md) · `fetched`。grok-4.7 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。

## 2026-12-26 批次 157 来源复核

### x-43-v157

Grok 4.3 型号页的 five reasoning efforts（含 xhigh）、默认 low 和 200K 阶梯价格。 [官方资料](https://docs.grok.com/developers/models/grok-4.3.md)

## 2026-12-26 批次 158 复核

### xai-x-reason-v158

Grok API 推理机制及档位处理。 [官方资料](https://docs.x.ai/developers/model-capabilities/text/reasoning)

### xai-x-grok420-v158

Grok 4.20 0309 Reasoning 精确 ID、窗口与阶梯价。 [官方资料](https://docs.x.ai/developers/models/grok-4.20-0309-reasoning)

### xai-x-grok43-v158

Grok 4.3 原厂详情档位与标准和阶梯价。 [官方资料](https://docs.x.ai/developers/models/grok-4.3)

### xai-x45-md-v158

Grok 4.5 型号卡列出四档，无关闭档。 [官方资料](https://docs.grok.com/developers/models/grok-4.5.md)

## 2026-12-26 批次 159 复核

### x43-v159

Grok 4.3 官方卡的原厂请求名使用点号。 [官方资料](https://docs.grok.com/developers/models/grok-4.3.md)

### x420-v159

精确 Grok 4.20 0309 Reasoning 正式型号、上下文与 200k 阶梯计价。 [官方资料](https://docs.grok.com/developers/models/grok-4.20-0309-reasoning.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "xai",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "xai",
      "url": "https://docs.x.ai/developers/release-notes",
      "kind": "official-doc",
      "scope": "xai 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "15620ca6445ab3d08a0bfb7e42ea5ade12bac808ef11df763a99cd865ae6c7ae",
      "resolvedUrl": "https://docs.x.ai/developers/release-notes"
    },
    {
      "id": "grok43-model",
      "url": "https://docs.x.ai/developers/models/grok-4.3",
      "kind": "official-doc",
      "scope": "xAI Grok4.3 直连 API；USD 标准价格",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "bd44aac101032c9eb9cc2896d86c19f2f3233301ac86a32c2efa0249239bbf32",
      "resolvedUrl": "https://docs.x.ai/developers/models/grok-4.3"
    },
    {
      "id": "xai-release-20261226",
      "url": "https://docs.x.ai/developers/release-notes.md",
      "kind": "official-doc",
      "scope": "xAI 公告确认 grok-build-0.1 于 2026-11-19 停止 API 服务。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3e1730795ae8258dc44cfc6d189abd0456e980e37d64db9ada79ff9674d1a221",
      "resolvedUrl": "https://docs.grok.com/developers/release-notes.md"
    },
    {
      "id": "xai-grok420-20261226",
      "url": "https://docs.x.ai/developers/models/grok-4.20-0309-reasoning.md",
      "kind": "official-doc",
      "scope": "Grok 4.20 0309 Reasoning 精确 ID、1000000 token 上下文、模态、计价和别名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "99057608aeb1a4e6ace5d87bf6c4b27b3bff4af5248babad475500da31fdc2e3",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.20-0309-reasoning.md"
    },
    {
      "id": "xai-grok43-20261226",
      "url": "https://docs.x.ai/developers/models/grok-4.3.md",
      "kind": "official-doc",
      "scope": "Grok 4.3 原厂型号页的 Markdown 版本，含上下文、阶梯价及推理档位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9bcd456b37a6fa5bb1b1fed6acd53a2d8128e8f1b60d3eea76f44e3badc4ebc2",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3.md"
    },
    {
      "id": "xai-grok43-html-20261226",
      "url": "https://docs.x.ai/developers/models/grok-4.3",
      "kind": "official-doc",
      "scope": "同一型号的网页版本，Capabilities 仍只列 none、low、medium 和 high。与 Markdown 档位表的差异仍待确认。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b7c5f7fb784c7fe5a2373ec8c0c5b411ac22ae063521f624ec591fa3ad172e48",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3"
    },
    {
      "id": "xai-grok47-20261226",
      "url": "https://docs.x.ai/developers/models/grok-4.7.md",
      "kind": "official-doc",
      "scope": "Grok 4.7 原厂模型 ID、窗口、推理档位及标准和长上下文费率。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "d2da2a7c85d8f163c0276d3e1f0939347a2f59e12c93f16b921e3d9ac682978c",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.7.md"
    },
    {
      "id": "x-old-v151",
      "url": "https://docs.grok.com/developers/migration/may-15-retirement.md",
      "kind": "official-doc",
      "scope": "Grok 4.1 Fast 于 2026-05-15 停服并转向 Grok 4.3。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/migration/may-15-retirement.md",
      "contentSha256": "16a3eebaacf357c83989af707f6596722666dc5b35d8777846def10588dcd00f"
    },
    {
      "id": "x-grok-4-1-fast-reasoning-v151",
      "url": "https://docs.grok.com/developers/models/grok-4-1-fast-reasoning.md",
      "kind": "official-doc",
      "scope": "候选型号地址 HTTP 404，未取得 grok-4-1-fast-reasoning 的独立参数，不能作为字段级证明。",
      "retrieval": "unreadable",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4-1-fast-reasoning.md"
    },
    {
      "id": "x-grok-4-3-v151",
      "url": "https://docs.grok.com/developers/models/grok-4.3.md",
      "kind": "official-doc",
      "scope": "grok-4-3 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3.md",
      "contentSha256": "9bcd456b37a6fa5bb1b1fed6acd53a2d8128e8f1b60d3eea76f44e3badc4ebc2"
    },
    {
      "id": "x-change-v151",
      "url": "https://docs.grok.com/developers/release-notes.md",
      "kind": "official-doc",
      "scope": "xAI 型号发布与区域适用性，窗口和输出参数另查精确型号页。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/release-notes.md",
      "contentSha256": "3e1730795ae8258dc44cfc6d189abd0456e980e37d64db9ada79ff9674d1a221"
    },
    {
      "id": "x-grok-4-5-v151",
      "url": "https://docs.grok.com/developers/models/grok-4.5.md",
      "kind": "official-doc",
      "scope": "grok-4.5 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.5.md",
      "contentSha256": "e42169ea8e7393e69666b59a2a3f7fd7b83d218362f72bbe161f26b4c5362a1d"
    },
    {
      "id": "x-grok-4-7-v151",
      "url": "https://docs.grok.com/developers/models/grok-4.7.md",
      "kind": "official-doc",
      "scope": "grok-4.7 单型号官方正文，核对身份、服务能力和已列明的上限。实际账号权限另验。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.7.md",
      "contentSha256": "d2da2a7c85d8f163c0276d3e1f0939347a2f59e12c93f16b921e3d9ac682978c"
    },
    {
      "id": "x-43-v157",
      "url": "https://docs.grok.com/developers/models/grok-4.3.md",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3.md",
      "kind": "official-doc",
      "scope": "Grok 4.3 型号页的 five reasoning efforts（含 xhigh）、默认 low 和 200K 阶梯价格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9bcd456b37a6fa5bb1b1fed6acd53a2d8128e8f1b60d3eea76f44e3badc4ebc2"
    },
    {
      "id": "xai-x-reason-v158",
      "url": "https://docs.x.ai/developers/model-capabilities/text/reasoning",
      "resolvedUrl": "https://docs.grok.com/developers/model-capabilities/text/reasoning",
      "kind": "official-doc",
      "scope": "Grok API 推理机制及档位处理。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2a0b8fe8b2a79b150c5c2b2033622aef1847813b06590fbce9838857d5bf7077"
    },
    {
      "id": "xai-x-grok420-v158",
      "url": "https://docs.x.ai/developers/models/grok-4.20-0309-reasoning",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.20-0309-reasoning",
      "kind": "official-doc",
      "scope": "Grok 4.20 0309 Reasoning 精确 ID、窗口与阶梯价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "faec593952d3246a25b8b5218caff8fc244d861dfb6161f14180735efe1aebf0"
    },
    {
      "id": "xai-x-grok43-v158",
      "url": "https://docs.x.ai/developers/models/grok-4.3",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3",
      "kind": "official-doc",
      "scope": "Grok 4.3 原厂详情档位与标准和阶梯价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "45409552628a07f5b8d57d5af3cf80ec322cc3d1554f6a88fd4ea6920ab55499"
    },
    {
      "id": "xai-x45-md-v158",
      "url": "https://docs.grok.com/developers/models/grok-4.5.md",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.5.md",
      "kind": "official-doc",
      "scope": "Grok 4.5 型号卡列出四档，无关闭档。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e42169ea8e7393e69666b59a2a3f7fd7b83d218362f72bbe161f26b4c5362a1d"
    },
    {
      "id": "x43-v159",
      "url": "https://docs.grok.com/developers/models/grok-4.3.md",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.3.md",
      "kind": "official-doc",
      "scope": "Grok 4.3 官方卡的原厂请求名使用点号。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9bcd456b37a6fa5bb1b1fed6acd53a2d8128e8f1b60d3eea76f44e3badc4ebc2"
    },
    {
      "id": "x420-v159",
      "url": "https://docs.grok.com/developers/models/grok-4.20-0309-reasoning.md",
      "resolvedUrl": "https://docs.grok.com/developers/models/grok-4.20-0309-reasoning.md",
      "kind": "official-doc",
      "scope": "精确 Grok 4.20 0309 Reasoning 正式型号、上下文与 200k 阶梯计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "99057608aeb1a4e6ace5d87bf6c4b27b3bff4af5248babad475500da31fdc2e3"
    }
  ]
}
```
<!-- source-metadata:end -->

## Grok 4.3 档位差异

本轮模型页 Capabilities 明确 none/low/medium/high；Details 表另列 xhigh，存在同页差异。仅采用四个一致档位，默认 low 有明确记录。xhigh 需取得稳定 API 规格或授权请求证据后再开放；未做账号调用验收。
