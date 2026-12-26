# north-mini-code-1-0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`north-mini-code-1-0`。
- 核验日期：2026-10-03；本轮实读原厂型号表与独立说明，规范精确身份；其余未核参数保持边界。

## 2026-12-26 批次 151 核查

**共享规格**　North Mini Code 当前目录给出 north-mini-code-1.0，256k 窗口和 64k 输出按十进制取值。补充点号精确别名，保留本地连字符键及旧短名。 [c-models-v151](../SOURCES.md#c-models-v151) [c-north-mini-v151](../SOURCES.md#c-north-mini-v151)

## 适用接入面

- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"north-mini-code-1-0"} -->
```json
{
  "spec.contextWindow": 256000,
  "spec.maxOutputTokens": 64000,
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "code",
    "tool_use"
  ],
  "spec.description": "Cohere North Mini Code 1.0，原厂模型名 north-mini-code-1.0，短名仅供既有配置匹配",
  "match": {
    "exact": [
      "north-mini-code-1-0",
      "north-mini-code",
      "north-mini-code-1.0"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `north-mini-code-1-0` | 256000 / 64000 | 非计价主数据 | `spec.contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151)、`match.exact.2`→[co-mini-v159](../SOURCES.md#co-mini-v159) | [cohere-models](../SOURCES.md#cohere-models)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-north-mini-v151](../SOURCES.md#c-north-mini-v151)、[co-models-v159](../SOURCES.md#co-models-v159)、[co-mini-v159](../SOURCES.md#co-mini-v159) | partial | `adade23d03439a93c66562198a59621a847ea51ecb40db47d0b13ca3c8545ed0` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/model-specs/cohere.json`。原厂目录确认使用点号的 1.0 请求名，状态为 Live。连字符形式保留为本地兼容键。 [co-models-v159](../SOURCES.md#co-models-v159) · [co-mini-v159](../SOURCES.md#co-mini-v159)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "cohere",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->

## 精确身份与历史简称

官网型号表明确API ID为north-mini-code-1-0，独立产品页标题North Mini Code不能证明north-mini-code是原厂请求别名。旧简称仅在match.exact保留为本仓历史配置兼容，不以官网来源证明；移除north-mini-code*宽匹配，防止未来代际继承该规格。原厂256k/64k简写沿用已有256000/64000但未标为精确字段证明。旧supportsReasoning=true未取得请求合同依据，移除，不以算法推理能力介绍推断可配置thinking。
