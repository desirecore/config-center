# kling-v2-5-turbo：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kling-v2-5-turbo`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/kling.json](../access/providers--kling.md)
- [compute/model-specs/kling.json](../access/model-specs--kling.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  官方视频表确认 ID，支持 5 或 10 秒、720p 或 1080p。国际站按秒报价无法证明中国区固定每次 1.5 元，撤去该金额。 [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-25-v151](../SOURCES.md#kling-25-v151)、[kling-price-v151](../SOURCES.md#kling-price-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/kling.json

[查看配置](../../../../../compute/providers/kling.json) · [接入面说明](../access/providers--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/kling.json","id":"kling-v2-5-turbo"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "description": "可灵 2.5 Turbo，最长 10 秒，最高 1080p",
  "capabilities": [
    "video_generation",
    "chinese_optimized",
    "high_quality",
    "fast"
  ],
  "extra": {
    "maxVideoDuration": 10,
    "supportedResolutions": [
      "720p",
      "1080p"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v2-5-turbo` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[kling-map-v151](../SOURCES.md#kling-map-v151)、`extra.maxVideoDuration`→[kling-map-v151](../SOURCES.md#kling-map-v151)、`extra.supportedResolutions`→[kling-map-v151](../SOURCES.md#kling-map-v151) | [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-25-v151](../SOURCES.md#kling-25-v151)、[kling-price-v151](../SOURCES.md#kling-price-v151)、[kling](../SOURCES.md#kling) | partial | `30a7d73d439a0c0dc7def8623e4f8ecbda71337e58afaa5a7db796acf64f30f9` |

### compute/model-specs/kling.json

[查看配置](../../../../../compute/model-specs/kling.json) · [接入面说明](../access/model-specs--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/kling.json","id":"kling-v2-5-turbo"} -->
```json
{
  "spec": {
    "capabilities": [
      "video_generation",
      "chinese_optimized",
      "high_quality",
      "fast"
    ],
    "serviceType": [
      "video_gen"
    ],
    "description": "可灵 2.5 Turbo，最长 10 秒，最高 1080p"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v2-5-turbo` | 未声明 / 未声明 | 非计价主数据 | `id`→[kling-map-v151](../SOURCES.md#kling-map-v151) | [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-25-v151](../SOURCES.md#kling-25-v151)、[kling-price-v151](../SOURCES.md#kling-price-v151)、[kling](../SOURCES.md#kling) | partial | `63513c174bccaa3b5b2f8af697cbaacd89de8a3136e4c2b015d8692e19eff97a` |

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
