# qwen3-coder：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qwen3-coder`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

代码指南使用 Coder Flash。官方客户端的停用逻辑只识别旧 OAuth 认证方式，不能确证 OpenRouter 免费路由关联的具体版本。将说明改为旧路由兼容名，保留待核。 [v152-ali-qwen-coder](../SOURCES.md#v152-ali-qwen-coder)、[v152-ali-qwen3-coder-flash](../SOURCES.md#v152-ali-qwen3-coder-flash)、[v152-ali-discontinued](../SOURCES.md#v152-ali-discontinued)、[v152-ali-general](../SOURCES.md#v152-ali-general)

## 2026-12-26 首轮核查（批次 151）

本仓短名和免费路由别名无法唯一定位原厂版本。百炼历史列表中的 Plus、Next 和 480B 均不能证明此记录的具体窗口与输出。 [ali-qwen-coder-review-20261226](../SOURCES.md#ali-qwen-coder-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)

## 适用接入面

- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 2026-12-26 批次 154 复核

**共享规格** 旧 OpenRouter 免费路由已撤下。原厂 Plus、Next、480B 和付费路由均不能证明旧免费入口的固定参数。仅保留旧短名和两个免费别名精确匹配，取消家族与未证实参数。 [本仓移除记录](https://github.com/desirecore/config-center/commit/cccf14f72d910f77766d29f7ad0191c984fe6816) [v152-ali-qwen-coder](../SOURCES.md#v152-ali-qwen-coder)、[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"qwen3-coder"} -->
```json
{
  "spec.description": "已移除的 OpenRouter 免费路由及本地别名，仅作旧配置匹配。付费路由和原厂版本单独核对。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qwen3-coder` | 未声明 / 未声明 | 非计价主数据 | 仅保留历史匹配 | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-qwen-coder-review-20261226](../SOURCES.md#ali-qwen-coder-review-20261226)、[ali-newly-released-models-review-20261226](../SOURCES.md#ali-newly-released-models-review-20261226)、[v152-ali-qwen-coder](../SOURCES.md#v152-ali-qwen-coder)、[v152-ali-qwen3-coder-flash](../SOURCES.md#v152-ali-qwen3-coder-flash)、[v152-ali-discontinued](../SOURCES.md#v152-ali-discontinued)、[v152-ali-general](../SOURCES.md#v152-ali-general)、[v152-ali-model-depreciation](../SOURCES.md#v152-ali-model-depreciation) | historical | `631702953c3af74f897f3309712c823e0a66ad5c4bcd1b7fa2706530c0e04abf` |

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
  "supplier": "alibaba",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
