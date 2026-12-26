# volc-simultaneous：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`volc-simultaneous`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟同声传译通过 WebSocket 在 `/api/v3/realtime` 使用 clasi 服务和会话事件。官方模型示例为 doubao-clasi 系列占位符，未确认本仓 `volc-simultaneous` 的精确上游 ID，也没有验证通用 Chat Completions 可承载该工作流。默认映射、鉴权和实时音频会话需独立验收。[ark-sim-api-20261226](../SOURCES.md#ark-sim-api-20261226)

## 2026-12-26 批次 151 复核

**共享规格和接入**  方舟实时同传要求 clasi WebSocket，旧 doubao-clasi-s2t-241215 已关停。未找到此短名的上游 ID，默认用途映射仍待端到端验证。 [volc-sim-v151](../SOURCES.md#volc-sim-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"volc-simultaneous"} -->
```json
{
  "serviceType": [
    "simultaneous_interpret"
  ],
  "capabilities": [
    "simultaneous_interpretation",
    "chinese_optimized",
    "low_latency"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `volc-simultaneous` | 未声明 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [volc-sim-v151](../SOURCES.md#volc-sim-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-sim-api-20261226](../SOURCES.md#ark-sim-api-20261226) | pending | `f17575f711397767a93f8119a3a43b654de2b44defc5c2f74acc7e6b24a24607` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"volc-simultaneous"} -->
```json
{
  "spec.serviceType": [
    "simultaneous_interpret"
  ],
  "spec.capabilities": [
    "simultaneous_interpretation",
    "chinese_optimized",
    "low_latency"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `volc-simultaneous` | 未声明 / 未声明 | 非计价主数据 | 待核实 | [volc-sim-v151](../SOURCES.md#volc-sim-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-sim-api-20261226](../SOURCES.md#ark-sim-api-20261226) | pending | `b50ab2732cda30b882d6d58a8af583b007d2077fafdf03f909f5ca6ba4be1b3b` |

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
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
