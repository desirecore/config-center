# gpt-oss-120b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-oss-120b`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂列出 131072 窗口和 131072 输出，修正原有 128000 和 16384。开放权重的实际部署限制另计，未恢复已下架的免费托管路由。 [o-gpt-oss-120b-v151](../SOURCES.md#o-gpt-oss-120b-v151)

## 适用接入面

- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-oss-120b"} -->
```json
{
  "spec.contextWindow": 131072,
  "spec.maxOutputTokens": 131072,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "reasoning",
    "tool_use"
  ],
  "spec.description": "OpenAI gpt-oss-120b 开放权重推理模型，部署端的可用窗口和输出上限需单独确认",
  "match": {
    "exact": [
      "gpt-oss-120b",
      "openai/gpt-oss-120b:free",
      "gpt-oss-120b:free"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-oss-120b` | 131072 / 131072 | 非计价主数据 | `id`→[o-gpt-oss-120b-v151](../SOURCES.md#o-gpt-oss-120b-v151)、`spec.contextWindow`→[o-gpt-oss-120b-v151](../SOURCES.md#o-gpt-oss-120b-v151)、`spec.maxOutputTokens`→[o-gpt-oss-120b-v151](../SOURCES.md#o-gpt-oss-120b-v151) | [openai-models](../SOURCES.md#openai-models)、[openai-gpt-oss-120b-tools](../SOURCES.md#openai-gpt-oss-120b-tools)、[o-gpt-oss-120b-v151](../SOURCES.md#o-gpt-oss-120b-v151) | partial | `0ac9dd2e7d46daaee432438c5d9d2199002d91690b97f2c507808d196b9f2557` |

- 2026-10-05 工具调用核对：`spec.capabilities` 增加 `tool_use`。官网型号页 Supported features 列有 function_calling；OpenAI 直连只有 Responses 端点为 Supported（Chat Completions 为 Not supported），其他托管平台另核。依据：[openai-gpt-oss-120b-tools](../SOURCES.md#openai-gpt-oss-120b-tools)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
