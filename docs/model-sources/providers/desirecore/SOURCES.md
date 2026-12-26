# DesireCore 官网证据

本仓已在[批次 156](../../../source-rechecks/2026-12-26/v156.md)移除这条共享规格。下列记录只说明原始参数的来历与证据范围。

### desirecore-compute

[算力服务配置](https://docs.desirecore.com/user-guide/settings/compute-service) 说明官方云端算力会在登录后同步账号可用模型。本页未公布 `desirecore-flash` 的参数。该型号的配置值来自 [GPT-6.2 Sol 共享规格](../openai/models/gpt-6.2-sol.md#computemodel-specsopenaijson)。

## 2026-12-26 批次 151 逐项复核

官方资料说明登录后同步账号目录。没有找到 desirecore-flash 的独立模型卡，继续沿用原有产品规划值，不提高证明等级。

### dc-compute-v151

[官方入口](https://docs.desirecore.com/user-guide/settings/compute-service) · `fetched`。公开算力服务指南，没有该型号的硬上限。

### dc-setup-v151

[官方入口](https://docs.desirecore.com/getting-started/configure-api-key) · `fetched`。账号与 API 接入说明，不证明云端模型身份或上下文参数。

## 批次 152 复核

2026-12-26 逐条复核。公开文档和网关源码只说明账号模型如何列出，不能证明线上部署的具体合同。 GitHub 链接固定到本次读取的提交，摘要对文件原文计算。未进行付费调用。

### dc-selection-v152

[官方源码](https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/02-user-guide/02-conversations/04-model-selection.md) · `fetched`。官方模型选择说明。云端模型由账号登录后绑定，实际使用取决于可用额度。

### dc-proxy-v152

[官方源码](https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/07-api/05-model-proxy.md) · `fetched`。公开 API 文档区分可见模型列表、Provider 绑定和实际请求权限。

### dc-router-v152

[官方源码](https://github.com/desirecore/new-api/blob/69bb1655aed5be9735e6050801a9e2146e202c01/controller/model.go) · `fetched`。公开网关代码中的 ListModels 按用户组和令牌限制选择模型，未给出具体云端型号的服务配置。

## 2026-12-26 批次 154 复核

再次核对公开文档，没有获得该云端标识的窗口、推理或采样证明。保留产品规划边界，不记录账号配置。

### dc-proxy-list-v154

[官方入口](https://docs.desirecore.com/api/model-proxy) · `fetched`。模型代理指南说明启用的供应商和令牌绑定存在区别。列出名称不能证明真实权限或该型号的具体能力。

### dc-scopes-v154

[官方入口](https://docs.desirecore.com/user-guide/settings/compute-service) · `fetched`。算力配置文档区分供应商、订阅和云端额度，未提供 desirecore-flash 适用的独立模型规格。

## 2026-12-26 批次 155 云端规格复核

复核公开算力与模型选择指南、供应商清单和模型代理接口，仍未获得 desirecore-flash 的独立公开型号合同。保留本仓规划值及既有门控。

### dc-concept-v155

[官方文档](https://docs.desirecore.com/concepts/compute-model) · `fetched`。官方算力概念文档区分云端与自有供应商。未声明 desirecore-flash 的独立模型限额或路由合同。

### dc-model-selection-v155

[官方文档](https://docs.desirecore.com/user-guide/conversations/model-selection) · `fetched`。云端模型随账号同步，聊天、推理等使用场景按具体模型能力选取。未给出 desirecore-flash 的统一能力表。

### dc-supported-v155

[官方文档](https://docs.desirecore.com/more/supported-providers) · `fetched`。支持的供应商和接入方式不能证明单个云端型号的上下文、输出或思考能力。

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
    },
    {
      "id": "dc-selection-v152",
      "url": "https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/02-user-guide/02-conversations/04-model-selection.md",
      "kind": "official-repository",
      "scope": "官方模型选择说明。云端模型由账号登录后绑定，实际使用取决于可用额度。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "df9341d4d99e506ff1a8b2d7d18dbea64cda69b411e4adfe868a8fd26204cb53",
      "resolvedUrl": "https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/02-user-guide/02-conversations/04-model-selection.md"
    },
    {
      "id": "dc-proxy-v152",
      "url": "https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/07-api/05-model-proxy.md",
      "kind": "official-repository",
      "scope": "公开 API 文档区分可见模型列表、Provider 绑定和实际请求权限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3c56abeb9b085b1d6e37caf5d494935c59378359687f77a2ea7d4fe44ec2e709",
      "resolvedUrl": "https://github.com/desirecore/docs/blob/e2acdab908678b1df8f5d435bbd1c7657b485cfa/docs/07-api/05-model-proxy.md"
    },
    {
      "id": "dc-router-v152",
      "url": "https://github.com/desirecore/new-api/blob/69bb1655aed5be9735e6050801a9e2146e202c01/controller/model.go",
      "kind": "official-repository",
      "scope": "公开网关代码中的 ListModels 按用户组和令牌限制选择模型，未给出具体云端型号的服务配置。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "877310a5ff8730f1b5ec915173721dee308ce663bada3eeab509864a8a042c33",
      "resolvedUrl": "https://github.com/desirecore/new-api/blob/69bb1655aed5be9735e6050801a9e2146e202c01/controller/model.go"
    },
    {
      "id": "dc-proxy-list-v154",
      "url": "https://docs.desirecore.com/api/model-proxy",
      "resolvedUrl": "https://docs.desirecore.com/api/model-proxy",
      "kind": "official-doc",
      "scope": "模型代理指南说明启用的供应商和令牌绑定存在区别。列出名称不能证明真实权限或该型号的具体能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "2552a1beae6028624aa354530136cf7dbb90b4a8369283810baca396ce533990"
    },
    {
      "id": "dc-scopes-v154",
      "url": "https://docs.desirecore.com/user-guide/settings/compute-service",
      "resolvedUrl": "https://docs.desirecore.com/user-guide/settings/compute-service",
      "kind": "official-doc",
      "scope": "算力配置文档区分供应商、订阅和云端额度，未提供 desirecore-flash 适用的独立模型规格。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "c863c561f133bb1c79de67de0580399b88af62da75d3425770c3cd7450190a01"
    },
    {
      "id": "dc-concept-v155",
      "url": "https://docs.desirecore.com/concepts/compute-model",
      "resolvedUrl": "https://docs.desirecore.com/concepts/compute-model",
      "kind": "official-doc",
      "scope": "官方算力概念文档区分云端与自有供应商。未声明 desirecore-flash 的独立模型限额或路由合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "6ef922ae9b558e2b94d3f9d8f42801e590f7c51910a268390b02db18aaa52c44"
    },
    {
      "id": "dc-model-selection-v155",
      "url": "https://docs.desirecore.com/user-guide/conversations/model-selection",
      "resolvedUrl": "https://docs.desirecore.com/user-guide/conversations/model-selection",
      "kind": "official-doc",
      "scope": "云端模型随账号同步，聊天、推理等使用场景按具体模型能力选取。未给出 desirecore-flash 的统一能力表。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a9910452cc97b496483c4008a361b253968630a70e1b3996850771d655bf94a0"
    },
    {
      "id": "dc-supported-v155",
      "url": "https://docs.desirecore.com/more/supported-providers",
      "resolvedUrl": "https://docs.desirecore.com/more/supported-providers",
      "kind": "official-doc",
      "scope": "支持的供应商和接入方式不能证明单个云端型号的上下文、输出或思考能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5047cd53b803a4f337fe76e340d74909294bc8da4d7cfb705b10e7062db58f5c"
    }
  ]
}
```
<!-- source-metadata:end -->
