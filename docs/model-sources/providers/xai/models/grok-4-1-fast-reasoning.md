# grok-4-1-fast-reasoning：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`grok-4-1-fast-reasoning`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　2026-05-15 12:00 PT 起原厂旧 ID 转向 Grok 4.3。旧型号独立页面已不可读，原有数值仅保留为历史快照，不沿用原价或恢复直连。 [x-old-v151](../SOURCES.md#x-old-v151) [x-grok-4-1-fast-reasoning-v151](../SOURCES.md#x-grok-4-1-fast-reasoning-v151)

## 适用接入面

- [compute/model-specs/xai.json](../access/model-specs--xai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/xai.json

[查看配置](../../../../../compute/model-specs/xai.json) · [接入面说明](../access/model-specs--xai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xai.json","id":"grok-4-1-fast-reasoning"} -->
```json
{
  "spec.contextWindow": 2000000,
  "spec.maxOutputTokens": 16384,
  "spec.serviceType": [
    "chat",
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "fast",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": 1
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-4-1-fast-reasoning` | 2000000 / 16384 | 非计价主数据 | `id`→[x-old-v151](../SOURCES.md#x-old-v151) | [xai](../SOURCES.md#xai)、[x-old-v151](../SOURCES.md#x-old-v151)、[x-grok-4-1-fast-reasoning-v151](../SOURCES.md#x-grok-4-1-fast-reasoning-v151) | historical | `3f57f33f10d210e6c29e8ed64ef741e9ff5d7b4eb5793ed3636c7cf0dd9b64ef` |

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
  "supplier": "xai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
