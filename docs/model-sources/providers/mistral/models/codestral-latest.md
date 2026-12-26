# codestral-latest：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`codestral-latest`。
- 首次记录于 2026-10-03，迁移时未提高核验状态。2026-12-26 的复核仅覆盖下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　Codestral 25.08 的调用别名包括 codestral-latest，支持代码补全，128K 窗口按原表十进制 128000 保留。未核实单次最大输出和温度。 [m-code-v151](../SOURCES.md#m-code-v151)

## 2026-12-26 批次 150 核查

Codestral 25.08 在原厂 API 支持 `codestral-2508`、`codestral-latest`，别名还包括 `codestral-25-08`。官方列出的退役日期为 2026-12-31。本批保留原厂预设及原费用，在接入说明中添加日期提醒。共享规格和独立托管入口不受此日期约束。[mistral-codestral-v150](../SOURCES.md#mistral-codestral-v150)

## 适用接入面

- 历史接入 [compute/providers/mistral.json](../access/providers--mistral.md)
- [compute/model-specs/mistral.json](../access/model-specs--mistral.md)

## 2026-12-26 批次 155

原厂公布的停服日期为 2026-12-31。本仓提前撤下直连预设，保留历史精确匹配。同时清退该入口的 `codestral-2508`、`codestral-25-08`。 [原厂公告](../SOURCES.md#m-code-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/mistral.json

[查看配置](../../../../../compute/providers/mistral.json) · [接入面说明](../access/providers--mistral.md)

撤下前的参数和来源快照仅供历史回查。

<!-- historical-source-details: {"config":"compute/providers/mistral.json","id":"codestral-latest"} -->
```json
{
  "contextWindow": 128000,
  "maxOutputTokens": 32768,
  "serviceType": [
    "chat"
  ],
  "capabilities": [
    "code",
    "fill_in_the_middle"
  ],
  "defaultTemperature": 0.7,
  "defaultTopP": 1,
  "inputPrice": 0.3,
  "outputPrice": 0.9,
  "description": "Mistral 专业代码模型，支持 Fill-in-the-Middle 补全。Mistral API 将于 2026-12-31 退役"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `codestral-latest` | 128000 / 32768 | USD：0.3 / 0.9 | `inputPrice`→[codestral2508](../SOURCES.md#codestral2508)、`outputPrice`→[codestral2508](../SOURCES.md#codestral2508)、`modelName`→[mistral-codestral-v150](../SOURCES.md#mistral-codestral-v150) | [mistral-models](../SOURCES.md#mistral-models)、[codestral2508](../SOURCES.md#codestral2508)、[mistral-codestral-v150](../SOURCES.md#mistral-codestral-v150) | partial | `d5f583e405efef96c53dc55549255ef352173cb077917f1fd37070a937fd89ca` |

### compute/model-specs/mistral.json

[查看配置](../../../../../compute/model-specs/mistral.json) · [接入面说明](../access/model-specs--mistral.md)

现有规格仅用于旧配置匹配，历史上限不代表当前可用性。

<!-- source-details: {"config":"compute/model-specs/mistral.json","id":"codestral-latest"} -->
```json
{
  "match": {
    "exact": [
      "codestral-latest",
      "codestral-2508",
      "codestral-25-08"
    ]
  },
  "spec": {
    "contextWindow": 128000,
    "maxOutputTokens": 32768,
    "capabilities": [
      "code",
      "fill_in_the_middle"
    ],
    "serviceType": [
      "chat"
    ],
    "defaultTemperature": 0.7
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/mistral.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `codestral-latest` | 128000 / 32768 | 非计价主数据 | `id`→[m-code-v151](../SOURCES.md#m-code-v151)、`spec.contextWindow`→[m-code-v151](../SOURCES.md#m-code-v151) | [mistral-models](../SOURCES.md#mistral-models)、[mistral-codestral-v150](../SOURCES.md#mistral-codestral-v150)、[m-code-v151](../SOURCES.md#m-code-v151) | historical | `9f45d7a848bae2c10aab6683f0b707ae12d86347e5b82d6d1eb609cea32cde06` |

## 本轮补充核验

官方Codestral2508页面标准输入0.3美元/百万tokens，输出0.9美元/百万tokens，与latest配置相符；current alias解析及128k精确整数、32768输出尚未取得明文证据。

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
  "supplier": "mistral",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
