# deepseek-v3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v3`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/coding-plans/infini-coding.json](../access/coding-plans--infini-coding.md)

## 2026-12-26 批次 151 复核

**套餐接入**  公开 GenStudio 接入指南只确认普通 /maas/v1，未证实旧 Coding Plan 的 deepseek-v3、128000 窗口或 8192 输出。 [infini-mod-v151](../SOURCES.md#infini-mod-v151)、[infini-deepseek-v151](../SOURCES.md#infini-deepseek-v151)、[infini-code-v151](../SOURCES.md#infini-code-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/infini-coding.json

[查看配置](../../../../../compute/coding-plans/infini-coding.json) · [接入面说明](../access/coding-plans--infini-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/infini-coding.json","id":"deepseek-v3"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 8192,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/infini-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `deepseek-v3` | 128000 / 8192 | 套餐：未声明 / 未声明 | 待核实 | [infini-mod-v151](../SOURCES.md#infini-mod-v151)、[infini-deepseek-v151](../SOURCES.md#infini-deepseek-v151)、[infini-code-v151](../SOURCES.md#infini-code-v151)、[infini](../SOURCES.md#infini) | pending | `a57f345eac4899609deadff3264d38ed6265392a5f31cf66b88a60c67f5be07b` |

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
  "supplier": "infini",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
