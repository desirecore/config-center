# doubao-seed-2.2-turbo 模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

## 2026-12-26 批次 150 复核

个人版套餐列明 1024K 窗口、256K 最大输出，支持文本、图片、视频及音频输入。K 参照同平台 256K 对应 262144 的口径换算。套餐使用独立短名，共享规格只保留精确身份，不继承日期快照、家族参数或自动路由。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 151 复核

**共享规格**  个人套餐确认此短 ID。原厂另有日期版本，型号未唯一锁定，合同限制继续只在套餐内维护。 [ark-cp-v151](../SOURCES.md#ark-cp-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)

## 2026-12-26 批次 152 复核

**共享规格**  个人套餐、Pi 手工配置均列出该短 ID，官方 CLI 要求按入口区分模型版本。只核对套餐身份，不将套餐示例作为跨渠道硬上限。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-sdk-cli-v152](../SOURCES.md#ark-sdk-cli-v152)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

**北京个人套餐**  个人套餐预算取 1024000 / 256000。参考 Pi 与 OpenCode 的同名示例，原有更低值不扩大。字段按官方套餐 K 表与 Pi 同名示例均可支持的预算登记，不声称示例就是上游硬上限。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)

## 2026-12-26 批次 154 复核

**个人套餐** 个人套餐支持文本、图像、视频、音频和长上下文，12 月 23 日公告明确支持工具调用。仅用于本套餐精确短名，预算只保留在接入面。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-release-v154](../SOURCES.md#ark-cp-release-v154)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)

## 字段级来源记录

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-2.2-turbo"} -->
```json
{
  "spec": {
    "description": "豆包 Seed 2.2 Turbo，方舟套餐独立标识，仅用于精确匹配。",
    "capabilities": [
      "chat",
      "vision",
      "video_understanding",
      "audio_understanding",
      "long_context",
      "tool_use"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.2-turbo` | 未声明 / 未声明 | 非计价主数据 | `id`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.0`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.1`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.2`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.3`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.4`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`spec.capabilities.5`→[ark-cp-release-v154](../SOURCES.md#ark-cp-release-v154) | [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-sdk-cli-v152](../SOURCES.md#ark-sdk-cli-v152)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)、[ark-table-v151](../SOURCES.md#ark-table-v151)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-release-v154](../SOURCES.md#ark-cp-release-v154) | partial | `0b9b35fbffc19c8c79f01cdc2bf7a132c8e41901a973ea09f948b782bac6c1bc` |

### compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-2.2-turbo"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版，豆包 Seed 2.2 Turbo，按套餐额度抵扣。",
  "contextWindow": 1024000,
  "maxOutputTokens": 256000,
  "capabilities": [
    "chat",
    "vision",
    "video_understanding",
    "audio_understanding",
    "long_context",
    "tool_use"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-2.2-turbo` | 1024000 / 256000 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`maxOutputTokens`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`contextWindow`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.0`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.1`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.2`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.3`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.4`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`capabilities.5`→[ark-cp-release-v154](../SOURCES.md#ark-cp-release-v154) | [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226)、[ark-cp-release-v154](../SOURCES.md#ark-cp-release-v154) | partial | `a7f6fb379452ec3690bc65aaed2fae2ae42609106c36cfa69f46c30e26465678` |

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
