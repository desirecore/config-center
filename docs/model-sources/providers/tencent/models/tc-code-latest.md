# tc-code-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`tc-code-latest`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/coding-plans/tencent-token.json](../access/coding-plans--tencent-token.md)

## 2026-12-26 批次 151 复核

**旧套餐**  腾讯云 OpenClaw 官方示例同时列出旧域名、OpenAI 协议和此 Auto ID。示例上下文与零价占位不代表平台硬限制或免费。 [old-auto-v151](../SOURCES.md#old-auto-v151)、[teprice-v151](../SOURCES.md#teprice-v151)

**TokenHub 套餐**  当前通用个人套餐明确 Auto ID，额度按套餐档位抵扣。实际路由、输入输出限制与工具回放依赖账号。 [teplan-v151](../SOURCES.md#teplan-v151)、[teprice-v151](../SOURCES.md#teprice-v151)

## 2026-12-26 批次 152 复核

**套餐**　旧域名的官方模板给出 Auto 最大输入参考 196608，不能作为总窗口。腾讯云 Octop 对 tc-code-latest 显式处理思考开关。仅核对客户端的推理适配，动态路由没有固定上限。匿名清单返回 401。 [octop-preset-v152](../SOURCES.md#octop-preset-v152) [octop-thinking-v152](../SOURCES.md#octop-thinking-v152) [tx-harness-v152](../SOURCES.md#tx-harness-v152) [thcli-tests-v152](../SOURCES.md#thcli-tests-v152) [th-map-v152](../SOURCES.md#th-map-v152) [tx-legacy-public-models-v152](../SOURCES.md#tx-legacy-public-models-v152)

**套餐**　THCLI 测试确认个人版新域名，但不能把企业版 auto 或旧地址的模板预算用于个人版。腾讯云 Octop 对 tc-code-latest 显式处理思考开关。仅核对客户端的推理适配，动态路由没有固定上限。匿名清单返回 401。 [octop-preset-v152](../SOURCES.md#octop-preset-v152) [octop-thinking-v152](../SOURCES.md#octop-thinking-v152) [tx-harness-v152](../SOURCES.md#tx-harness-v152) [thcli-tests-v152](../SOURCES.md#thcli-tests-v152) [th-map-v152](../SOURCES.md#th-map-v152) [tx-public-models-v152](../SOURCES.md#tx-public-models-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/tencent-token.json

[查看配置](../../../../../compute/coding-plans/tencent-token.json) · [接入面说明](../access/coding-plans--tencent-token.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/tencent-token.json","id":"tc-code-latest"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "腾讯 Token Plan 自动路由模型，后端自动选择最优模型",
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/tencent-token.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `tc-code-latest` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[old-auto-v151](../SOURCES.md#old-auto-v151)、`capabilities.1`→[octop-preset-v152](../SOURCES.md#octop-preset-v152) | [old-auto-v151](../SOURCES.md#old-auto-v151)、[teprice-v151](../SOURCES.md#teprice-v151)、[tencent](../SOURCES.md#tencent)、[tencent-token-plan-doc](../SOURCES.md#tencent-token-plan-doc)、[tokenhub-model-list](../SOURCES.md#tokenhub-model-list)、[octop-preset-v152](../SOURCES.md#octop-preset-v152)、[octop-thinking-v152](../SOURCES.md#octop-thinking-v152)、[tx-harness-v152](../SOURCES.md#tx-harness-v152)、[thcli-tests-v152](../SOURCES.md#thcli-tests-v152)、[th-map-v152](../SOURCES.md#th-map-v152)、[tx-legacy-public-models-v152](../SOURCES.md#tx-legacy-public-models-v152) | partial | `2d1b66426d85dad1936fac50182749e2858aa17d2d7acbb371ebe16ff6e8ce4f` |

- 2026-10-05 工具调用核对：`capabilities` 增加 `tool_use`。Token Plan 文档把 tc-code-latest 列为 Auto 智能路由的 Model ID，套餐适配 Claude Code、OpenCode 等编程工具；TokenHub 模型列表里套餐当前可用型号的能力支持均含 Function Calling。别名本身没有单独的能力表，依据是套餐文档。依据：[tencent-token-plan-doc](../SOURCES.md#tencent-token-plan-doc)、[tokenhub-model-list](../SOURCES.md#tokenhub-model-list)。本次只核对工具调用一项，其余标签仍是本仓产品标签，核验状态不变。

## 2026-12-26 批次 150 的 TokenHub 接入

新接入面向通用 Token Plan 个人版，四档均列出此 ID。平台自动分发，规格上限、费用和具体工具能力随实际所选型号与账号而异。旧套餐记录仅供已有配置继续使用，新入口需要单独配置凭据。

### compute/coding-plans/tencent-tokenhub-plan.json

[查看配置](../../../../../compute/coding-plans/tencent-tokenhub-plan.json) · [接入面说明](../access/coding-plans--tencent-tokenhub-plan.md)

<!-- source-details: {"config":"compute/coding-plans/tencent-tokenhub-plan.json","id":"tc-code-latest"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "腾讯云通用 Token Plan 个人版 Auto，由平台选择模型，实际额度抵扣取决于路由。",
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "tool_use"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/tencent-tokenhub-plan.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `tc-code-latest` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[teplan-v151](../SOURCES.md#teplan-v151)、`capabilities.1`→[octop-preset-v152](../SOURCES.md#octop-preset-v152) | [teplan-v151](../SOURCES.md#teplan-v151)、[teprice-v151](../SOURCES.md#teprice-v151)、[tx-plan-20261226](../SOURCES.md#tx-plan-20261226)、[octop-preset-v152](../SOURCES.md#octop-preset-v152)、[octop-thinking-v152](../SOURCES.md#octop-thinking-v152)、[tx-harness-v152](../SOURCES.md#tx-harness-v152)、[thcli-tests-v152](../SOURCES.md#thcli-tests-v152)、[th-map-v152](../SOURCES.md#th-map-v152)、[tx-public-models-v152](../SOURCES.md#tx-public-models-v152) | partial | `1edcba4d69a5258fac6e75870776783aec87a7f66922119b555dde5587b47797` |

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
