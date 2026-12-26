# MiniMax-M3.1-Flash-Preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`MiniMax-M3.1-Flash-Preview`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-10-28 生命周期说明

M Plan 官网明确 Preview 已下线，旧请求名转发正式 M3.1 Flash。本次移除套餐中的旧预置并添加 tombstone；共享规格及以下 2026-10-03 原始证据保留，V2 生命周期改为 historical，不视为当前可调用型号。正式版见 [MiniMax-M3.1-Flash](minimax-m3.1-flash.md)。

## 批次 157 复核

**`compute/model-specs/minimax.json`** 该预览版已按原订阅公告退出，历史规格保留其原有思考与调用边界。正式版按独立条目核验。 [minimax-flash31-plan](../SOURCES.md#minimax-flash31-plan)、[minimax-messages-api](../SOURCES.md#minimax-messages-api)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 批次 158 复核

**`compute/model-specs/minimax.json`** 预览 ID 已从 M Plan 退出，旧兼容名曾映射正式版。共享规格与历史生命周期同步，只保留历史边界，不继承现行 M3.1 参数。 [minimax-flash31-plan](../SOURCES.md#minimax-flash31-plan)、[mm-model-lifecycle-v158](../SOURCES.md#mm-model-lifecycle-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-M3.1-Flash-Preview"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.serviceType": [
    "chat",
    "reasoning",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "video_understanding",
    "tool_use",
    "agent",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.extra.thinkingOnly": true,
  "spec.extra.adaptiveThinking": true
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-M3.1-Flash-Preview` | 1000000 / 未声明 | 非计价主数据 | `id`→[minimax-models](../SOURCES.md#minimax-models)、`spec.contextWindow`→[minimax-anthropic](../SOURCES.md#minimax-anthropic)、`spec.extra.adaptiveThinking`→[minimax-anthropic](../SOURCES.md#minimax-anthropic)、`spec.extra.thinkingOnly`→[minimax-anthropic](../SOURCES.md#minimax-anthropic) | [minimax-anthropic](../SOURCES.md#minimax-anthropic)、[minimax-models](../SOURCES.md#minimax-models)、[minimax-flash31-plan](../SOURCES.md#minimax-flash31-plan)、[minimax-messages-api](../SOURCES.md#minimax-messages-api)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-model-lifecycle-v158](../SOURCES.md#mm-model-lifecycle-v158) | historical | `7d1e887b030492d126387ca4eb1b557c628bfc86aa7298757f3aea1250abcd73` |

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
  "supplier": "minimax",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
