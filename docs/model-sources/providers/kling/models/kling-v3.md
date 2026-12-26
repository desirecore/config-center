# kling-v3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kling-v3`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/providers/kling.json](../access/providers--kling.md)
- [compute/model-specs/kling.json](../access/model-specs--kling.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  官方视频表确认 ID 和最长 15 秒。旧任务 API 的型号记录保留，客户端未注册视频适配器，仍禁止调用。 [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)、[kling-auth-v151](../SOURCES.md#kling-auth-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/kling.json

[查看配置](../../../../../compute/providers/kling.json) · [接入面说明](../access/providers--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/kling.json","id":"kling-v3"} -->
```json
{
  "serviceType": [
    "video_gen"
  ],
  "capabilities": [
    "video_generation",
    "image_to_video"
  ],
  "description": "可灵 3.0，支持文生视频、图生视频，最长 15 秒",
  "extra": {
    "maxVideoDuration": 15
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v3` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[kling-map-v151](../SOURCES.md#kling-map-v151)、`extra.maxVideoDuration`→[kling-map-v151](../SOURCES.md#kling-map-v151) | [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)、[kling-auth-v151](../SOURCES.md#kling-auth-v151)、[kling](../SOURCES.md#kling) | partial | `689c4bda55656b58792b63dc8dd7091e20a053a51d355ba341ce5b977d25c956` |

### compute/model-specs/kling.json

[查看配置](../../../../../compute/model-specs/kling.json) · [接入面说明](../access/model-specs--kling.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/kling.json","id":"kling-v3"} -->
```json
{
  "spec": {
    "serviceType": [
      "video_gen"
    ],
    "capabilities": [
      "video_generation",
      "image_to_video"
    ],
    "description": "可灵 3.0，支持文生视频、图生视频，最长 15 秒"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/kling.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kling-v3` | 未声明 / 未声明 | 非计价主数据 | `id`→[kling-map-v151](../SOURCES.md#kling-map-v151) | [kling-map-v151](../SOURCES.md#kling-map-v151)、[kling-history-v151](../SOURCES.md#kling-history-v151)、[kling-auth-v151](../SOURCES.md#kling-auth-v151)、[kling](../SOURCES.md#kling) | partial | `6a197f60da70261a1c5f2b380a058f3c1b3f30155b182a42024fad8096eb9f7f` |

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
