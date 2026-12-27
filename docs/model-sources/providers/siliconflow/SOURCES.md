# 硅基流动：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### siliconflow

- 入口：[siliconflow](https://www.siliconflow.cn/models)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`硅基流动国内目录；国际站价格不覆盖该接入面`。

## 已知边界与核验说明

本次读取国内官网入口，价格和 ID 按该接入面核实。国际博客的美元价格不能覆盖国内 CNY 配置；未核字段保持 pending。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 逐项复核

仅按硅基流动国内托管入口判断可用性，不由此推断 Qwen 原厂的生命周期。撤下两条已停服记录后，保留向量入口并提供当前在售的 Qwen 聊天选项。

### sf-end-v151

[官方入口](https://docs.siliconflow.cn/docs/release-notes/overview) · `fetched`。2026-04-22 和 2026-05-15 两批模型停服清单，核对精确托管 ID。

### sf-price-v151

[官方入口](https://www.siliconflow.cn/pricing) · `fetched`。国内可用模型价格表，BAAI/bge-m3 免费，Pro 独立标价。Qwen3.8-27B 输入与输出按每百万 token 计价。

### sf-live-v151

[官方入口](https://www.siliconflow.cn/models) · `fetched`。硅基流动模型中心公布的 Qwen3.8-27B 精确标识、256K 上下文、图片、视频、工具和思考能力。

## 批次 158 证据缺口复核

### sf-m3-catalog-v158

[官方来源](https://www.siliconflow.cn/models/BAAI%2Fbge-m3)。北京非 Pro BAAI/bge-m3 的目录标识、8192 token 及免费输入计费项。输出是向量，没有文本输出计费项。

## 2026-12-28 批次 167 文本决策

沿用国内站连接和凭据。仅下列型号覆盖协议为 system-one，使用 POST /v1/systemone，现有对话和向量协议不变。国内 ID 的大小写以国内文档为准。2026-12-09 20:00 前创建的旧密钥应在 2027-01-01 失效前由用户在账号内轮换，预设不分发或修改个人密钥。 仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

### siliconflow-decision-cn

[官方入口](https://docs.siliconflow.cn/docs/api/systemone-post) · `fetched`。国内 Alpha 接口、大小写敏感的托管标识、三种题型和当前免费状态。

### siliconflow-key-upgrade

[官方入口](https://docs.siliconflow.cn/docs/release-notes/overview) · `fetched`。2026-12-10 旧密钥轮换公告和 10 月停用 diffusiongemma 的说明。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "siliconflow",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "siliconflow",
      "url": "https://www.siliconflow.cn/models",
      "kind": "official-doc",
      "scope": "硅基流动国内目录；国际站价格不覆盖该接入面",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "aaad9fc65c3be42daaca8f935a4c969478c58f7043ef4bf0644d5c18a447e918",
      "resolvedUrl": "https://www.siliconflow.cn/models"
    },
    {
      "id": "sf-end-v151",
      "url": "https://docs.siliconflow.cn/docs/release-notes/overview",
      "resolvedUrl": "https://docs.siliconflow.cn/docs/release-notes/overview",
      "kind": "official-doc",
      "scope": "2026-04-22 和 2026-05-15 两批模型停服清单，核对精确托管 ID。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "b23933efb82e0f0b967d58933f4b3ffb89fadb94b3276e27dc47f1cdbbb7a357"
    },
    {
      "id": "sf-price-v151",
      "url": "https://www.siliconflow.cn/pricing",
      "resolvedUrl": "https://www.siliconflow.cn/pricing",
      "kind": "official-doc",
      "scope": "国内可用模型价格表，BAAI/bge-m3 免费，Pro 独立标价。Qwen3.8-27B 输入与输出按每百万 token 计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "040c4913e84467e159f372f34baf2d5b7d10cf34f2cb56b7f9d0bd77d9e4d63a"
    },
    {
      "id": "sf-live-v151",
      "url": "https://www.siliconflow.cn/models",
      "resolvedUrl": "https://www.siliconflow.cn/models",
      "kind": "official-doc",
      "scope": "硅基流动模型中心公布的 Qwen3.8-27B 精确标识、256K 上下文、图片、视频、工具和思考能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "93399f1e70655e51eacd69802e9dd6fa78429f822a567a5400552fa0eee5a459"
    },
    {
      "id": "sf-m3-catalog-v158",
      "url": "https://www.siliconflow.cn/models/BAAI%2Fbge-m3",
      "resolvedUrl": "https://www.siliconflow.cn/models/BAAI%2Fbge-m3",
      "kind": "official-doc",
      "scope": "北京非 Pro BAAI/bge-m3 的目录标识、8192 token 及免费输入计费项。输出是向量，没有文本输出计费项。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9b4337e2c4e791c64bcc3a3f2b8997d6a3e6084072ea85ff81db5232f0f5195c"
    },
    {
      "id": "siliconflow-decision-cn",
      "url": "https://docs.siliconflow.cn/docs/api/systemone-post",
      "resolvedUrl": "https://docs.siliconflow.cn/docs/api/systemone-post",
      "kind": "official-doc",
      "scope": "国内 Alpha 接口、大小写敏感的托管标识、三种题型和当前免费状态。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "5bb1fbeb611d8852985fff9006c10f6abb346a4ffa56da3510ec5cba694175b9"
    },
    {
      "id": "siliconflow-key-upgrade",
      "url": "https://docs.siliconflow.cn/docs/release-notes/overview",
      "resolvedUrl": "https://docs.siliconflow.cn/docs/release-notes/overview",
      "kind": "official-announcement",
      "scope": "2026-12-10 旧密钥轮换公告和 10 月停用 diffusiongemma 的说明。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "b23933efb82e0f0b967d58933f4b3ffb89fadb94b3276e27dc47f1cdbbb7a357"
    }
  ]
}
```
<!-- source-metadata:end -->
