# image-01：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`image-01`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/coding-plans/minimax-coding.json](../access/coding-plans--minimax-coding.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 复核

国内按量接口每张 0.025 元。套餐配额仍待独立复核。

## 2026-12-26 批次 151 复核

**套餐**　M Plan 公布图片权益，但没有把这个旧 ID 的逐日配额与当前档位逐项对应。旧 Token Plan 的自动续费权益保留，撤去未证实的固定额度或等级承诺，账号权限待核。 [mm-sub-v151](../SOURCES.md#mm-sub-v151) [mm-legacy-v151](../SOURCES.md#mm-legacy-v151) [mm-faq-v151](../SOURCES.md#mm-faq-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

**共享规格**　文生图接口列出精确 ID，提示词最多 1500 字符。图生图合同单独允许主题参考。不把按量价格写入原厂规格。 [mm-t2i-v151](../SOURCES.md#mm-t2i-v151) [mm-i2i-v151](../SOURCES.md#mm-i2i-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

## 2026-12-26 批次 152 复核

**套餐**　CLI 将该 ID 发送至旧 image_generation 接口。原厂接口限定提示词最多 1500 字符，不套用新 H3 接口。旧套餐提示按接口区分，不能推断具体账号授权。 [cli-img-v152](../SOURCES.md#cli-img-v152) [mm-img-v152](../SOURCES.md#mm-img-v152) [mm-errors-v152](../SOURCES.md#mm-errors-v152) [mm-legacy-v152](../SOURCES.md#mm-legacy-v152) [mm-sub-v152](../SOURCES.md#mm-sub-v152) [mm-public-models-v152](../SOURCES.md#mm-public-models-v152)

## 批次 157 复核

**`compute/providers/minimax.json`** 旧 01 接口保留。Live 的风格限对应 ID，大陆按量 0.025 元/张，订阅额度独立。 [mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/coding-plans/minimax-coding.json`** 旧 01 接口保留。Live 的风格限对应 ID，大陆按量 0.025 元/张，订阅额度独立。 [mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157)

**`compute/model-specs/minimax.json`** 旧 01 接口保留。Live 的风格限对应 ID，大陆按量 0.025 元/张，订阅额度独立。 [mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"image-01"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "capabilities": [
    "image_generation",
    "subject_reference",
    "chinese_optimized"
  ],
  "description": "MiniMax 文生图/图生图模型，支持主题参考（角色一致性），最长 1500 字符 prompt",
  "extra": {
    "supportedAspectRatios": [
      "1:1",
      "16:9",
      "9:16",
      "4:3",
      "3:4",
      "3:2",
      "2:3",
      "21:9"
    ],
    "maxPromptLength": 1500,
    "maxBatchSize": 9,
    "responseFormats": [
      "url",
      "base64"
    ],
    "urlExpiry": "24h",
    "pricePerImage": 0.025
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `image-01` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[minimax-availability-20261226](../SOURCES.md#minimax-availability-20261226)、`extra.pricePerImage`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`extra.maxPromptLength`→[mm-image-v157](../SOURCES.md#mm-image-v157) | [minimax-availability-20261226](../SOURCES.md#minimax-availability-20261226)、[minimax-billing-20261226](../SOURCES.md#minimax-billing-20261226)、[minimax-models](../SOURCES.md#minimax-models)、[mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `06b51ce557de6fc165769d2921568e0e8b6b564592f1c15d225b3af6ff904f59` |

### compute/coding-plans/minimax-coding.json

[查看配置](../../../../../compute/coding-plans/minimax-coding.json) · [接入面说明](../access/coding-plans--minimax-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/minimax-coding.json","id":"image-01"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "description": "image-01，提示词最多 1500 字符。存量套餐授权另核。",
  "capabilities": [
    "image_generation",
    "subject_reference"
  ],
  "source": "preset",
  "extra": {
    "maxPromptLength": 1500
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/minimax-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `image-01` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[mm-img-v152](../SOURCES.md#mm-img-v152)、`extra.maxPromptLength`→[mm-image-v157](../SOURCES.md#mm-image-v157) | [minimax-models](../SOURCES.md#minimax-models)、[mm-sub-v151](../SOURCES.md#mm-sub-v151)、[mm-legacy-v151](../SOURCES.md#mm-legacy-v151)、[mm-faq-v151](../SOURCES.md#mm-faq-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[cli-img-v152](../SOURCES.md#cli-img-v152)、[mm-img-v152](../SOURCES.md#mm-img-v152)、[mm-errors-v152](../SOURCES.md#mm-errors-v152)、[mm-legacy-v152](../SOURCES.md#mm-legacy-v152)、[mm-sub-v152](../SOURCES.md#mm-sub-v152)、[mm-public-models-v152](../SOURCES.md#mm-public-models-v152)、[mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157) | partial | `6c8364b0d33051cacc7f415441a6d6e8b05f9a98273f3d1af9c072e4dee897df` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"image-01"} -->
```json
{
  "spec": {
    "capabilities": [
      "image_generation",
      "subject_reference",
      "chinese_optimized"
    ],
    "serviceType": [
      "image_gen"
    ],
    "description": "文生图和图生图，提示词上限 1500 字符。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `image-01` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-t2i-v151](../SOURCES.md#mm-t2i-v151)、`spec.description`→[mm-t2i-v151](../SOURCES.md#mm-t2i-v151) | [minimax-models](../SOURCES.md#minimax-models)、[mm-t2i-v151](../SOURCES.md#mm-t2i-v151)、[mm-i2i-v151](../SOURCES.md#mm-i2i-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-image-v157](../SOURCES.md#mm-image-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `32637eba0bcb646137278e6183f5ffa062184a3bc5ebb247403574c52ede6aed` |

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
