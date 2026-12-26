# hy4-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`hy4-preview`。
- 核验日期：2026-10-03；本轮重新读取官网，逐接入面只确认下表列出的字段；其余仍待核实。

## 适用接入面

- [compute/model-specs/tencent.json](../access/model-specs--tencent.md)

## 2026-12-26 批次 158 复核

**compute/model-specs/tencent.json** 个人 Token Plan 公告确认该旧名于 2026-12-07 下线，已无现行直接绑定。共享规格标为历史识别，移除不宜用于当前请求的窗口，保留精确历史别名。 [tx-preview-plan-sunset-v157](../SOURCES.md#tx-preview-plan-sunset-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/tencent.json

[查看配置](../../../../../compute/model-specs/tencent.json) · [接入面说明](../access/model-specs--tencent.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/tencent.json","id":"hy4-preview"} -->
```json
{
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use",
    "agent",
    "long_context"
  ],
  "spec.releasedAt": "2026-08-28"
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/tencent.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `hy4-preview` | 未声明 / 未声明 | 非计价主数据 | `spec.releasedAt`→[tencent](../SOURCES.md#tencent) | [tencent](../SOURCES.md#tencent)、[tx-preview-plan-sunset-v157](../SOURCES.md#tx-preview-plan-sunset-v157) | historical | `c618c1b60992910e1c010822bc4b46cec0705cfca41751b610c412b50fa8bb9a` |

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
