# Qwen/Qwen3-235B-A22B-Instruct-2507：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`Qwen/Qwen3-235B-A22B-Instruct-2507`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/siliconflow.json](../access/providers--siliconflow.md)

## 2026-12-26 批次 151 复核

**接入**　硅基流动公告列明该精确 ID 于 2026-05-15 下线，清退此入口并加 tombstone。其他平台及原厂同名型号独立处理。 [sf-end-v151](../SOURCES.md#sf-end-v151) [sf-price-v151](../SOURCES.md#sf-price-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/siliconflow.json

[查看配置](../../../../../compute/providers/siliconflow.json) · [接入面说明](../access/providers--siliconflow.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/siliconflow.json","id":"Qwen/Qwen3-235B-A22B-Instruct-2507"} -->
```json
{
  "contextWindow": 262144,
  "maxOutputTokens": 262144,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "multilingual",
    "tool_use",
    "agent",
    "long_context"
  ],
  "defaultTemperature": 0.7,
  "defaultTopP": 0.7,
  "inputPrice": 2.5,
  "outputPrice": 10
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/siliconflow.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `Qwen/Qwen3-235B-A22B-Instruct-2507` | 262144 / 262144 | CNY：2.5 / 10 | 待核实 | [siliconflow](../SOURCES.md#siliconflow) | pending | `1205925ec2b1ad631d02a9b89016dcbbe8e8bd62cf716b370fa8c7889242721d` |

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
  "supplier": "siliconflow",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
