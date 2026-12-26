# Ollama：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### ollama

- 入口：[ollama](https://ollama.com/blog)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`ollama 官方入口；具体地域与接入面待该页面逐字段确认`。

### ollama-llama31-70b

- 入口：[ollama-llama31-70b](https://ollama.com/library/llama3.1:70b)
- 类型：`official-doc`；读取状态：`fetched`；适用范围：Ollama 官方模型库 llama3.1:70b 页；2026-10-05 只核对 tools 能力标记。

## 已知边界与核验说明

本地模型是否安装由本机发现接口决定。官网产品动态只证明运行器更新，不能证明用户已安装新模型。

2026-10-05 工具调用核对：以上 `ollama-llama31-70b` 只用于核对函数 / 工具调用是否受支持，读取日期 2026-10-05；没有借此复核窗口、价格等其他字段，也没有做账号调用验收。能力标签里只有 `tool_use` 一项以这些来源为依据。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-12-26 批次 151 逐项复核

模型权重窗口与实际本地服务器分配的窗口分开，未读取用户部署。

### ollama-70b-v151

[官方入口](https://ollama.com/library/llama3.1:70b) · `fetched`。精确 70B 标签、模型大小、工具能力。

### ollama-weight-v151

[官方入口](https://ollama.com/library/llama3.1:70b/blobs/de20d2cf2dc4) · `fetched`。70B 模型页链接的具体权重信息，llama.context_length 为 131072。

### ollama-runtime-v151

[官方入口](https://docs.ollama.com/context-length) · `fetched`。默认运行窗口取决于硬件和配置，不能直接由模型权重推断。

## 2026-12-26 批次 158 复核

### ollama-oll-model-v158

Llama 3.1 70B 标签、窗口与接口。 [官方资料](https://ollama.com/library/llama3.1:70b)

### ollama-oll-params-v158

Ollama 本地引擎的通用采样及 num_predict 参数。 [官方资料](https://docs.ollama.com/modelfile.md)

## 2026-12-26 批次 159 复核

### oll-params-v159

Ollama Modelfile num_predict 为可配置推理参数，默认 -1。 [官方资料](https://docs.ollama.com/modelfile)

### oll-oai-v159

本地 OpenAI 兼容端点支持 max_tokens 和 max_completion_tokens 作为请求级设置。 [官方资料](https://docs.ollama.com/api/openai-compatibility)

### oll70b-v159

llama3.1:70b 官方标签与模型上下文；部署参数由 Ollama 实例设置。 [官方资料](https://ollama.com/library/llama3.1:70b)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "ollama",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "ollama",
      "url": "https://ollama.com/blog",
      "kind": "official-doc",
      "scope": "ollama 官方入口；具体地域与接入面待该页面逐字段确认",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "13d9d182a6ebedb79ceb57181c1471ee809cfd38b43cdc3accc783df9e70023e",
      "resolvedUrl": "https://ollama.com/blog"
    },
    {
      "id": "ollama-llama31-70b",
      "url": "https://ollama.com/library/llama3.1:70b",
      "kind": "official-doc",
      "scope": "Ollama 官方模型库 llama3.1:70b 页；2026-10-05 只核对 tools 能力标记",
      "retrieval": "fetched",
      "checkedAt": "2026-10-05",
      "contentSha256": "1621196d2098f28ef6e16f9320276e30b3c5363b237796cc1dbd76168094a259",
      "resolvedUrl": "https://ollama.com/library/llama3.1:70b"
    },
    {
      "id": "ollama-70b-v151",
      "url": "https://ollama.com/library/llama3.1:70b",
      "resolvedUrl": "https://ollama.com/library/llama3.1:70b",
      "kind": "official-doc",
      "scope": "精确 70B 标签、模型大小、工具能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4f2f6171f4bb0ba464ea6332ae8df9d42643e7f16dbf31487883344251eb0ca6"
    },
    {
      "id": "ollama-weight-v151",
      "url": "https://ollama.com/library/llama3.1:70b/blobs/de20d2cf2dc4",
      "resolvedUrl": "https://ollama.com/library/llama3.1:70b/blobs/de20d2cf2dc4",
      "kind": "official-doc",
      "scope": "70B 模型页链接的具体权重信息，llama.context_length 为 131072。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "59dc7b39789e5bc60e25411fe1a021c3e8ecf333dc65f908b35970d5bee5c7dc"
    },
    {
      "id": "ollama-runtime-v151",
      "url": "https://docs.ollama.com/context-length",
      "resolvedUrl": "https://docs.ollama.com/context-length",
      "kind": "official-doc",
      "scope": "默认运行窗口取决于硬件和配置，不能直接由模型权重推断。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "ef42639a3ebe7b00bec37caf13b20c60e4ddc3ce57a2d37fb8f6cef7e40d1ff1"
    },
    {
      "id": "ollama-oll-model-v158",
      "url": "https://ollama.com/library/llama3.1:70b",
      "resolvedUrl": "https://ollama.com/library/llama3.1:70b",
      "kind": "official-doc",
      "scope": "Llama 3.1 70B 标签、窗口与接口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4f2f6171f4bb0ba464ea6332ae8df9d42643e7f16dbf31487883344251eb0ca6"
    },
    {
      "id": "ollama-oll-params-v158",
      "url": "https://docs.ollama.com/modelfile.md",
      "resolvedUrl": "https://docs.ollama.com/modelfile.md",
      "kind": "official-doc",
      "scope": "Ollama 本地引擎的通用采样及 num_predict 参数。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "36faa790b0b0ba5114a38805a80927c43beee720fcf5328d202f45d1a5ef5e36"
    },
    {
      "id": "oll-params-v159",
      "url": "https://docs.ollama.com/modelfile",
      "resolvedUrl": "https://docs.ollama.com/modelfile",
      "kind": "official-doc",
      "scope": "Ollama Modelfile num_predict 为可配置推理参数，默认 -1。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f8acadb9bed8041d1f65e21e88c41a77d8c9dcb49690cc3370d7341794a2f6a2"
    },
    {
      "id": "oll-oai-v159",
      "url": "https://docs.ollama.com/api/openai-compatibility",
      "resolvedUrl": "https://docs.ollama.com/api/openai-compatibility",
      "kind": "official-doc",
      "scope": "本地 OpenAI 兼容端点支持 max_tokens 和 max_completion_tokens 作为请求级设置。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f654c3cf7d38ee3c5fc19c579793c05eb52007ef82d725520020324c53702fd4"
    },
    {
      "id": "oll70b-v159",
      "url": "https://ollama.com/library/llama3.1:70b",
      "resolvedUrl": "https://ollama.com/library/llama3.1:70b",
      "kind": "official-doc",
      "scope": "llama3.1:70b 官方标签与模型上下文；部署参数由 Ollama 实例设置。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4f2f6171f4bb0ba464ea6332ae8df9d42643e7f16dbf31487883344251eb0ca6"
    }
  ]
}
```
<!-- source-metadata:end -->
