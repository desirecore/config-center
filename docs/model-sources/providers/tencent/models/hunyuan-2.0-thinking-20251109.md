# hunyuan-2.0-thinking-20251109：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hunyuan-2.0-thinking-20251109`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/tencent.json](../access/providers--tencent.md)
- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  旧套餐下线通知只列混元 2.0 短名。未找到 hunyuan-2.0-thinking-20251109 日期版本的独立输入输出和采样合同，原厂旧接入已清退。 [tedates-v151](../SOURCES.md#tedates-v151)、[migration-v151](../SOURCES.md#migration-v151)、[legacy-v151](../SOURCES.md#legacy-v151)

## 2026-12-26 批次 152 复核

**共享规格**　腾讯 WeKnora 历史种子精确匹配此日期版本，文本输入，支持推理。旧版文档已跳转，未证实原先相加得到的总窗口及输出限制。撤去这两项数字并限精确匹配，旧平台不恢复。 [we-data-v152](../SOURCES.md#we-data-v152) [we-api-v152](../SOURCES.md#we-api-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

## 2026-12-26 移出腾讯预置

腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。 旧参数与指纹仅作历史记录。[tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226)

### compute/providers/tencent.json

[查看配置](../../../../../compute/providers/tencent.json) · [接入面说明](../access/providers--tencent.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/tencent.json","id":"hunyuan-2.0-thinking-20251109"} -->
```json
{
  "contextWindow": 196608,
  "maxOutputTokens": 65536,
  "serviceType": [
    "reasoning"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "deep_thinking",
    "long_context"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 3.975,
  "outputPrice": 15.9,
  "extra.pricingTiers": [
    {
      "maxInputTokens": 32768,
      "inputPrice": 3.975,
      "outputPrice": 15.9
    },
    {
      "maxInputTokens": 131072,
      "inputPrice": 5.3,
      "outputPrice": 21.2
    }
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-2.0-thinking-20251109` | 196608 / 65536 | CNY：3.975 / 15.9 | 待核实 | [tencent](../SOURCES.md#tencent) | pending | `4605c6947f2786b50569a9c7618694a9690d67cdb05ed76de1b4c2a3562c7516` |

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hunyuan-2.0-thinking-20251109"} -->
```json
{
  "spec": {
    "capabilities": [
      "chat",
      "reasoning",
      "deep_thinking",
      "long_context"
    ],
    "serviceType": [
      "reasoning"
    ],
    "defaultTemperature": null,
    "supportsReasoning": true,
    "description": "腾讯混元 2.0 Thinking 旧版文本模型，仅保留日期版本的精确匹配。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-2.0-thinking-20251109` | 未声明 / 未声明 | 非计价主数据 | `id`→[we-data-v152](../SOURCES.md#we-data-v152)、`spec.supportsReasoning`→[we-data-v152](../SOURCES.md#we-data-v152) | [tedates-v151](../SOURCES.md#tedates-v151)、[migration-v151](../SOURCES.md#migration-v151)、[legacy-v151](../SOURCES.md#legacy-v151)、[tencent](../SOURCES.md#tencent)、[we-data-v152](../SOURCES.md#we-data-v152)、[we-api-v152](../SOURCES.md#we-api-v152) | historical | `b8de6ada0f1d580647cf1f71cae4da34b832e489e2098d5d92aebbddddd2769e` |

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
