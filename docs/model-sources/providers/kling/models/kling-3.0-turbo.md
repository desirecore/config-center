# kling-3.0-turbo：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kling-3.0-turbo`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/model-specs/kling.json](../access/model-specs--kling.md)

## 2026-12-26 批次 151 复核

**共享规格**  可灵能力表及新版图生视频路径直接确认此 ID，支持 3 至 15 秒。仅保留规格，不开放旧协议调用。 [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-30-v151](../SOURCES.md#kling-30-v151)

## 2026-12-26 批次 152 复核

**共享规格**　官方能力表与创建接口确认文生、图生视频，3 至 15 秒，720p 或 1080p。仅登记规格并限定精确匹配，未启用旧协议。 [kling-map-v152](../SOURCES.md#kling-map-v152) [kl-api-76-v152](../SOURCES.md#kl-api-76-v152) [kl-api-80-v152](../SOURCES.md#kl-api-80-v152)

## 批次 157 复核

**`compute/model-specs/kling.json`** 核对国际站版本、时长、分辨率和按秒计量。现有中国区凭据、按次人民币费用和可用权限需另验，保留适配门控。 [kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/kling.json

[查看配置](../../../../../compute/model-specs/kling.json) · [接入面说明](../access/model-specs--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/kling.json","id":"kling-3.0-turbo"} -->
```json
{
  "spec": {
    "serviceType": [
      "video_gen"
    ],
    "capabilities": [
      "video_generation",
      "text_to_video",
      "image_to_video"
    ],
    "description": "可灵视频 3.0 Turbo，文生或图生视频，3 至 15 秒，需新版接口。",
    "extra": {
      "maxVideoDuration": 15,
      "supportedResolutions": [
        "720p",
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
| `kling-3.0-turbo` | 未声明 / 未声明 | 非计价主数据 | `id`→[kling-map-v152](../SOURCES.md#kling-map-v152)、`spec.extra.maxVideoDuration`→[kl-video-v157](../SOURCES.md#kl-video-v157)、`spec.extra.supportedResolutions`→[kl-video-v157](../SOURCES.md#kl-video-v157) | [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-30-v151](../SOURCES.md#kling-30-v151)、[kling](../SOURCES.md#kling)、[kling-map-v152](../SOURCES.md#kling-map-v152)、[kl-api-76-v152](../SOURCES.md#kl-api-76-v152)、[kl-api-80-v152](../SOURCES.md#kl-api-80-v152)、[kl-video-v157](../SOURCES.md#kl-video-v157)、[kl-index-v157](../SOURCES.md#kl-index-v157)、[kl-price-v157](../SOURCES.md#kl-price-v157)、[kl-updates-v157](../SOURCES.md#kl-updates-v157) | partial | `4796641273116d53fdd9d8645b75a2e338e08d14b0f1402db9f5284115cb439b` |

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
