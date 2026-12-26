# T2V-01-Director：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`T2V-01-Director`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 批次 151 复核

**接入**　按量视频接口为异步任务。720P 6 秒每条 3 元。不同分辨率、时长不可随意组合。 [mm-t2v-v151](../SOURCES.md#mm-t2v-v151) [mm-list-v151](../SOURCES.md#mm-list-v151) [mm-fees-v151](../SOURCES.md#mm-fees-v151)

**共享规格**　文生视频，支持运镜控制，720P、6 秒。各模式分别遵守官方任务接口限制。 [mm-list-v151](../SOURCES.md#mm-list-v151) [mm-t2v-v151](../SOURCES.md#mm-t2v-v151)

## 批次 157 复核

**`compute/providers/minimax.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。接入门控按原有接口适配情况保留。 [mm-t2v-v157](../SOURCES.md#mm-t2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/model-specs/minimax.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。接入门控按原有接口适配情况保留。 [mm-t2v-v157](../SOURCES.md#mm-t2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"T2V-01-Director"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "description": "导演级文生视频模型，精准运镜控制（历史版本）",
  "capabilities": [
    "video_generation",
    "text_to_video",
    "camera_control",
    "chinese_optimized"
  ],
  "extra": {
    "maxVideoDuration": 6,
    "supportedResolutions": [
      "720p"
    ],
    "asyncMode": true,
    "legacy": true,
    "pricingNotes": "720P 6 秒每条 3 元。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `T2V-01-Director` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[mm-t2v-v151](../SOURCES.md#mm-t2v-v151)、`extra.asyncMode`→[mm-t2v-v151](../SOURCES.md#mm-t2v-v151)、`extra.maxVideoDuration`→[mm-list-v151](../SOURCES.md#mm-list-v151)、`extra.supportedResolutions`→[mm-list-v151](../SOURCES.md#mm-list-v151)、`extra.pricingNotes`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | [minimax-hailuo](../SOURCES.md#minimax-hailuo)、[mm-t2v-v151](../SOURCES.md#mm-t2v-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-fees-v151](../SOURCES.md#mm-fees-v151)、[mm-t2v-v157](../SOURCES.md#mm-t2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `a9a1dc0b7f0433f921820527469882329e4a188c53fcee03f745c58b5f068e42` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"T2V-01-Director"} -->
```json
{
  "spec": {
    "capabilities": [
      "video_generation",
      "text_to_video",
      "camera_control",
      "chinese_optimized"
    ],
    "serviceType": [
      "video_gen"
    ],
    "description": "文生视频，支持运镜控制，720P、6 秒。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `T2V-01-Director` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-list-v151](../SOURCES.md#mm-list-v151)、`spec.description`→[mm-list-v151](../SOURCES.md#mm-list-v151) | [minimax-hailuo](../SOURCES.md#minimax-hailuo)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-t2v-v151](../SOURCES.md#mm-t2v-v151)、[mm-t2v-v157](../SOURCES.md#mm-t2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `9b80a6d2984a6ba12ba3b07db606733ff26b26387f6b07b89f1ce74758dffdd8` |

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
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
