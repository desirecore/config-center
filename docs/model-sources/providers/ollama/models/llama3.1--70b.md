# llama3.1:70b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`llama3.1:70b`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/ollama.json](../access/providers--ollama.md)

## 2026-12-26 批次 151 复核

**接入**　模型页所指权重 de20d2cf2dc4 的 llama.context_length 为 131072。部署可用窗口取决于实际显存和 num_ctx。8192 为旧预设输出预算，采样值为本地选择。 [ollama-70b-v151](../SOURCES.md#ollama-70b-v151) [ollama-weight-v151](../SOURCES.md#ollama-weight-v151) [ollama-runtime-v151](../SOURCES.md#ollama-runtime-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/ollama.json

[查看配置](../../../../../compute/providers/ollama.json) · [接入面说明](../access/providers--ollama.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/ollama.json","id":"llama3.1:70b"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "Llama 3.1 70B，本地部署窗口取决于服务器的 num_ctx 和可用显存。",
  "contextWindow": 131072,
  "capabilities": [
    "chat",
    "code",
    "reasoning",
    "tool_use"
  ],
  "defaultTemperature": 0.8,
  "defaultTopP": 0.9,
  "extra": {}
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/ollama.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `llama3.1:70b` | 131072 / 未声明 | USD：未声明 / 未声明 | `contextWindow`→[ollama-weight-v151](../SOURCES.md#ollama-weight-v151)、`modelName`→[ollama-70b-v151](../SOURCES.md#ollama-70b-v151)、`defaultTemperature`→[ollama-oll-params-v158](../SOURCES.md#ollama-oll-params-v158)、`defaultTopP`→[ollama-oll-params-v158](../SOURCES.md#ollama-oll-params-v158) | [ollama](../SOURCES.md#ollama)、[ollama-llama31-70b](../SOURCES.md#ollama-llama31-70b)、[ollama-70b-v151](../SOURCES.md#ollama-70b-v151)、[ollama-weight-v151](../SOURCES.md#ollama-weight-v151)、[ollama-runtime-v151](../SOURCES.md#ollama-runtime-v151)、[ollama-oll-params-v158](../SOURCES.md#ollama-oll-params-v158)、[ollama-oll-model-v158](../SOURCES.md#ollama-oll-model-v158)、[oll-params-v159](../SOURCES.md#oll-params-v159)、[oll-oai-v159](../SOURCES.md#oll-oai-v159)、[oll70b-v159](../SOURCES.md#oll70b-v159) | partial | `f89c42a87ad6a1cd3d26f32f0453889152bef1ddb990ba738f6e6e8dbe40bab4` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。Ollama 官方模型库 llama3.1:70b 页带 tools 能力标记。本地实际能力取决于用户拉取的权重与 Ollama 版本。依据：[ollama-llama31-70b](../SOURCES.md#ollama-llama31-70b)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 158 复核

- `compute/providers/ollama.json`。Ollama Modelfile 通用采样默认为 0.8/0.9，并允许部署覆盖。8192 是本仓输出规划值，num_predict 与窗口受本地部署控制。 [ollama-oll-params-v158](../SOURCES.md#ollama-oll-params-v158) · [ollama-oll-model-v158](../SOURCES.md#ollama-oll-model-v158)

## 2026-12-26 批次 159 复核

- `compute/providers/ollama.json`。标签页面公布模型上下文。实际生成可用 num_predict 或请求参数 max_tokens 控制。移除 8192 静态字段，由部署和请求决定输出。现有客户端的未知预算兜底属于客户端策略。 [oll-params-v159](../SOURCES.md#oll-params-v159) · [oll-oai-v159](../SOURCES.md#oll-oai-v159) · [oll70b-v159](../SOURCES.md#oll70b-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "ollama",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
