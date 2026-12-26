# hunyuan-2.0-thinking：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hunyuan-2.0-thinking`。
- 核验日期：2026-10-03；本次只迁移记录，没有重新核验或提高状态。

## 适用接入面

- [compute/coding-plans/tencent-token.json](../access/coding-plans--tencent-token.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

## 2026-12-26 移出腾讯预置

6 月 22 日起，个人套餐移除混元 2.0 的 Instruct、Think 和 Hunyuan T1、TurboS 四个旧型号。 旧参数与指纹仅作历史记录。[tx-old-hy-20261226](../SOURCES.md#tx-old-hy-20261226)

### compute/coding-plans/tencent-token.json

[查看配置](../../../../../compute/coding-plans/tencent-token.json) · [接入面说明](../access/coding-plans--tencent-token.md)

历史配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/coding-plans/tencent-token.json","id":"hunyuan-2.0-thinking"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "deep_thinking",
    "long_context"
  ]
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/tencent-token.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hunyuan-2.0-thinking` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [tencent](../SOURCES.md#tencent) | pending | `195b7636baac803bcc8aaadf4ff2ddb6c04ee2d7956e7f1f125de93cb906a26c` |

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
  "supplier": "tencent",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
