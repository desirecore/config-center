# doubao-seedance-2-0-260128：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seedance-2-0-260128`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 2026-12-28 原厂按量价格复核

本次仅登记现有接入支持的 720p、1080p 两档。按分辨率和是否输入视频选择单价，再按返回的 `usage.completion_tokens` 结算。样例的折算秒价不作为固定费率。 [ark-video-fees-20261228](../SOURCES.md#ark-video-fees-20261228)

## 适用接入面

- [compute/providers/volcengine.json](../access/providers--volcengine.md)

## 2026-12-26 批次 151 复核

**按量接入**  官方任务接口确认日期 ID、15 秒上限、最多 9 张参考图及任务路径。720p、1080p 为客户端子集，不扩展到 4K。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-video-api-v151](../SOURCES.md#ark-video-api-v151)、[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seedance-2-0-260128"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
    "video_generation",
    "text_to_video",
    "image_to_video",
    "first_last_frame",
    "reference_video",
    "reference_audio",
    "chinese_optimized",
    "high_quality"
  ],
  "extra.maxVideoDuration": 15,
  "extra.supportedResolutions": [
    "720p",
    "1080p"
  ],
  "extra.pricingNotes": "北京按成功任务的 usage.completion_tokens 计费。每百万视频 Token 在 720p 下无视频输入 46 元、有视频输入 28 元，在 1080p 下分别为 51 元、31 元。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedance-2-0-260128` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`extra.endpoint`→[ark-video-api-v151](../SOURCES.md#ark-video-api-v151)、`extra.maxVideoDuration`→[ark-table-v151](../SOURCES.md#ark-table-v151)、`extra.maxReferenceImages`→[ark-video-api-v151](../SOURCES.md#ark-video-api-v151)、`extra.pricingNotes`→[ark-video-fees-20261228](../SOURCES.md#ark-video-fees-20261228) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-video-api-v151](../SOURCES.md#ark-video-api-v151)、[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-video-fees-20261228](../SOURCES.md#ark-video-fees-20261228) | partial | `dc4e52f1b5d0688a47261db613849f0bd21d868136e05d72afa58846e91b5c57` |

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
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
