# TypeSafe Jev：官网证据目录

[供应商索引](README.md)

核验日期：2026-12-18。本次读取原厂文档正文，未使用真实账户或 API Key。

## 官网证据

### typesafe-models

- 入口：[typesafe-models](https://docs.typesafe.ai/models)
- 类型：`official-doc`；读取状态：`fetched`；范围：原厂固定模型 ID、标准 token 费用、上下文双重限制及可用别名。

### typesafe-system-one

- 入口：[typesafe-system-one](https://docs.typesafe.ai/api/system-one)
- 类型：`official-doc`；读取状态：`fetched`；范围：全球原厂 API：System One 评估路径、Bearer 凭据、请求/响应数据约定。

原厂型号页面列出三个固定版本及移动别名。每请求与每问题分别存在 64k / 32k 的默认预算，当前目录保留双重限制的文字证据，单一 contextWindow 和 maxOutputTokens 均不赋猜测值。三个型号的标准输入价格一致，输出免费。1.16 首发优惠截止 2026-12-31 UTC，按标准价存储并备注临时优惠。System One 文本结构化决策为当前客户端的实际接入范围，图片资产和 Box 不作为这里的客户端能力声明。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "typesafe",
  "checkedAt": "2026-12-18",
  "sources": [
    {
      "id": "typesafe-models",
      "url": "https://docs.typesafe.ai/models",
      "kind": "official-doc",
      "scope": "原厂固定模型 ID、标准 token 费用、上下文双重限制及可用别名",
      "retrieval": "fetched",
      "checkedAt": "2026-12-18",
      "resolvedUrl": "https://docs.typesafe.ai/models"
    },
    {
      "id": "typesafe-system-one",
      "url": "https://docs.typesafe.ai/api/system-one",
      "kind": "official-doc",
      "scope": "全球原厂 API：System One 评估路径、Bearer 凭据、请求/响应数据约定",
      "retrieval": "fetched",
      "checkedAt": "2026-12-18",
      "resolvedUrl": "https://docs.typesafe.ai/api/system-one"
    }
  ]
}
```
<!-- source-metadata:end -->
