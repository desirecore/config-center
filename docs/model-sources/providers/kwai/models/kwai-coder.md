# kwai-coder：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`kwai-coder`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/coding-plans/kwai-coding.json](../access/coding-plans--kwai-coding.md)

## 2026-12-26 批次 151 复核

**套餐接入**  国内指南确认 wanqing 的 /api/gateway/coding/v1，示例为 kat-coder-air-v1 等，未证实 kwai-coder 别名。活动页 404 不构成退役证明。 [kwai-code-v151](../SOURCES.md#kwai-code-v151)、[kwai-open-v151](../SOURCES.md#kwai-open-v151)、[kwai-plan-v151](../SOURCES.md#kwai-plan-v151)

## 2026-12-26 批次 152 复核

**套餐**　国内模型目录请求返回缺少 Action。万擎要求从实际推理点获取模型 ID，未确认 kwai-coder 的映射。保留兼容键，不使用国际网关的 KAT 名称替换国内请求。 [kwai-public-models-v152](../SOURCES.md#kwai-public-models-v152) [kwai-open-v152](../SOURCES.md#kwai-open-v152) [kwai-code-v152](../SOURCES.md#kwai-code-v152) [kw-launch-v152](../SOURCES.md#kw-launch-v152) [kwai-current-v152](../SOURCES.md#kwai-current-v152)

## 2026-12-26 批次 154 复核

**套餐接入** 国内 OpenCode 示例指定 kat-coder-air-v1。通用指南要求从推理点读取 Model ID，旧套餐目录返回 400 并提示缺少 Action，未取得 kwai-coder 的真实映射。 [kwai-code-v152](../SOURCES.md#kwai-code-v152)、[kwai-open-v152](../SOURCES.md#kwai-open-v152)、[kwai-public-models-v152](../SOURCES.md#kwai-public-models-v152)

## 2026-12-26 批次 155 复核

国内模型列表和价格表确认 KAT-Coder 系列停止服务，包括 Pro V2.5 和 Air V2.5。撤下旧套餐兼容名 kwai-coder，未确认它对应某个固定版本。不迁往海外或普通按量网关。 [kwai-models-v155](../SOURCES.md#kwai-models-v155)、[kwai-pricing-v155](../SOURCES.md#kwai-pricing-v155)、[kwai-contract-v155](../SOURCES.md#kwai-contract-v155)、[kwai-code-v152](../SOURCES.md#kwai-code-v152)、[kwai-current-v152](../SOURCES.md#kwai-current-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/coding-plans/kwai-coding.json

[查看配置](../../../../../compute/coding-plans/kwai-coding.json) · [接入面说明](../access/coding-plans--kwai-coding.md)

原预设的参数和来源指纹保留供历史核对。

<!-- historical-source-details: {"config":"compute/coding-plans/kwai-coding.json","id":"kwai-coder"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "快手万擎套餐兼容标识，实际 Model ID 需在已订阅的推理点确认。",
  "capabilities": [
    "chat",
    "code"
  ],
  "source": "preset"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/kwai-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `kwai-coder` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [kwai-code-v151](../SOURCES.md#kwai-code-v151)、[kwai-open-v151](../SOURCES.md#kwai-open-v151)、[kwai-plan-v151](../SOURCES.md#kwai-plan-v151)、[kwai-current](../SOURCES.md#kwai-current)、[kwai-public-models-v152](../SOURCES.md#kwai-public-models-v152)、[kwai-open-v152](../SOURCES.md#kwai-open-v152)、[kwai-code-v152](../SOURCES.md#kwai-code-v152)、[kw-launch-v152](../SOURCES.md#kw-launch-v152)、[kwai-current-v152](../SOURCES.md#kwai-current-v152) | pending | `cc416897fbff93f15966b386e74c1b6f796bf3499fd69ca2a39955de5d512efc` |

## 恢复前核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "kwai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
