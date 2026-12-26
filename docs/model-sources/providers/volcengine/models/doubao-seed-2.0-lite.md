# doubao-seed-2.0-lite：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-2.0-lite`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 150 复核

方舟 Coding Plan 个人版于 2026-10-09 正式下线该套餐入口，已登记套餐墓碑。原记录仅供历史核对，其他渠道状态单独判断。[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

按量接入只核对常规在线推理输入不超过 32K 的非音频基础费率。更高阶梯、音频与缓存另计，短名与日期快照的映射仍待验。[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)

## 2026-12-26 批次 151 复核

**共享规格**  官方 260428 版与已退役的 260215 版限制按日期区分，仍缺该短名与日期 ID 的固定关系，暂不覆盖共享 32000 输出。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-2.0-lite"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "火山引擎豆包 Seed 2.0 全模态均衡模型，256K上下文，支持视频/图像/音频/文本统一理解",
  "contextWindow": 256000,
  "maxOutputTokens": 128000,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision",
    "audio_understanding",
    "video_understanding"
  ],
  "inputPrice": 0.6,
  "outputPrice": 3.6,
  "defaultTemperature": 1,
  "defaultTopP": 0.7,
  "extra": {
    "pricingTiers": [
      {
        "maxInputTokens": 32000,
        "inputPrice": 0.6,
        "outputPrice": 3.6
      },
      {
        "maxInputTokens": 128000,
        "inputPrice": 0.9,
        "outputPrice": 5.4
      },
      {
        "maxInputTokens": 256000,
        "inputPrice": 1.8,
        "outputPrice": 10.8
      }
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-lite` | 256000 / 128000 | CNY：0.6 / 3.6 | `inputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、`outputPrice`→[ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226) | [ark-text-fees-20261226](../SOURCES.md#ark-text-fees-20261226)、[ark-api-list-20261226](../SOURCES.md#ark-api-list-20261226)、[volcengine-models](../SOURCES.md#volcengine-models) | partial | `eaa9eaf1e2f0b91cd5f9d8cf46f3b59efb5f1cd0378d770958f1b443ef4c222e` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.0-lite"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "code",
    "reasoning",
    "chat",
    "long_context",
    "vision"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-2.0-lite` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [volcengine-models](../SOURCES.md#volcengine-models) | pending | `1b2641bdca614aea9f263b5ba9765a0b956a20298767a2749fd5f70e09c1210d` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.0-lite"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.maxOutputTokens": 32000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual",
    "long_context",
    "tool_use",
    "vision",
    "audio_understanding",
    "video_understanding"
  ],
  "spec.defaultTemperature": 1
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.0-lite` | 256000 / 32000 | 非计价主数据 | 待核实 | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-eosmd-v151](../SOURCES.md#ark-eosmd-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `91de1ccd58f2492036c2160fa6f044bfed55f9aebdc80c5bc4351b2ae1857be3` |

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
