# mistral-medium-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mistral-medium-latest`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 150 核查

Medium 3.5 在原厂 API 同时提供 `mistral-medium-3-5`、`mistral-medium-latest`。官方列出的退役日期为 2027-04-30。本批保留原厂预设及原费用，在接入说明中添加日期提醒。共享规格和独立托管入口不受此日期约束。[mistral-medium-v150](../SOURCES.md#mistral-medium-v150)

## 适用接入面

- 历史接入 [compute/providers/mistral.json](../access/providers--mistral.md)

## 2026-12-26 批次 160

预设按停服公告提前撤下。原厂计划日期为 2027-04-30，产品清退日期为 2026-12-26。原始字段、费率与证明记录供历史回查。 [官方依据](../SOURCES.md#mistral-medium-eos-v160)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/mistral.json

[查看配置](../../../../../compute/providers/mistral.json) · [接入面说明](../access/providers--mistral.md)

撤下前参数快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/mistral.json","id":"mistral-medium-latest"} -->
```json
{
  "contextWindow": 256000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context"
  ],
  "inputPrice": 1.5,
  "outputPrice": 7.5,
  "description": "Mistral 前沿多模态模型，面向 Agentic 和 Coding 场景优化，256K 上下文。Mistral API 将于 2027-04-30 退役"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `mistral-medium-latest` | 256000 / 未声明 | USD：1.5 / 7.5 | `inputPrice`→[mistral-medium](../SOURCES.md#mistral-medium)、`outputPrice`→[mistral-medium](../SOURCES.md#mistral-medium)、`modelName`→[mistral-medium-v150](../SOURCES.md#mistral-medium-v150)、`contextWindow`→[mistral-m-medium-v158](../SOURCES.md#mistral-m-medium-v158) | [mistral-medium](../SOURCES.md#mistral-medium)、[mistral-medium-v150](../SOURCES.md#mistral-medium-v150)、[m-med-v151](../SOURCES.md#m-med-v151)、[m-chat-api-v157](../SOURCES.md#m-chat-api-v157)、[mistral-m-medium-v158](../SOURCES.md#mistral-m-medium-v158) | partial | `0241543efc4dc259e197c34eb2be0d338762ab50b86d6c5bca150d9cc74a01c8` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 157 复核

- `compute/providers/mistral.json`。同一 Medium 3.5 卡覆盖 26.04 版本及原厂浮动别名，预计 2027-04-30 退役。移除固定采样值以遵循原厂动态默认。 [m-med-v151](../SOURCES.md#m-med-v151) · [m-chat-api-v157](../SOURCES.md#m-chat-api-v157) · [mistral-medium](../SOURCES.md#mistral-medium)

## 2026-12-26 批次 158 复核

- `compute/providers/mistral.json`。原厂型号卡列出精确请求名及 256K 上下文，采用十进制 256000 的保守接入预算。 [mistral-m-medium-v158](../SOURCES.md#mistral-m-medium-v158)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
