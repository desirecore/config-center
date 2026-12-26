# ark-code-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`ark-code-latest`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)

## 2026-12-26 批次 150 复核

套餐 Auto 可在控制台切换模型，上下文、输出和模态由实际路由决定。未静态绑定特定原厂或费率。

## 2026-12-26 批次 151 复核

**套餐接入**  个人套餐 Auto 的模型由控制台管理，文档不承诺固定窗口、输出或输入模态，保留动态绑定。 [ark-cp-v151](../SOURCES.md#ark-cp-v151)

## 2026-12-26 批次 152 复核

**北京个人套餐**  官方 CLI 区分控制台路由候选与可直调名称。Pi 对 Auto 只写 ID，OpenCode 的示例预算不等于路由上限，维持动态。 [ark-sdk-cli-v152](../SOURCES.md#ark-sdk-cli-v152)、[ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-api-plan-v152](../SOURCES.md#ark-api-plan-v152)

## 2026-12-26 批次 154 复核

**个人套餐** 官方 Pi 示例将 Auto 配在个人套餐的 OpenAI 对话端点，仅确认对话接入。控制台实际选型决定窗口、输出和模态，不固定底模或费率。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"ark-code-latest"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版 Auto，控制台管理路由，实际窗口、输出和模态取决于所选型号。",
  "capabilities": [
    "code",
    "reasoning",
    "chat",
    "tool_use"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `ark-code-latest` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`serviceType.0`→[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、`capabilities.2`→[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152) | [ark-sdk-cli-v152](../SOURCES.md#ark-sdk-cli-v152)、[ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-api-plan-v152](../SOURCES.md#ark-api-plan-v152)、[ark-cp-v151](../SOURCES.md#ark-cp-v151)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `27af0289ea85211c7a5d1be395dc1bf394ad9d92630c096cfc3712fb26550ef1` |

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
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
