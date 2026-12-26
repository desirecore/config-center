# MiniMax-Text-01：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`MiniMax-Text-01`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 批次 151 复核

**共享规格**　发布者权重卡说明训练长度 100 万，推理最长 400 万。原 API 已移出预设，不将权重能力视作托管合同，保留原来的本地预算。 [mm-text01-v151](../SOURCES.md#mm-text01-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

## 批次 157 复核

**`compute/model-specs/minimax.json`** 模型卡确认训练上下文为 1M，公开权重推理最高 4M。历史预算、托管合同与离线权重各自独立，当前目录未列不足以证明停服日期。 [mm-text01-weights-v157](../SOURCES.md#mm-text01-weights-v157)

## 批次 158 复核

**`compute/model-specs/minimax.json`** 原厂权重卡明确展示文本对话生成，并区分 100 万训练窗口与 400 万权重推理扩展。旧 ChatCompletion v2 文档当前跳转，未取得现行托管合同或精确停服公告。移除缺少依据的在线窗口、输出上限和默认温度。 [mm-text01-chat-v158](../SOURCES.md#mm-text01-chat-v158)、[mm-text01-weights-v157](../SOURCES.md#mm-text01-weights-v157)、[mm-text01-v151](../SOURCES.md#mm-text01-v151)、[mm-model-lifecycle-v158](../SOURCES.md#mm-model-lifecycle-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-Text-01"} -->
```json
{
  "spec": {
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "long_context"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "MiniMax-Text-01 公开权重的训练上下文为 100 万 token，权重推理可扩展至 400 万。旧托管 API 的窗口、输出限额及采样值未获确认。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-Text-01` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-text01-chat-v158](../SOURCES.md#mm-text01-chat-v158)、`spec.capabilities.0`→[mm-text01-chat-v158](../SOURCES.md#mm-text01-chat-v158)、`spec.description`→[mm-text01-chat-v158](../SOURCES.md#mm-text01-chat-v158) | [minimax-models](../SOURCES.md#minimax-models)、[mm-text01-v151](../SOURCES.md#mm-text01-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-text01-weights-v157](../SOURCES.md#mm-text01-weights-v157)、[mm-text01-chat-v158](../SOURCES.md#mm-text01-chat-v158)、[mm-model-lifecycle-v158](../SOURCES.md#mm-model-lifecycle-v158) | partial | `0a0150f604bfcb0a959482fc5aac59439af6129f0eae724622e0975fb451e8c8` |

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
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
