# gpt-4o-realtime：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-4o-realtime`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 154 核查

**共享规格**　无后缀 ID 的原厂退役日期为 2027-01-20，本仓已从原厂入口撤下此 ID 并登记 tombstone，当前没有其他接入引用该规格。本批取消家族匹配，仅作为历史精确标识保留，未将计划日期提前判作上游停服。Realtime 指南和现行价目未列该 ID 的硬限制，不使用 Preview 或新系列参数。 [o-rt-deprecation-v152](../SOURCES.md#o-rt-deprecation-v152) [o-realtime-contract-v154](../SOURCES.md#o-realtime-contract-v154) [o-pricing-v151](../SOURCES.md#o-pricing-v151) [o-rt-types-v152](../SOURCES.md#o-rt-types-v152)

## 2026-12-26 批次 152 核查

**共享规格**　官方停服表确认无后缀 ID 于 2027-01-20 关闭。SDK 仅列 Preview 系列的具体类型，原厂无后缀型号页 404、接口需认证，撤去借自预览版的 32000 窗口、4096 输出和采样默认值。 [o-rt-deprecation-v152](../SOURCES.md#o-rt-deprecation-v152) [o-rt-types-v152](../SOURCES.md#o-rt-types-v152) [o-rt-page-v152](../SOURCES.md#o-rt-page-v152) [o-rt-api-v152](../SOURCES.md#o-rt-api-v152)

## 2026-12-26 批次 151 核查

**共享规格**　停服表列明旧 ID 于 2027-01-20 关闭。独立规格地址返回 404，未能确认原有窗口、采样、输出限制，不将 Preview 规格当作无后缀版本的证据。 [o-deprecations-v151](../SOURCES.md#o-deprecations-v151) [o-gpt-4o-realtime-v151](../SOURCES.md#o-gpt-4o-realtime-v151)

## 适用接入面

- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-4o-realtime"} -->
```json
{
  "displayName": "GPT-4o Realtime",
  "match": {
    "exact": [
      "gpt-4o-realtime"
    ]
  },
  "spec": {
    "capabilities": [
      "realtime"
    ],
    "serviceType": [
      "omni"
    ],
    "description": "GPT-4o Realtime 旧标识，原厂公告 2027-01-20 停服。独立窗口与输出未公布，不继承 Preview 的数值。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-4o-realtime` | 未声明 / 未声明 | 非计价主数据 | `id`→[o-rt-deprecation-v152](../SOURCES.md#o-rt-deprecation-v152) | [openai-models](../SOURCES.md#openai-models)、[o-deprecations-v151](../SOURCES.md#o-deprecations-v151)、[o-gpt-4o-realtime-v151](../SOURCES.md#o-gpt-4o-realtime-v151)、[o-rt-deprecation-v152](../SOURCES.md#o-rt-deprecation-v152)、[o-rt-types-v152](../SOURCES.md#o-rt-types-v152)、[o-rt-page-v152](../SOURCES.md#o-rt-page-v152)、[o-rt-api-v152](../SOURCES.md#o-rt-api-v152)、[o-realtime-contract-v154](../SOURCES.md#o-realtime-contract-v154)、[o-pricing-v151](../SOURCES.md#o-pricing-v151) | historical | `ef9e3e603baf6d2af141644b6e422b112b257e5190cdc13bef94b0d5a47f2bdc` |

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
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
