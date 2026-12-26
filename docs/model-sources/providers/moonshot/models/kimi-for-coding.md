# kimi-for-coding：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kimi-for-coding`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/coding-plans/moonshot-coding.json](../access/coding-plans--moonshot-coding.md)

## 2026-12-26 批次 151 复核

**套餐**　Kimi Code 当前将此滚动 ID 映射到 K2.8 Preview。最大窗口 1048576，支持图像和视频。推理支持 low、high、max，默认 max，none 请求可关闭思考。套餐未列独立输出上限，撤去 32768，保留动态绑定。 [kimi-code-current-v151](../SOURCES.md#kimi-code-current-v151)

## 批次 157 复核

**`compute/coding-plans/moonshot-coding.json`** 在订阅文档核对短请求名及账户档位。额度、模式与原厂 API 计价分开，订阅未公布的独立输出限制按原边界。 [km-code-v157](../SOURCES.md#km-code-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/moonshot-coding.json

[查看配置](../../../../../compute/coding-plans/moonshot-coding.json) · [接入面说明](../access/coding-plans--moonshot-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/moonshot-coding.json","id":"kimi-for-coding"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "Kimi Code 套餐当前的 K2.8 Preview，最多 1048576 上下文，支持图像、视频与推理强度选择。",
  "contextWindow": 1048576,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use",
    "agent",
    "long_context",
    "vision",
    "video_understanding"
  ],
  "source": "preset",
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "none",
        "low",
        "high",
        "max"
      ],
      "defaultEffort": "max"
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/moonshot-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `kimi-for-coding` | 1048576 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[km-code-v157](../SOURCES.md#km-code-v157)、`contextWindow`→[kimi-code-current-v151](../SOURCES.md#kimi-code-current-v151)、`extra.reasoning`→[kimi-code-current-v151](../SOURCES.md#kimi-code-current-v151) | [kimi-k3](../SOURCES.md#kimi-k3)、[kimi-code-current-v151](../SOURCES.md#kimi-code-current-v151)、[km-code-v157](../SOURCES.md#km-code-v157) | partial | `a3531fb137528cde9ff62efa04159c02546e95b39c51b8a54a0728fec79dba78` |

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
  "supplier": "moonshot",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
