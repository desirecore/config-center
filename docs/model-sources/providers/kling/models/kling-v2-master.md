# kling-v2-master：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kling-v2-master`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/kling.json](../access/providers--kling.md)
- [compute/model-specs/kling.json](../access/model-specs--kling.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  可灵官方旧版视频索引确认 2.0 Master 的 ID、最长 10 秒及最高 1080p，纠正 4K 误标。当前账号权限待验。 [kling3-v151](../SOURCES.md#kling3-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)

## 2026-12-26 批次 152 复核

**共享规格**　旧版索引明确 2.0 Master 支持文生与图生视频，最长 10 秒、最高 1080p。保守保留 1080p，独立协议门控不变。 [kling3-v152](../SOURCES.md#kling3-v152) [kling-history-v152](../SOURCES.md#kling-history-v152)

**接入**　本入口仅核对媒体规格。保留未适配标记与既有独立计费边界，不因新版接口存在而启用旧版调用。 [kling3-v152](../SOURCES.md#kling3-v152) [kling-map-v152](../SOURCES.md#kling-map-v152)

## 批次 157 复核

**`compute/providers/kling.json`** 核对国际站版本、时长、分辨率和按秒计量。现有中国区凭据、按次人民币费用和可用权限需另验，保留适配门控。 [kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157)

**`compute/model-specs/kling.json`** 核对国际站版本、时长、分辨率和按秒计量。现有中国区凭据、按次人民币费用和可用权限需另验，保留适配门控。 [kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/kling.json

[查看配置](../../../../../compute/providers/kling.json) · [接入面说明](../access/providers--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/kling.json","id":"kling-v2-master"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "description": "可灵 2.0 Master，文生视频和图生视频，最长 10 秒，最高 1080p",
  "capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video"
  ],
  "extra": {
    "maxVideoDuration": 10,
    "supportedResolutions": [
      "1080p"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v2-master` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[kling3-v151](../SOURCES.md#kling3-v151)、`extra.maxVideoDuration`→[kl-index-v157](../SOURCES.md#kl-index-v157) | [kling3-v151](../SOURCES.md#kling3-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)、[kling](../SOURCES.md#kling)、[kling3-v152](../SOURCES.md#kling3-v152)、[kling-map-v152](../SOURCES.md#kling-map-v152)、[kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157) | partial | `28ce4855edec3dad767aa90a0d60f109cec3ef60ea02773d3a2987e162e40c5f` |

### compute/model-specs/kling.json

[查看配置](../../../../../compute/model-specs/kling.json) · [接入面说明](../access/model-specs--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/kling.json","id":"kling-v2-master"} -->
```json
{
  "spec": {
    "capabilities": [
      "video_generation",
      "text_to_video",
      "image_to_video"
    ],
    "serviceType": [
      "video_gen"
    ],
    "description": "可灵 2.0 Master，文生视频和图生视频，最长 10 秒，最高 1080p",
    "extra": {
      "maxVideoDuration": 10,
      "supportedResolutions": [
        "1080p"
      ]
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v2-master` | 未声明 / 未声明 | 非计价主数据 | `id`→[kling3-v152](../SOURCES.md#kling3-v152)、`spec.extra.maxVideoDuration`→[kl-index-v157](../SOURCES.md#kl-index-v157) | [kling3-v151](../SOURCES.md#kling3-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)、[kling](../SOURCES.md#kling)、[kling3-v152](../SOURCES.md#kling3-v152)、[kling-history-v152](../SOURCES.md#kling-history-v152)、[kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157) | partial | `0114a81a649525141b3cb5da848ed5acec54a325e2ab50add7df32e0f0922995` |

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
  "supplier": "kling",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
