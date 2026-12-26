# qwen3.8-max-prime：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.8-max-prime`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

该规格仅绑定 OpenRouter 的 qwen/qwen3.8-max-prime。唯一公开的 Alibaba 端点明确 1000000 窗口和推理参数，单独核对这两个字段。未确认百炼按量接口存在同名调用 ID。 [v152-openr-prime](../SOURCES.md#v152-openr-prime)、[v152-ali-qwen3-8-max](../SOURCES.md#v152-ali-qwen3-8-max)

## 2026-12-26 首轮核查（批次 151）

百炼候选型号页只有页面壳，历史发布清单未确认完整 ID。平台托管合同不能用作百炼原厂窗口与推理参数的证明。 [ali-qwen3-8-max-prime-review-20261226](../SOURCES.md#ali-qwen3-8-max-prime-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 159 复核

**compute/model-specs/qwen.json** OpenRouter 原生托管路径为 qwen/qwen3.8-max-prime。共享短键用于兼容，国内按量或百炼套餐同名请求仍无证据。 [ali-prime-route-v159](../SOURCES.md#ali-prime-route-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.8-max-prime"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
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

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.8-max-prime` | 1000000 / 未声明 | 非计价主数据 | `spec.contextWindow`→[v152-openr-prime](../SOURCES.md#v152-openr-prime)、`spec.supportsReasoning`→[v152-openr-prime](../SOURCES.md#v152-openr-prime)、`match.exact.1`→[ali-prime-route-v159](../SOURCES.md#ali-prime-route-v159) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-8-max-prime-review-20261226](../SOURCES.md#ali-qwen3-8-max-prime-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[v152-openr-prime](../SOURCES.md#v152-openr-prime)、[v152-ali-qwen3-8-max](../SOURCES.md#v152-ali-qwen3-8-max)、[ali-prime-route-v159](../SOURCES.md#ali-prime-route-v159) | partial | `e93017da4e52835bd99919c56c10ceabbcf9afd0b3c93ba57f3e67d783d0af7f` |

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
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
