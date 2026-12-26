# wan2.6-t2v：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`wan2.6-t2v`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

百炼按量 API 公告列入 2027-03-01 计划下线名单，2026-12-30 停止新购，时间以实际变更为准。此处仅记录预告，不延伸到套餐。 [ali-model-depreciation-20261226](../SOURCES.md#ali-model-depreciation-20261226)

文生视频，原厂支持最高 15 秒。本仓保留 10 秒的较小任务预算。北京按量生成 720P 和 1080P 分别为每秒 0.6 元和 1 元。 [ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226)

## 适用接入面

- 历史接入 [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-03-01，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#ali-eos-v160)

本仓对应接入已撤下。共享规格仅保留官方日期版本和精确别名，用于历史配置识别。 [官方依据](../SOURCES.md#ali-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/dashscope.json","id":"wan2.6-t2v"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
    "video_generation",
    "chinese_optimized"
  ],
  "extra.maxVideoDuration": 10,
  "extra.supportedResolutions": [
    "720p",
    "1080p"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `wan2.6-t2v` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226)、`serviceType`→[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226)、`extra.supportedResolutions`→[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226) | partial | `db7ee7a028fe7efde9ac8adcfaf68c82a7bfd3456b6fa16284cd6953dde4e88e` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"wan2.6-t2v"} -->
```json
{
  "spec.serviceType": [
    "video_gen"
  ],
  "spec.capabilities": [
    "video_generation",
    "chinese_optimized"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan2.6-t2v` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226)、`spec.serviceType`→[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-wan2-6-t2v-20261226](../SOURCES.md#ali-wan2-6-t2v-20261226) | historical | `cb54bf6bad0f64c99bef9a17973702e876cf67f0d778761f52f1280ef8d8854c` |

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
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
