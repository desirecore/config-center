# doubao-seedance-2.0-mini：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seedance-2.0-mini`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 151 复核

**共享规格**  官方模型表确认精确别名 doubao-seedance-2-0-mini-260615，系列教程列明首尾帧、文生视频和图生视频。短名仅供本地匹配，未新增视频入口。 [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)

## 2026-12-26 批次 159 复核

**compute/model-specs/volcengine.json** 方舟按量模型列表给出精确日期调用名，保留本仓共享键。报价按具体模型和生成条件独立查询。 [ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、[ark-video-bill-v159](../SOURCES.md#ark-video-bill-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seedance-2.0-mini"} -->
```json
{
  "spec.serviceType": [
    "video_gen"
  ],
  "spec.capabilities": [
    "video_generation",
    "image_to_video",
    "text_to_video",
    "video_editing",
    "video_extension",
    "audio_generation",
    "first_last_frame",
    "fast",
    "cost_effective"
  ],
  "routing.tier": "lightweight",
  "routing.routingPriority": 118,
  "routing.eligibleForAgent": false,
  "routing.reasoning": {
    "supportedModes": [
      "auto"
    ],
    "defaultMode": "auto"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seedance-2.0-mini` | 未声明 / 未声明 | 非计价主数据 | `match.exact.0`→[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、`spec.capabilities.1`→[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)、`spec.capabilities.2`→[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)、`spec.capabilities.6`→[ark-vidref-v151](../SOURCES.md#ark-vidref-v151) | [ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-vidref-v151](../SOURCES.md#ark-vidref-v151)、[volcengine-models](../SOURCES.md#volcengine-models)、[ark-catalog-id-v159](../SOURCES.md#ark-catalog-id-v159)、[ark-video-bill-v159](../SOURCES.md#ark-video-bill-v159) | partial | `81a4c37ace729bfe9d29ff639ebb2ee0793011ca1ff9668a66d262b24a57ed31` |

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
