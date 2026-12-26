# qianfan-code-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`qianfan-code-latest`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 字段复核

调用名指向订阅管理中选择的模型，切换后约一分钟生效。保留动态绑定，不固化底层型号和费率。套餐已停售，存量账户有效期内可用。 [bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226)

## 2026-12-26 批次 153

[旧套餐指南](../SOURCES.md#v152-bd-oldplan)仍指定该控制台选型名称，现为本仓旧套餐唯一预设。固定接入回退到此名称时，请核对订阅管理中的实际选项。不同选项的底模、限制和抵扣可能不同。

## 适用接入面

- [compute/coding-plans/baidu-coding.json](../access/coding-plans--baidu-coding.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/baidu-coding.json

[查看配置](../../../../../compute/coding-plans/baidu-coding.json) · [接入面说明](../access/coding-plans--baidu-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/baidu-coding.json","id":"qianfan-code-latest"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code"
  ],
  "description": "使用千帆控制台订阅管理中选择的模型，切换后约一分钟生效",
  "displayName": "千帆 Coding Plan（控制台选型）"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/baidu-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `qianfan-code-latest` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、`serviceType`→[bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226) | [baidu-plan](../SOURCES.md#baidu-plan)、[bd-plan-review-20261226](../SOURCES.md#bd-plan-review-20261226)、[bd-stop-plan-review-20261226](../SOURCES.md#bd-stop-plan-review-20261226) | partial | `84d32fbc3919037a935e9f0808d1a03ed43e6275c916ae6c45080628b9824fd0` |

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
  "supplier": "baidu",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
