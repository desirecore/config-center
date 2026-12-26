# hy3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hy3`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 151 复核

**共享规格**  核实型号、7 月 6 日上线及推理能力。官方限制为 256k 窗口、192k 输入、128k 输出，精确整数及默认温度待核。12 月 30 日起 TokenHub 将有条件转发到 hy4-flash。 [temodels-v151](../SOURCES.md#temodels-v151)、[tereleases-v151](../SOURCES.md#tereleases-v151)、[te3ret-v151](../SOURCES.md#te3ret-v151)

## 2026-12-26 批次 159 复核

**compute/model-specs/tencent.json** 官方公告北京时间 2026-12-30 零点服务退场，满足条件的用户按 hy4-flash 转发；本目录无现行接入。保留精确历史识别和条件转发，移除未证实的旧预算、温度及家族回退。 [tx-hy3-retire-v159](../SOURCES.md#tx-hy3-retire-v159)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hy3"} -->
```json
{
  "spec": {
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "tool_use",
      "agent"
    ],
    "serviceType": [
      "chat",
      "reasoning"
    ],
    "supportsReasoning": true,
    "description": "腾讯混元 Hy3，TokenHub 公告于北京时间 2026-12-30 零点下线，符合条件的请求将转发至 hy4-flash",
    "releasedAt": "2026-07-06"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy3` | 未声明 / 未声明 | 非计价主数据 | `id`→[temodels-v151](../SOURCES.md#temodels-v151)、`spec.supportsReasoning`→[temodels-v151](../SOURCES.md#temodels-v151)、`spec.releasedAt`→[tereleases-v151](../SOURCES.md#tereleases-v151) | [temodels-v151](../SOURCES.md#temodels-v151)、[tereleases-v151](../SOURCES.md#tereleases-v151)、[te3ret-v151](../SOURCES.md#te3ret-v151)、[tencent](../SOURCES.md#tencent)、[tx-hy3-retire-v159](../SOURCES.md#tx-hy3-retire-v159) | historical | `f94764d35c17cac2e9116c14153a6353363de6aa7b9dc6b12b89a896b10462d8` |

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
