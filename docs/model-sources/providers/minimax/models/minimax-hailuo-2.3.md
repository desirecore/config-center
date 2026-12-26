# MiniMax-Hailuo-2.3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`MiniMax-Hailuo-2.3`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/coding-plans/minimax-coding.json](../access/coding-plans--minimax-coding.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 默认用途复核

文生视频的 768P 可选 6 秒或 10 秒，1080P 仅可选 6 秒。配置里的最长时长只适用于支持该时长的分辨率，不能任意组合。

## 2026-12-26 批次 151 复核

**套餐**　M Plan 公布视频权益，但没有把这个旧 ID 的逐日配额与当前档位逐项对应。旧 Token Plan 的自动续费权益保留，撤去未证实的固定额度或等级承诺，账号权限待核。 [mm-sub-v151](../SOURCES.md#mm-sub-v151) [mm-legacy-v151](../SOURCES.md#mm-legacy-v151) [mm-faq-v151](../SOURCES.md#mm-faq-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

**共享规格**　文生与图生视频，768P 最长 10 秒、1080P 最长 6 秒。各模式分别遵守官方任务接口限制。 [mm-i2v-v151](../SOURCES.md#mm-i2v-v151) [mm-t2v-v151](../SOURCES.md#mm-t2v-v151)

**接入**　补充按量视频的时长、分辨率与单次收费说明。1080P 仅支持 6 秒，不能与最长 10 秒组合。 [mm-i2v-v151](../SOURCES.md#mm-i2v-v151) [mm-fees-v151](../SOURCES.md#mm-fees-v151)

## 2026-12-26 批次 152 复核

**套餐**　旧版 CLI 权限错误将此型号列在 Max 档。支持文生或图生视频。768P 可用 6 或 10 秒，1080P 仅 6 秒。仅确认请求约束，新旧套餐权益和用量需分别核对。 [mm-errors-v152](../SOURCES.md#mm-errors-v152) [cli-vcmd-v152](../SOURCES.md#cli-vcmd-v152) [mm-i2v-v152](../SOURCES.md#mm-i2v-v152) [mm-t2v-v152](../SOURCES.md#mm-t2v-v152) [mm-sub-v152](../SOURCES.md#mm-sub-v152) [mm-legacy-v152](../SOURCES.md#mm-legacy-v152) [mm-public-models-v152](../SOURCES.md#mm-public-models-v152)

## 批次 157 复核

**`compute/providers/minimax.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。接入门控按原有接口适配情况保留。 [mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/coding-plans/minimax-coding.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。套餐额度单独核验。 [mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157)

**`compute/model-specs/minimax.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。接入门控按原有接口适配情况保留。 [mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"MiniMax-Hailuo-2.3"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "description": "MiniMax 最新视频生成模型，支持文生视频和图生视频，支持 15 种运镜指令控制",
  "capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "camera_control",
    "chinese_optimized",
    "high_quality"
  ],
  "extra": {
    "maxVideoDuration": 10,
    "supportedResolutions": [
      "768p",
      "1080p"
    ],
    "maxPromptLength": 2000,
    "asyncMode": true,
    "pricingNotes": "768P 6 秒、10 秒和 1080P 6 秒分别为 2、4、3.50 元/条。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-Hailuo-2.3` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、`extra.maxVideoDuration`→[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、`extra.supportedResolutions`→[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、`extra.pricingNotes`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | [minimax-video-20261226](../SOURCES.md#minimax-video-20261226)、[minimax-i2v-20261226](../SOURCES.md#minimax-i2v-20261226)、[minimax-hailuo](../SOURCES.md#minimax-hailuo)、[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、[mm-fees-v151](../SOURCES.md#mm-fees-v151)、[mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `b1087f38ac72cdeea337c7389025b5c39501f1cf54711307e8d4df6898282527` |

### compute/coding-plans/minimax-coding.json

[查看配置](../../../../../compute/coding-plans/minimax-coding.json) · [接入面说明](../access/coding-plans--minimax-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/minimax-coding.json","id":"MiniMax-Hailuo-2.3"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "description": "文生或图生视频，768P 支持 6 或 10 秒，1080P 仅 6 秒。可用性以套餐为准。",
  "capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "camera_control"
  ],
  "source": "preset",
  "extra": {
    "maxVideoDuration": 10,
    "supportedResolutions": [
      "768p",
      "1080p"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/minimax-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-Hailuo-2.3` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[mm-i2v-v152](../SOURCES.md#mm-i2v-v152)、`extra.maxVideoDuration`→[mm-i2v-v152](../SOURCES.md#mm-i2v-v152)、`extra.supportedResolutions`→[mm-i2v-v152](../SOURCES.md#mm-i2v-v152) | [minimax-hailuo](../SOURCES.md#minimax-hailuo)、[mm-sub-v151](../SOURCES.md#mm-sub-v151)、[mm-legacy-v151](../SOURCES.md#mm-legacy-v151)、[mm-faq-v151](../SOURCES.md#mm-faq-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-errors-v152](../SOURCES.md#mm-errors-v152)、[cli-vcmd-v152](../SOURCES.md#cli-vcmd-v152)、[mm-i2v-v152](../SOURCES.md#mm-i2v-v152)、[mm-t2v-v152](../SOURCES.md#mm-t2v-v152)、[mm-sub-v152](../SOURCES.md#mm-sub-v152)、[mm-legacy-v152](../SOURCES.md#mm-legacy-v152)、[mm-public-models-v152](../SOURCES.md#mm-public-models-v152)、[mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157) | partial | `b3ff514b5fed6ed65c5ae27046dd10fb87f86c588fe8dcfa9b00ea9e97ce7ba1` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-Hailuo-2.3"} -->
```json
{
  "spec": {
    "capabilities": [
      "video_generation",
      "text_to_video",
      "image_to_video",
      "camera_control",
      "chinese_optimized",
      "high_quality"
    ],
    "serviceType": [
      "video_gen"
    ],
    "description": "文生与图生视频，768P 最长 10 秒、1080P 最长 6 秒。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-Hailuo-2.3` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、`spec.description`→[mm-i2v-v151](../SOURCES.md#mm-i2v-v151) | [minimax-hailuo](../SOURCES.md#minimax-hailuo)、[mm-i2v-v151](../SOURCES.md#mm-i2v-v151)、[mm-t2v-v151](../SOURCES.md#mm-t2v-v151)、[mm-i2v-v157](../SOURCES.md#mm-i2v-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `8b20c60a70889c7d0dbbc663f4e94a3870bd4d306d79ecf145b504f778b52e30` |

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
