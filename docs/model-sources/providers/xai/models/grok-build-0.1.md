# grok-build-0.1：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`grok-build-0.1`。
- 原记录日期 2026-10-03。2026-12-26 仅复核预置退役范围。

## 历史接入面

- [原预置 compute/providers/xai.json](../access/providers--xai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/xai.json

[查看配置](../../../../../compute/providers/xai.json) · [接入面说明](../access/providers--xai.md)

[官方公告](../SOURCES.md#xai-release-20261226) 确认 2026-11-19 停服。2026-12-26 移除直连预置并登记原 ID，原条目为接入面独有，未关联共享规格。

下方保留原预置参数、核验状态和指纹，供历史核查。

<!-- historical-details: {"config":"compute/providers/xai.json","id":"grok-build-0.1"} -->
```json
{
  "contextWindow": 256000,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "chat",
    "code",
    "agent",
    "tool_use",
    "structured_output"
  ],
  "defaultTemperature": 1,
  "defaultTopP": 1,
  "inputPrice": 1,
  "outputPrice": 2,
  "extra.cachedInputPrice": 0.2
}
```
<!-- historical-details:end -->

<!-- historical-config: compute/providers/xai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `grok-build-0.1` | 256000 / 未声明 | USD：1 / 2 | `modelName`→[xai](../SOURCES.md#xai) | [xai](../SOURCES.md#xai) | partial | `3a28f38bc86c8f91091c92e616466f353a21fa64dd088e60ce2261ea9011f75c` |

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
  "supplier": "xai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
