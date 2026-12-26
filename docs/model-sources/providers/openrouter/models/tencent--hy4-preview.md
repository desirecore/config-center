# tencent/hy4-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`tencent/hy4-preview`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/providers/openrouter.json](../access/providers--openrouter.md)

## 2026-12-26 移出预设

[平台目录](../SOURCES.md#or-models-20261226) 未列出该 ID，[端点查询](../SOURCES.md#or-tencent-hy4-preview-20261226) 返回 404。已写入 OpenRouter 的 tombstones。下表仅为历史记录，不能据此判断原厂可用性。

## 历史字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/openrouter.json

[查看配置](../../../../../compute/providers/openrouter.json) · [接入面说明](../access/providers--openrouter.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/openrouter.json","id":"tencent/hy4-preview"} -->
```json
{
  "contextWindow": 1048576,
  "maxOutputTokens": 64000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "tool_use",
    "reasoning"
  ],
  "inputPrice": 0.834,
  "outputPrice": 2.501,
  "extra.pricingNotes": "USD per 1M tokens; OpenRouter access-specific pricing."
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/openrouter.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `tencent/hy4-preview` | 1048576 / 64000 | USD：0.834 / 2.501 | `contextWindow`→[openrouter-api](../SOURCES.md#openrouter-api), `inputPrice`→[openrouter-api](../SOURCES.md#openrouter-api), `maxOutputTokens`→[openrouter-api](../SOURCES.md#openrouter-api), `modelName`→[openrouter-api](../SOURCES.md#openrouter-api), `outputPrice`→[openrouter-api](../SOURCES.md#openrouter-api) | [openrouter-api](../SOURCES.md#openrouter-api) | partial | `1b20ce395eb531733ebdec9e01ccd191e55fd0da0e5812ddf8e5a5117125a0e7` |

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
  "supplier": "openrouter",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
