# gpt-5.6-terra-pro：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gpt-5.6-terra-pro`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 152 核查

**共享规格**　OpenRouter 的 openai/gpt-5.6-terra-pro 四路均列 1050000 窗口、922000 独立输入、128000 输出并接受推理参数。原厂以基础 ID 配合 Pro 模式调用，地域和账号政策另核。 [or-56-terra-pro-v152](../SOURCES.md#or-56-terra-pro-v152) [o-56-mode-v152](../SOURCES.md#o-56-mode-v152) [o-56-regions-v152](../SOURCES.md#o-56-regions-v152)

四条路由为 OpenAI Flex、Azure、OpenAI 和 OpenAI Fast。V2 单独保留最大输入，完整托管 ID 仅作精确匹配，不创建原厂接入。原厂 Responses 需使用 `gpt-5.6-terra` 和 `reasoning.mode=pro`。在原厂数据驻留表中，该基础型号列于美国和欧洲的区域处理清单。阿联酋的 GPT-5.6 例外仅列 Luna。该表不保证特定区域支持 Pro，也不证明 OpenRouter 的实际处理地点。

## 2026-12-26 批次 151 核查

**共享规格**　原厂说明 Pro 是支持型号上的 reasoning.mode，独立 Pro ID 页返回 404。保留精确平台历史标识作为兼容预算，无法把基础型号的窗口、输出、可用性直接认定为该标识的合同。 [o-56pro-v151](../SOURCES.md#o-56pro-v151) [o-56-v151](../SOURCES.md#o-56-v151) [o-gpt-5-6-terra-pro-v151](../SOURCES.md#o-gpt-5-6-terra-pro-v151)

## 适用接入面

- [compute/model-specs/openai.json](../access/model-specs--openai.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/openai.json

[查看配置](../../../../../compute/model-specs/openai.json) · [接入面说明](../access/model-specs--openai.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/openai.json","id":"gpt-5.6-terra-pro"} -->
```json
{
  "displayName": "GPT-5.6 Terra Pro",
  "family": "gpt-5.6-terra-pro",
  "match": {
    "exact": [
      "gpt-5.6-terra-pro",
      "openai/gpt-5.6-terra-pro"
    ]
  },
  "spec": {
    "contextWindow": 1050000,
    "maxOutputTokens": 128000,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "long_context",
      "tool_use",
      "agent"
    ],
    "serviceType": [
      "chat"
    ],
    "supportsReasoning": true,
    "description": "GPT-5.6 Terra Pro 是 OpenRouter 的 Pro 模式托管标识，窗口和输出仅适用于该平台。原厂 Responses 使用基础 ID 配合 reasoning.mode。",
    "releasedAt": "2026-07-09"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/openai.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gpt-5.6-terra-pro` | 1050000 / 128000 | 非计价主数据 | `spec.contextWindow`→[or-56-terra-pro-v152](../SOURCES.md#or-56-terra-pro-v152)、`spec.maxOutputTokens`→[or-56-terra-pro-v152](../SOURCES.md#or-56-terra-pro-v152)、`spec.supportsReasoning`→[or-56-terra-pro-v152](../SOURCES.md#or-56-terra-pro-v152)、`match.exact.1`→[or56terra-v159](../SOURCES.md#or56terra-v159) | [openai-models](../SOURCES.md#openai-models)、[o-56pro-v151](../SOURCES.md#o-56pro-v151)、[o-56-v151](../SOURCES.md#o-56-v151)、[o-gpt-5-6-terra-pro-v151](../SOURCES.md#o-gpt-5-6-terra-pro-v151)、[or-56-terra-pro-v152](../SOURCES.md#or-56-terra-pro-v152)、[o-56-mode-v152](../SOURCES.md#o-56-mode-v152)、[o-56-regions-v152](../SOURCES.md#o-56-regions-v152)、[or56terra-v159](../SOURCES.md#or56terra-v159) | partial | `8d569a943ef3a0451fd68b30cb0b35250ebf685d0a51c57e24472dd8c091f2f8` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/model-specs/openai.json`。OpenRouter 路由端点文件确认带 openai/ 前缀的精确模型名。不带前缀的共享键用于本地匹配。 [or56terra-v159](../SOURCES.md#or56terra-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openai",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
