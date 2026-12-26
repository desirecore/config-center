# wan2.2-t2i-flash：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`wan2.2-t2i-flash`。
- 原始记录日期为 2026-10-03。本次仅复核下列字段，未实测账号。

## 2026-12-26 复核

图像生成模型，北京按量原价每张 0.14 元。未核对所有可选尺寸、任务路径和账号权限。 [ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226)

## 适用接入面

- [compute/providers/dashscope.json](../access/providers--dashscope.md)
- [compute/model-specs/qwen.json](../access/model-specs--qwen.md)

## 批次 161 客户端接入

原厂的图像能力与计价已分别记录。当前旧版客户端缺少此直连接入的图像适配器，因此从默认用途候选及同入口的旧图像回退中排除。

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/dashscope.json

[查看配置](../../../../../compute/providers/dashscope.json) · [接入面说明](../access/providers--dashscope.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/dashscope.json","id":"wan2.2-t2i-flash"} -->
```json
{
  "serviceType": [],
  "capabilities": [
    "image_generation",
    "chinese_optimized",
    "fast"
  ],
  "extra.verified": false
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/dashscope.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan2.2-t2i-flash` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226)、`capabilities.0`→[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226) | partial | `a1b936d49b0008283dd740627d82c2feef95d08285884a1e8d87bc9cb3f9704e` |

### compute/model-specs/qwen.json

[查看配置](../../../../../compute/model-specs/qwen.json) · [接入面说明](../access/model-specs--qwen.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/qwen.json","id":"wan2.2-t2i-flash"} -->
```json
{
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "chinese_optimized",
    "fast"
  ]
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/qwen.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `wan2.2-t2i-flash` | 未声明 / 未声明 | 非计价主数据 | `id`→[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226)、`spec.serviceType`→[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226) | [qwen-pricing](../SOURCES.md#qwen-pricing)、[ali-wan2-2-t2i-flash-20261226](../SOURCES.md#ali-wan2-2-t2i-flash-20261226) | partial | `c3ba4340289f405fa6c99db558e666a42a722fcdc5af505c7adc9a82e6a33070` |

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
