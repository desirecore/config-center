# qwen3-coder-480b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-coder-480b`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

官方模型卡的完整匹配名为 Qwen/Qwen3-Coder-480B-A35B-Instruct，原生窗口为 262144。本仓短 ID 不是原厂调用名，未证明单次输出也能达到 262144。 [ali-model-480-review-20261226](../SOURCES.md#ali-model-480-review-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/model-specs/qwen.json** 原厂模型卡提供 262144 原生总窗口，生成长度 65536 仅作本地部署建议。撤下把总窗口当输出上限的 262144，保留同卡片的本地采样建议 0.7。 [ali-model-480-review-20261226](../SOURCES.md#ali-model-480-review-20261226)

## 2026-12-26 批次 159 复核

**compute/model-specs/qwen.json** 官方模型卡确认完整仓库 ID。保留本仓短键并与精确权重仓对应，百炼按量同名快照下线公告独立处理。 [ali-480-card-v159](../SOURCES.md#ali-480-card-v159)、[ali-retirement-v159](../SOURCES.md#ali-retirement-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-coder-480b"} -->
```json
{
  "spec.contextWindow": 262144,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "long_context",
    "agent",
    "tool_use"
  ],
  "spec.defaultTemperature": 0.7
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-coder-480b` | 262144 / 未声明 | 非计价主数据 | `spec.contextWindow`→[ali-model-480-review-20261226](../SOURCES.md#ali-model-480-review-20261226)、`spec.defaultTemperature`→[ali-model-480-review-20261226](../SOURCES.md#ali-model-480-review-20261226)、`match.exact.1`→[ali-480-card-v159](../SOURCES.md#ali-480-card-v159) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-model-480-review-20261226](../SOURCES.md#ali-model-480-review-20261226)、[ali-480-card-v159](../SOURCES.md#ali-480-card-v159)、[ali-retirement-v159](../SOURCES.md#ali-retirement-v159) | partial | `1e041a3450b31210f42b6f7c1a5c5388d474e81967e92a12d1c65b3d35805311` |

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
