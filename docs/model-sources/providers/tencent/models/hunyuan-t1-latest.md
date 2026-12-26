# hunyuan-t1-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hunyuan-t1-latest`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/tencent.json](../access/providers--tencent.md)
- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  迁移指南点名 TokenHub 不支持 hunyuan-t1-latest，旧平台已停服。共享记录仅供识别，未重新核实其窗口、输出及采样参数。 [migration-v151](../SOURCES.md#migration-v151)、[legacy-v151](../SOURCES.md#legacy-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

## 2026-12-26 移出腾讯预置

腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。 旧参数与指纹仅作历史记录。[tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226)

### compute/providers/tencent.json

[查看配置](../../../../../compute/providers/tencent.json) · [接入面说明](../access/providers--tencent.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/tencent.json","id":"hunyuan-t1-latest"} -->
```json
{
  "contextWindow": 262144,
  "maxOutputTokens": 32768,
  "serviceType": [
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "math",
    "long_context"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 5,
  "outputPrice": 20
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-t1-latest` | 262144 / 32768 | CNY：5 / 20 | 待核实 | [tencent](../SOURCES.md#tencent) | pending | `01593c56db16e9710cad2dbb5453dae2ac13b2bdb17fdf32aba260a0347e130a` |

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hunyuan-t1-latest"} -->
```json
{
  "spec.contextWindow": 262144,
  "spec.maxOutputTokens": 32768,
  "spec.serviceType": [
    "reasoning"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "code",
    "math",
    "long_context"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": null
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-t1-latest` | 262144 / 32768 | 非计价主数据 | `id`→[migration-v151](../SOURCES.md#migration-v151) | [migration-v151](../SOURCES.md#migration-v151)、[legacy-v151](../SOURCES.md#legacy-v151)、[tencent](../SOURCES.md#tencent) | historical | `833f1126bb1553fdfa9720fad7f9e00af6a585b2c3ca3f9544a6daa351b5aa85` |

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
  "supplier": "tencent",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
