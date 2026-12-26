# grok-4-3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`grok-4-3`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　原厂确认图文输入、推理、函数调用和 1000000 窗口。未将总窗口当作单次输出。目录使用 grok-4.3，旧连字符 ID 保留为本地规格键。 [x-grok-4-3-v151](../SOURCES.md#x-grok-4-3-v151) [x-change-v151](../SOURCES.md#x-change-v151)

## 适用接入面

- [compute/model-specs/xai.json](../access/model-specs--xai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/xai.json

[查看配置](../../../../../compute/model-specs/xai.json) · [接入面说明](../access/model-specs--xai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xai.json","id":"grok-4-3"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "long_context"
  ],
  "spec.supportsReasoning": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-4-3` | 1000000 / 未声明 | 非计价主数据 | `spec.contextWindow`→[x-grok-4-3-v151](../SOURCES.md#x-grok-4-3-v151)、`spec.supportsReasoning`→[x-grok-4-3-v151](../SOURCES.md#x-grok-4-3-v151)、`match.exact.0`→[x43-v159](../SOURCES.md#x43-v159) | [xai](../SOURCES.md#xai)、[x-grok-4-3-v151](../SOURCES.md#x-grok-4-3-v151)、[x-change-v151](../SOURCES.md#x-change-v151)、[x-43-v157](../SOURCES.md#x-43-v157)、[x43-v159](../SOURCES.md#x43-v159) | partial | `3a98611d4bdf605df812b42990f46e24f033ba5a671a0920011feb103954fffe` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/model-specs/xai.json`。官方 Grok 4.3 型号卡使用 grok-4.3。连字符规格键作为本地兼容。 [x43-v159](../SOURCES.md#x43-v159)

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
