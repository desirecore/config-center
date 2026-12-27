# 蚂蚁数科 DTMaaS · 官网证据目录

[供应商索引](README.md)

## 2026-12-28 批次 167 文本决策

使用蚂蚁数科国内 DTMaaS API Key 和模型卡的 System One 示例地址。VL 仅核实文本单选，其他型号接入是非、单选和评分，未开放问题依赖编排、多选、抽取或视觉输入。标准价与阶段性优惠分开记录。 仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。公开模型卡核对 priceInfo 和 extInfo 中的 SystemOne 示例。调用指南与恢复原价公告为动态网页，摘要取自浏览器渲染的正文。模型卡使用 HTTP 响应正文摘要。

### lingdt-api-4b

[官方入口](https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793604168840001989) · `fetched`。国内 1.1 4B 模型卡的上游标识、能力、预算、标准价及 extInfo 示例地址。

### lingdt-api-27b

[官方入口](https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793603857831001589) · `fetched`。国内 1.1 27B 模型卡的上游标识、能力、预算、标准价与优惠价。

### lingdt-api-vl

[官方入口](https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795486701620001497) · `fetched`。国内 VL 1.0 4B 的上游标识、文本和图文输入、单选示例及计价。

### lingdt-api-fast

[官方入口](https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795057387430001240) · `fetched`。国内 Fast 1.0 的上游标识、题型、标准价和当前折扣，示例中包含三种文本题型。

### lingdt-price

[官方入口](https://maas.antdigital.com/dt-maas-docs/updates/ling-ming-list-price-restoration) · `fetched`。北京时间 2027 年 1 月 1 日 10:00 恢复原价的型号、日期及标准价。

### lingdt-api-guide

[官方入口](https://maas.antdigital.com/dt-maas-docs/lingdt-decision-api-guide) · `fetched`。蚂蚁数科国内 System One 接口说明，包括权限、请求及业务错误的处理。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "antdigital",
  "checkedAt": "2026-12-28",
  "sources": [
    {
      "id": "lingdt-api-4b",
      "url": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793604168840001989",
      "resolvedUrl": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793604168840001989",
      "kind": "official-api",
      "scope": "国内 1.1 4B 模型卡的上游标识、能力、预算、标准价及 extInfo 示例地址。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "64d5374a1115ab417f29cd6da767ed8b8130e8c1a5a72494003d531ba63ef62c"
    },
    {
      "id": "lingdt-api-27b",
      "url": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793603857831001589",
      "resolvedUrl": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1793603857831001589",
      "kind": "official-api",
      "scope": "国内 1.1 27B 模型卡的上游标识、能力、预算、标准价与优惠价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "b7af2c5fc730695acc8a2fe8df39a2e7e5db24bb990e6c965546c10fe1a2daac"
    },
    {
      "id": "lingdt-api-vl",
      "url": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795486701620001497",
      "resolvedUrl": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795486701620001497",
      "kind": "official-api",
      "scope": "国内 VL 1.0 4B 的上游标识、文本和图文输入、单选示例及计价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "1be6a1d4963a1409a874a7a08ccea43f271401ec9fa3e4505b01a795f5b83337"
    },
    {
      "id": "lingdt-api-fast",
      "url": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795057387430001240",
      "resolvedUrl": "https://maas.antdigital.com/api/v1/model-service/public/get/modelservice-1795057387430001240",
      "kind": "official-api",
      "scope": "国内 Fast 1.0 的上游标识、题型、标准价和当前折扣，示例中包含三种文本题型。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "d00d2f725e1eb604f8fbc39cb7a1b2493007295e9ca105414b79e3405c69eb02"
    },
    {
      "id": "lingdt-price",
      "url": "https://maas.antdigital.com/dt-maas-docs/updates/ling-ming-list-price-restoration",
      "resolvedUrl": "https://maas.antdigital.com/dt-maas-docs/updates/ling-ming-list-price-restoration",
      "kind": "official-announcement",
      "scope": "北京时间 2027 年 1 月 1 日 10:00 恢复原价的型号、日期及标准价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "7a5f0e2735f8e0263aae11ae5cde9cb61569b7a0354206fba51ebe0ac8d04cdb"
    },
    {
      "id": "lingdt-api-guide",
      "url": "https://maas.antdigital.com/dt-maas-docs/lingdt-decision-api-guide",
      "resolvedUrl": "https://maas.antdigital.com/dt-maas-docs/lingdt-decision-api-guide",
      "kind": "official-doc",
      "scope": "蚂蚁数科国内 System One 接口说明，包括权限、请求及业务错误的处理。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-28",
      "contentSha256": "a61584b35f02d48f92c4e506f753a1ff36c2d5ab535358e89ee4c5b50b6d1c04"
    }
  ]
}
```
<!-- source-metadata:end -->
