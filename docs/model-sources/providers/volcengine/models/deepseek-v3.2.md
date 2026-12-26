# deepseek-v3.2：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v3.2`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-06-30 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

按量渠道的日期快照 deepseek-v3-2-251201 于 7 月 30 日 下线。原公告对应具体版本，尚未确认本配置短名的实际映射、当前可用性或计价，保留 pending。[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226)

## 2026-12-26 批次 151 复核

**按量接入**  方舟下线表列出 deepseek-v3-2-251201。未证实当前接入短名会路由至哪个版本，旧费率、调用资格待验。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

**共享规格**  方舟下线表列出 deepseek-v3-2-251201。未证实该短名固定映射到公告快照，不能据替换型号回填共享窗口与输出。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  VeADK 使用 deepseek-v3-2-251201。按量短名的当前指向与费率仍待账号核对。 [ark-sdk-v32-v152](../SOURCES.md#ark-sdk-v32-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)

**共享规格**  个人套餐下线清单可核实历史短名。VeADK 使用 deepseek-v3-2-251201，保留历史身份与按量限制的区别。 [ark-sdk-v32-v152](../SOURCES.md#ark-sdk-v32-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)

## 2026-12-26 批次 154 复核

**北京按量** 下线表列出的对应日期版本为 251201。未确认短名的固定转发关系。移出按量预设，仅在此入口登记清退。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

**共享规格** 下线表列出的对应日期版本为 251201。未确认短名的固定转发关系。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"deepseek-v3.2"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 32000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 2,
  "outputPrice": 3
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `deepseek-v3.2` | 128000 / 32000 | CNY：2 / 3 | 待核实 | [ark-sdk-v32-v152](../SOURCES.md#ark-sdk-v32-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226) | pending | `c796a179f036da1b41b9ec57b8584b0d72b8f4f7875d6c180135e891eb8b4c4d` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"deepseek-v3.2"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "code",
    "reasoning",
    "chat"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `deepseek-v3.2` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models)、[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226) | pending | `069855abddb7617b6893fe36da35eb3627179b430eda53dd3e16f7c242585924` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"deepseek-v3.2"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v3.2` | 128000 / 32000 | 非计价主数据 | `id`→[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152) | [ark-sdk-v32-v152](../SOURCES.md#ark-sdk-v32-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-cp-eos-v152](../SOURCES.md#ark-cp-eos-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226) | historical | `0442b551183a4139557b3a963a29b17301ffd4ca5a18b822eaa4b718d30f4875` |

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
