# doubao-seed-2.0-code：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-code`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-08-08 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

## 2026-12-26 批次 151 复核

**按量接入**  方舟下线表列出 doubao-seed-2-0-code-preview-260215。未证实当前接入短名会路由至哪个版本，旧费率、调用资格待验。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

**共享规格**  方舟下线表列出 doubao-seed-2-0-code-preview-260215。未证实该短名固定映射到公告快照，不能据替换型号回填共享窗口与输出。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  个人套餐短名与按量 doubao-seed-2-0-code-preview-260215 所属合同不同。按量短名的当前指向与费率仍待账号核对。 [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)

**共享规格**  个人套餐下线清单可核实历史短名。个人套餐短名与按量 doubao-seed-2-0-code-preview-260215 所属合同不同，保留历史身份与按量限制的区别。 [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)

## 2026-12-26 批次 154 复核

**北京按量** 下线表列出的对应日期版本为 Code Preview 260215。未确认短名的固定转发关系。移出按量预设，仅在此入口登记清退。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

**共享规格** 下线表列出的对应日期版本为 Code Preview 260215。未确认短名的固定转发关系。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-code"} -->
```json
{
  "contextWindow": 256000,
  "maxOutputTokens": 128000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "long_context",
    "tool_use",
    "vision",
    "deep_thinking"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "inputPrice": 3.2,
  "outputPrice": 16,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 32000,
      "inputPrice": 3.2,
      "outputPrice": 16
    },
    {
      "maxInputTokens": 128000,
      "inputPrice": 4.8,
      "outputPrice": 24
    },
    {
      "maxInputTokens": 256000,
      "inputPrice": 9.6,
      "outputPrice": 48
    }
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-code` | 256000 / 128000 | CNY：3.2 / 16 | 待核实 | [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `31638b64bb784e6aa0cdbdd3288c116b61d5e6014907cdd1960770e50f449a2f` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-code"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "code",
    "reasoning",
    "chat",
    "long_context"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-code` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models) | pending | `0c83fd2fa83a9961f6bddaf3e088f61bf910e1bf3577c7faaea0239caff232eb` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-code"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-code` | 256000 / 128000 | 非计价主数据 | `id`→[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152) | [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch26-v152](../SOURCES.md#ark-launch26-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `362a0ef239ef0cbe071f93b08c4b3c47bc838f43d3f54e978952757757e530ad` |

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
