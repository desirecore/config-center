# doubao-seed-1.6-lite：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-1.6-lite`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

按量渠道的日期快照 1-6-lite-251015 于 5 月 11 日 下线。原公告对应具体版本，尚未确认本配置短名的实际映射、当前可用性或计价，保留 pending。[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226)

## 2026-12-26 批次 151 复核

**按量接入**  方舟下线表列出 1-6-lite-251015。未证实当前接入短名会路由至哪个版本，旧费率、调用资格待验。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

**共享规格**  方舟下线表列出 1-6-lite-251015。未证实该短名固定映射到公告快照，不能据替换型号回填共享窗口与输出。 [ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  2025 发布记录确认 251015 版本；没有找到按量短名到该版本的明确对应。更新已知日期版本的停服提示，保留兼容短名，未确认当前重定向与计费。 [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)

**共享规格**  2025 发布记录确认 251015 版本；没有找到按量短名到该版本的明确对应。仅用作本地历史名称，旧参数未获版本级证明。 [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)

## 2026-12-26 批次 154 复核

**北京按量** 下线表列出的对应日期版本为 251015。未确认短名的固定转发关系。移出按量预设，仅在此入口登记清退。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

**共享规格** 下线表列出的对应日期版本为 251015。未确认短名的固定转发关系。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-1.6-lite"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "火山引擎豆包1.6轻量版，极致性价比",
  "contextWindow": 256000,
  "maxOutputTokens": 32000,
  "capabilities": [
    "chat",
    "code",
    "fast"
  ],
  "inputPrice": 0.3,
  "outputPrice": 2.4,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32000,
        "inputPrice": 0.3,
        "outputPrice": 2.4
      },
      {
        "maxInputTokens": 128000,
        "inputPrice": 0.6,
        "outputPrice": 4
      },
      {
        "maxInputTokens": 256000,
        "inputPrice": 1.2,
        "outputPrice": 12
      }
    ],
    "deprecated": true,
    "deprecationNotice": "方舟对应日期版本 251015 已停止服务，原短名仅供兼容。请手动选择当前可用模型。",
    "replacedBy": "doubao-seed-2.1-turbo"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-1.6-lite` | 256000 / 32000 | CNY：0.3 / 2.4 | 待核实 | [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226) | pending | `ed1d4639d42b04a4b36c059ef027bbe7156d6a701cda3ed6caf6453c5b0e0a54` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-1.6-lite"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-1.6-lite` | 256000 / 32000 | 非计价主数据 | 待核实 | [ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-launch25-v152](../SOURCES.md#ark-launch25-v152)、[ark-eos-v152](../SOURCES.md#ark-eos-v152)、[ark-api-models-v152](../SOURCES.md#ark-api-models-v152)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-names-eos-20261226](../SOURCES.md#ark-names-eos-20261226) | historical | `7e5cbf9485ac81e2e15e9662578249866a748f7d007589e15c2009511362431f` |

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
