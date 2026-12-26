# hy3-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hy3-preview`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  TokenHub 于 2026 年 8 月 31 日下线此预览型号并将后付费请求切至 Hy3。旧套餐仍可能接受转发名，保留历史识别。 [te3preview-v151](../SOURCES.md#te3preview-v151)、[teplan-v151](../SOURCES.md#teplan-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hy3-preview"} -->
```json
{
  "spec": {
    "contextWindow": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "multilingual",
      "tool_use"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 1,
    "supportsReasoning": true,
    "description": "腾讯混元 Hy3 预览版，TokenHub 已于 2026-08-31 下线，旧 ID 可能转发至 Hy3"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy3-preview` | 262144 / 未声明 | 非计价主数据 | `id`→[te3preview-v151](../SOURCES.md#te3preview-v151) | [te3preview-v151](../SOURCES.md#te3preview-v151)、[teplan-v151](../SOURCES.md#teplan-v151)、[tencent](../SOURCES.md#tencent) | historical | `e6df018ef18450d925b6c6941a5a10910a2b8fac18d44ec7492b45ff54ffad47` |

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
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
