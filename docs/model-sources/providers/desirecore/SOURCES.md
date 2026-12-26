# DesireCore 官网证据

### desirecore-compute

[算力服务配置](https://docs.desirecore.com/user-guide/settings/compute-service) 说明官方云端算力会在登录后同步账号可用模型。本页未公布 `desirecore-flash` 的参数。该型号的配置值来自 [GPT-6.2 Sol 共享规格](../openai/models/gpt-6.2-sol.md#computemodel-specsopenaijson)。

## 2026-12-26 批次 151 逐项复核

官方资料说明登录后同步账号目录。没有找到 desirecore-flash 的独立模型卡，继续沿用原有产品规划值，不提高证明等级。

### dc-compute-v151

[官方入口](https://docs.desirecore.com/user-guide/settings/compute-service) · `fetched`。公开算力服务指南，没有该型号的硬上限。

### dc-setup-v151

[官方入口](https://docs.desirecore.com/getting-started/configure-api-key) · `fetched`。账号与 API 接入说明，不证明云端模型身份或上下文参数。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "desirecore",
  "checkedAt": "2026-11-30",
  "sources": [
    {
      "id": "desirecore-compute",
      "url": "https://docs.desirecore.com/user-guide/settings/compute-service",
      "kind": "official-doc",
      "scope": "DesireCore 官方云端算力与账号可用模型同步",
      "retrieval": "fetched",
      "checkedAt": "2026-11-30",
      "contentSha256": "e3e558f3b898f42c570df3f5fd106b8582de1429d3db36a0ed48e3a6e01cbb2c",
      "resolvedUrl": "https://docs.desirecore.com/user-guide/settings/compute-service"
    },
    {
      "id": "dc-compute-v151",
      "url": "https://docs.desirecore.com/user-guide/settings/compute-service",
      "resolvedUrl": "https://docs.desirecore.com/user-guide/settings/compute-service",
      "kind": "official-doc",
      "scope": "公开算力服务指南，没有该型号的硬上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "7d2158addf2b988168a90febe19a3c256213e9db65b204d10022abe4603569d8"
    },
    {
      "id": "dc-setup-v151",
      "url": "https://docs.desirecore.com/getting-started/configure-api-key",
      "resolvedUrl": "https://docs.desirecore.com/getting-started/configure-api-key",
      "kind": "official-doc",
      "scope": "账号与 API 接入说明，不证明云端模型身份或上下文参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2faa28774f24d08c2b070b9d90db40881c3dfc06a18b8ddd19fb37efe4522fd7"
    }
  ]
}
```
<!-- source-metadata:end -->
