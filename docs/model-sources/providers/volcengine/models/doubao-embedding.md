# doubao-embedding：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-embedding`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 151 复核

**按量接入**  官方旧 text-240715 仅停止新建接入点，存量服务可继续。短名映射、4096 窗口及单价未证实，不套用多模态向量参数。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-embedding-v151](../SOURCES.md#ark-embedding-v151)

**共享规格**  官方旧 text-240715 仅停止新建接入点，存量服务可继续。短名映射、4096 窗口未证实，不套用多模态向量参数。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-embedding-v151](../SOURCES.md#ark-embedding-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  官方 VeADK 指定 doubao-embedding-text-240715，知识库 SDK 的短名及费用属于另一接入面。未确认该短名能直调，旧向量仅停止新建接入点。 [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-launch24-v152](../SOURCES.md#ark-launch24-v152)、[ark-sdk-kb-v152](../SOURCES.md#ark-sdk-kb-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)

**共享规格**  2024 发布表确认 Doubao-embedding 商品名，官方知识库 SDK 有同名常量。4K 是 240515 的说明，240715 的 2560 是向量维度，未据此确定短名上限。 [ark-launch24-v152](../SOURCES.md#ark-launch24-v152)、[ark-sdk-kb-v152](../SOURCES.md#ark-sdk-kb-v152)、[ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)

## 2026-12-26 批次 154 复核

**北京按量** 旧文本向量版本 240715已停止新购。存量接入点可能仍可用，未证明短名指向该日期版本。更换向量模型需重建索引。移出按量预设，仅在此入口登记清退。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-launch24-v152](../SOURCES.md#ark-launch24-v152)

**共享规格** 旧文本向量版本 240715已停止新购。存量接入点可能仍可用，未证明短名指向该日期版本。更换向量模型需重建索引。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-launch24-v152](../SOURCES.md#ark-launch24-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-embedding"} -->
```json
{
  "contextWindow": 4096,
  "serviceType": [
    "embedding"
  ],
  "capabilities": [
    "text_embedding",
    "semantic_search",
    "rag",
    "chinese_optimized"
  ],
  "inputPrice": 0.5
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-embedding` | 4096 / 未声明 | CNY：0.5 / 未声明 | 待核实 | [ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-launch24-v152](../SOURCES.md#ark-launch24-v152)、[ark-sdk-kb-v152](../SOURCES.md#ark-sdk-kb-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-embedding-v151](../SOURCES.md#ark-embedding-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `9020891c5eadf98e1cee233c54f8600fa5a8ed84edf7681c78e51ebe8d0e763e` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-embedding"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-embedding` | 4096 / 未声明 | 非计价主数据 | `id`→[ark-sdk-kb-v152](../SOURCES.md#ark-sdk-kb-v152) | [ark-launch24-v152](../SOURCES.md#ark-launch24-v152)、[ark-sdk-kb-v152](../SOURCES.md#ark-sdk-kb-v152)、[ark-sdk-dialogue-v152](../SOURCES.md#ark-sdk-dialogue-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-embedding-v151](../SOURCES.md#ark-embedding-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `5affea7d18c8a28aac0cd156fdbaad4b5e32a88c29cb73ab08298593eb49d1e4` |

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
