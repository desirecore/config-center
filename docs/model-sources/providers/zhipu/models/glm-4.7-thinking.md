# glm-4.7-thinking：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`glm-4.7-thinking`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

ZCode 完整名称规范表包含 GLM-4.7，但没有独立 thinking 后缀。原厂按轮思考由调用参数控制，目录需鉴权。保留兼容键，不从基础版推定独立规格。 [v152-glm-official](../SOURCES.md#v152-glm-official)、[v152-glm-mode](../SOURCES.md#v152-glm-mode)、[v152-glm-feedback](../SOURCES.md#v152-glm-feedback)、[v152-z-api-list](../SOURCES.md#v152-z-api-list)

## 2026-12-26 首轮核查（批次 151）

GLM-4.7 的思考模式不证明存在带 thinking 后缀的独立 ID。型号页与 API 枚举未列该标识，保留待核。 [zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)

## 适用接入面

- [compute/model-specs/zhipu.json](../access/model-specs--zhipu.md)

## 2026-12-26 批次 154 复核

**共享规格** 旧供应商已撤下此标识。原厂将思考作为 GLM-4.7 的按轮选项，未证实带 thinking 后缀的独立模型。保留旧配置精确匹配，去掉借用参数。 [本仓移除记录](https://github.com/desirecore/config-center/commit/92e0d4651a9f7ce61208e342e1f3ac88e2c7e3e0) [v152-glm-mode](../SOURCES.md#v152-glm-mode)、[v152-glm-feedback](../SOURCES.md#v152-glm-feedback)、[v152-glm-builtin](../SOURCES.md#v152-glm-builtin)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/zhipu.json

[查看配置](../../../../../compute/model-specs/zhipu.json) · [接入面说明](../access/model-specs--zhipu.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/zhipu.json","id":"glm-4.7-thinking"} -->
```json
{
  "spec.description": "旧智谱思考模式兼容标识。现有 GLM-4.7 通过请求参数控制思考。"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/zhipu.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `glm-4.7-thinking` | 未声明 / 未声明 | 非计价主数据 | 仅保留历史匹配 | [glm53](../SOURCES.md#glm53)、[zhipu-glm-4-7-review-20261226](../SOURCES.md#zhipu-glm-4-7-review-20261226)、[zhipu-current-api-review-20261226](../SOURCES.md#zhipu-current-api-review-20261226)、[v152-glm-official](../SOURCES.md#v152-glm-official)、[v152-glm-mode](../SOURCES.md#v152-glm-mode)、[v152-glm-feedback](../SOURCES.md#v152-glm-feedback)、[v152-z-api-list](../SOURCES.md#v152-z-api-list)、[v152-glm-builtin](../SOURCES.md#v152-glm-builtin) | historical | `176762fdc5f8066370577a1a86214bbcff6690cb09530453af8299dc89f2771a` |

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
  "supplier": "zhipu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
