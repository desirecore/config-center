# mimo-v2.5：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mimo-v2.5`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 2026-12-26 接入变更

小米在 2026 年 10 月 21 日北京时间 10:00 退役 V2.5 和 V2.5 Pro 两个语言模型，原 ID 已失效。登记两个 tombstones，保留历史规格。2.5 ASR 与 TTS 仍在官方目录中。[xiaomi-list-20261226](../SOURCES.md#xiaomi-list-20261226)

## 2026-12-26 字段复核

官方曾将该型号转至 mimo-v2.6-flash，原始 ID 在北京时间 2026-10-21 10:00 正式失效。仅作历史解析，未把继任型号的上下文与能力反写到该规格。 [xm-retire-review-20261226](../SOURCES.md#xm-retire-review-20261226)

## 适用接入面

- [compute/model-specs/xiaomi.json](../access/model-specs--xiaomi.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/xiaomi.json

[查看配置](../../../../../compute/model-specs/xiaomi.json) · [接入面说明](../access/model-specs--xiaomi.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xiaomi.json","id":"mimo-v2.5"} -->
```json
{
  "spec.contextWindow": 1000000,
  "spec.maxOutputTokens": 131072,
  "spec.serviceType": [
    "chat",
    "vision"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "vision",
    "tool_use",
    "code"
  ],
  "spec.supportsReasoning": true,
  "spec.defaultTemperature": 1,
  "routing.tier": "lightweight",
  "routing.routingPriority": 40,
  "routing.eligibleForAgent": false,
  "routing.reasoning": {
    "supportedModes": [
      "auto",
      "off",
      "minimal",
      "low",
      "medium",
      "high",
      "xhigh"
    ],
    "defaultMode": "low"
  }
}
```
<!-- source-details:end -->

已退役型号保留历史匹配。V1 规格同步关闭自动路由资格，防止仅识别旧投影的客户端继续将它作为候选。

<!-- source-config: compute/model-specs/xiaomi.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mimo-v2.5` | 1000000 / 131072 | 非计价主数据 | `id`→[xm-retire-review-20261226](../SOURCES.md#xm-retire-review-20261226) | [xiaomi](../SOURCES.md#xiaomi)、[xm-retire-review-20261226](../SOURCES.md#xm-retire-review-20261226) | historical | `ee494a99baf75380b131f2f3a0540c8707fb0c1bd9bbd23066fbadca551c5556` |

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
  "supplier": "xiaomi",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
