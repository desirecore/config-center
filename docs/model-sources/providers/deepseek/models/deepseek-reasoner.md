# deepseek-reasoner：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-reasoner`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/model-specs/deepseek.json](../access/model-specs--deepseek.md)

## 2026-12-26 批次 151 复核

**共享规格**　官方公告将此兼容名映射至 V4 Flash 的思考模式，明确原定 2026-07-24 停用。只保留精确历史匹配，旧额度不代表现行 API。 [ds-events-v151](../SOURCES.md#ds-events-v151) [ds-apr-v151](../SOURCES.md#ds-apr-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/deepseek.json

[查看配置](../../../../../compute/model-specs/deepseek.json) · [接入面说明](../access/model-specs--deepseek.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/deepseek.json","id":"deepseek-reasoner"} -->
```json
{
  "spec": {
    "contextWindow": 1000000,
    "maxOutputTokens": 384000,
    "capabilities": [
      "chat",
      "reasoning",
      "deep_thinking",
      "code",
      "math",
      "tool_use"
    ],
    "serviceType": [
      "reasoning"
    ],
    "defaultTemperature": null,
    "supportsReasoning": true
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/deepseek.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-reasoner` | 1000000 / 384000 | 非计价主数据 | `id`→[ds-events-v151](../SOURCES.md#ds-events-v151)、`spec.supportsReasoning`→[ds-events-v151](../SOURCES.md#ds-events-v151) | [deepseek-pricing](../SOURCES.md#deepseek-pricing)、[ds-events-v151](../SOURCES.md#ds-events-v151)、[ds-apr-v151](../SOURCES.md#ds-apr-v151) | historical | `3454782f4c7250f25f43e61699d643c4d46ccea4fad506659f15c2ed1be05f92` |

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
  "supplier": "deepseek",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
