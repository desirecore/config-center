# claude-sonnet：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 本仓家族键为 `claude-sonnet`，请求使用渠道支持的具体版本。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 155 核查

**共享规格**　Sonnet 是官方系列，claude-sonnet 是本仓家族键。现行带版本成员支持 Messages 文本对话，仅核对本地 chat 分类。未证明家族键可直接请求，不从单一版本推断统一参数或退役日期。 [a-family-lines-v155](../SOURCES.md#a-family-lines-v155)、[a-family-overview-v155](../SOURCES.md#a-family-overview-v155)、[a-family-chat-v155](../SOURCES.md#a-family-chat-v155)、[a-code-models-v151](../SOURCES.md#a-code-models-v151)、[a-retirement-v151](../SOURCES.md#a-retirement-v151)

## 2026-12-26 批次 154 核查

**共享规格**　Claude Code 的 sonnet 别名在 Anthropic API 默认映射到 5.6，受网关和组织设置影响。本仓 claude-sonnet 仅作系列匹配，不套用 5.6 限制或 4.5 退役日期。 [a-code-models-v151](../SOURCES.md#a-code-models-v151) [a-overview-v151](../SOURCES.md#a-overview-v151) [a-retirement-v151](../SOURCES.md#a-retirement-v151) [claude-retrieve-v152](../SOURCES.md#claude-retrieve-v152)

## 2026-12-26 批次 152 核查

**共享规格**　官方 SDK 将 Sonnet 作为系列，窗口、输出及思考能力按具体模型返回。未取得账号级响应。保留本地家族键与对话分类，撤掉旧的 1000000 窗口、128000 输出和跨代能力继承。 [claude-line-v152](../SOURCES.md#claude-line-v152) [claude-id-v152](../SOURCES.md#claude-id-v152) [claude-info-v152](../SOURCES.md#claude-info-v152) [claude-retrieve-v152](../SOURCES.md#claude-retrieve-v152) [claude-catalog-v152](../SOURCES.md#claude-catalog-v152)

## 2026-12-26 批次 151 核查

**共享规格**　Sonnet 仅用于该家族的本地兜底匹配，官方型号页按具体代际列出限制。Claude Code 的动态别名会滚动升级，不能据此为此短名确认统一的窗口、输出或推理合同。 [a-overview-v151](../SOURCES.md#a-overview-v151) [a-code-models-v151](../SOURCES.md#a-code-models-v151)

## 适用接入面

- [compute/model-specs/anthropic.json](../access/model-specs--anthropic.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/anthropic.json

[查看配置](../../../../../compute/model-specs/anthropic.json) · [接入面说明](../access/model-specs--anthropic.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/anthropic.json","id":"claude-sonnet"} -->
```json
{
  "family": "claude-sonnet",
  "spec": {
    "capabilities": [
      "chat"
    ],
    "serviceType": [
      "chat"
    ],
    "description": "Claude Sonnet 家族匹配项。上下文、输出和可用能力以实际版本为准。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/anthropic.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `claude-sonnet` | 未声明 / 未声明 | 非计价主数据 | `spec.serviceType.0`→[a-family-chat-v155](../SOURCES.md#a-family-chat-v155)、`spec.capabilities.0`→[a-family-overview-v155](../SOURCES.md#a-family-overview-v155) | [claude-models](../SOURCES.md#claude-models)、[a-overview-v151](../SOURCES.md#a-overview-v151)、[a-code-models-v151](../SOURCES.md#a-code-models-v151)、[claude-line-v152](../SOURCES.md#claude-line-v152)、[claude-id-v152](../SOURCES.md#claude-id-v152)、[claude-info-v152](../SOURCES.md#claude-info-v152)、[claude-retrieve-v152](../SOURCES.md#claude-retrieve-v152)、[claude-catalog-v152](../SOURCES.md#claude-catalog-v152)、[a-retirement-v151](../SOURCES.md#a-retirement-v151)、[a-family-lines-v155](../SOURCES.md#a-family-lines-v155)、[a-family-overview-v155](../SOURCES.md#a-family-overview-v155)、[a-family-chat-v155](../SOURCES.md#a-family-chat-v155)、[a-family-v159](../SOURCES.md#a-family-v159) | partial | `394bb99a9e0a4fa025dcc7bc5950d16709b166be0e22df3877d95f013a3cac59` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/model-specs/anthropic.json`。官方型号目录按家族呈现多个现行版本。本地无版本键用于归类，具体请求用所选版本的原厂 ID。 [a-family-v159](../SOURCES.md#a-family-v159) · [a-family-lines-v155](../SOURCES.md#a-family-lines-v155)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "anthropic",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
