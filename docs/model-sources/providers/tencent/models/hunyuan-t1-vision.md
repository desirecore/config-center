# hunyuan-t1-vision：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hunyuan-t1-vision`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/tencent.json](../access/providers--tencent.md)
- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  当前协议表列出 hunyuan-t1-vision-20250916。12 月 30 日下线通知针对该日期版本，不能替代未标日期的视觉短名证明。 [teapi-v151](../SOURCES.md#teapi-v151)、[te3ret-v151](../SOURCES.md#te3ret-v151)

## 2026-12-26 批次 152 复核

**共享规格**　混元官方示例使用 20250916 日期版。腾讯两份开源目录对日期版还分别给出 28000/20000 与 40000/24000，均未证实无后缀旧名的限额。去掉未证窗口、输出及宽泛匹配。 [tvision-v152](../SOURCES.md#tvision-v152) [we-data-v152](../SOURCES.md#we-data-v152) [t-campus-v152](../SOURCES.md#t-campus-v152)

## 2026-12-26 批次 154 复核

**共享规格** 旧腾讯混元入口已停服且短名已撤下。TokenHub 的 20250916 日期版另有下线安排，不能把日期版能力或时间套到旧名。只保留历史短名。 [本仓移除记录](https://github.com/desirecore/config-center/commit/2324a7ac2f14a6922002226ebd63558450593af2) [tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226)、[teapi-v151](../SOURCES.md#teapi-v151)、[te3ret-v151](../SOURCES.md#te3ret-v151)、[tvision-v152](../SOURCES.md#tvision-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

## 2026-12-26 移出腾讯预置

腾讯云旧混元平台于北京时间 2026 年 9 月 30 日 00:00 停服，控制台与 API 同步关闭。 旧参数与指纹仅作历史记录。[tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226)

### compute/providers/tencent.json

[查看配置](../../../../../compute/providers/tencent.json) · [接入面说明](../access/providers--tencent.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/tencent.json","id":"hunyuan-t1-vision"} -->
```json
{
  "contextWindow": 131072,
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
    "vision",
    "image_understanding"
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
| `hunyuan-t1-vision` | 131072 / 32768 | CNY：5 / 20 | 待核实 | [tencent](../SOURCES.md#tencent) | pending | `220f3da424ee3c3273176e70f49728007e44be1ae9648708650e5e19dc354905` |

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hunyuan-t1-vision"} -->
```json
{
  "spec.description": "旧腾讯混元入口的历史短名，不继承带日期版本的视觉参数。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-t1-vision` | 未声明 / 未声明 | 非计价主数据 | 仅保留历史匹配 | [teapi-v151](../SOURCES.md#teapi-v151)、[te3ret-v151](../SOURCES.md#te3ret-v151)、[tencent](../SOURCES.md#tencent)、[tvision-v152](../SOURCES.md#tvision-v152)、[we-data-v152](../SOURCES.md#we-data-v152)、[t-campus-v152](../SOURCES.md#t-campus-v152)、[tx-old-api-20261226](../SOURCES.md#tx-old-api-20261226) | historical | `95c37cc4cc5046b146728d1334442ef8aa0dac69cecdaa03e0f24d8af408a0f6` |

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
