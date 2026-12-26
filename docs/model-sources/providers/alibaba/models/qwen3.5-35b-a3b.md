# qwen3.5-35b-a3b：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3.5-35b-a3b`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

总窗口 262144，单次输出上限 65536。非思考与思考的输入上限分别为 260096、258048，思维链上限 81920。共享规格按明文窗口修正，V2 的独立输入上限采用两种模式的较小值。 [ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 158 复核

**compute/model-specs/qwen.json** 官方兼容接口按思考模式和载荷分别取采样默认值，撤掉单一温度与 top_p 配置，由服务端按当前模式处理。原已核模型尺寸与按量费率保留。 [ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158)、[ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3.5-35b-a3b"} -->
```json
{
  "spec.contextWindow": 262144,
  "spec.maxOutputTokens": 65536,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use"
  ],
  "spec.description": "Qwen3.5 35B-A3B MoE 模型（35B 总参/3B 激活），262144 token 上下文"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3.5-35b-a3b` | 262144 / 65536 | 非计价主数据 | `id`→[ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226)、`spec.contextWindow`→[ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226)、`spec.maxOutputTokens`→[ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen3-5-35b-a3b-20261226](../SOURCES.md#ali-qwen3-5-35b-a3b-20261226)、[ali-chat-modes-v158](../SOURCES.md#ali-chat-modes-v158) | partial | `eb0f52d04d40929220322217c57387ec0209aac1a0c92943087abf510131a3f2` |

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
