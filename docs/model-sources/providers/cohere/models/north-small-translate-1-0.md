# north-small-translate-1-0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`north-small-translate-1-0`。
- 核验日期：2026-10-03；本轮实读原厂型号表与独立说明，规范精确身份；其余未核参数保持边界。

## 2026-12-26 批次 151 核查

**共享规格**　North Small Translate 的原厂模型 ID 为 north-small-translate-1.0。新增精确匹配，目录窗口与最大输出均为 16k，按十进制取 16000。 [c-models-v151](../SOURCES.md#c-models-v151) [c-north-small-v151](../SOURCES.md#c-north-small-v151)

## 适用接入面

- [compute/model-specs/cohere.json](../access/model-specs--cohere.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/cohere.json

[查看配置](../../../../../compute/model-specs/cohere.json) · [接入面说明](../access/model-specs--cohere.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/cohere.json","id":"north-small-translate-1-0"} -->
```json
{
  "spec.serviceType": [
    "chat"
  ],
  "spec.capabilities": [
    "chat",
    "multilingual"
  ],
  "spec.contextWindow": 16000,
  "spec.maxOutputTokens": 16000,
  "spec.description": "Cohere North Small Translate 1.0，原厂模型名 north-small-translate-1.0，面向 50 多种语言的文本翻译",
  "match": {
    "exact": [
      "north-small-translate-1-0",
      "north-small-translate-1.0"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/cohere.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `north-small-translate-1-0` | 16000 / 16000 | 非计价主数据 | `spec.contextWindow`→[c-models-v151](../SOURCES.md#c-models-v151)、`spec.maxOutputTokens`→[c-models-v151](../SOURCES.md#c-models-v151)、`match.exact.1`→[co-small-v159](../SOURCES.md#co-small-v159) | [cohere-models](../SOURCES.md#cohere-models)、[north-translate-doc](../SOURCES.md#north-translate-doc)、[c-models-v151](../SOURCES.md#c-models-v151)、[c-north-small-v151](../SOURCES.md#c-north-small-v151)、[co-models-v159](../SOURCES.md#co-models-v159)、[co-small-v159](../SOURCES.md#co-small-v159) | partial | `29a5bd988c7fdf2eef714c055db07f0ee72c1ede2ff087ef499047297d0af66a` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

## 2026-12-26 批次 159 复核

- `compute/model-specs/cohere.json`。原厂目录确认使用点号的 1.0 请求名，状态为 Live。连字符形式保留为本地兼容键。 [co-models-v159](../SOURCES.md#co-models-v159) · [co-small-v159](../SOURCES.md#co-small-v159)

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


## 本轮身份核验与规格边界

原厂型号表及独立页面Python示例model="north-small-translate-1-0"一致。官网窗口与最大输出均写16k，未取得明文整数，本轮不补猜测值。仅共享规格登记，不上架任何Provider；原生Chat合同、授权账号、价格、采样与reasoning仍需独立核验。
