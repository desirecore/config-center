# BAAI/bge-m3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`BAAI/bge-m3`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/siliconflow.json](../access/providers--siliconflow.md)

## 2026-12-26 批次 151 复核

**接入**　国内公开目录将此非 Pro 型号列为免费。不得套用到 Pro 版本。现有 8192 输入预算未取得平台明文限制，0 输出表示向量服务不生成文本。 [sf-price-v151](../SOURCES.md#sf-price-v151) [sf-live-v151](../SOURCES.md#sf-live-v151)

## 批次 158 复核

**`compute/providers/siliconflow.json`** 国内非 Pro 详情页确认单条 8192 token 和免费输入计费项。输出是嵌入向量，移除虚假的零价文本输出和零输出上限占位。 [sf-m3-catalog-v158](../SOURCES.md#sf-m3-catalog-v158)、[sf-price-v151](../SOURCES.md#sf-price-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/siliconflow.json

[查看配置](../../../../../compute/providers/siliconflow.json) · [接入面说明](../access/providers--siliconflow.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/siliconflow.json","id":"BAAI/bge-m3"} -->
```json
{
  "serviceType": [
    "embedding"
  ],
  "description": "国内非 Pro 的多语言文本嵌入。单条输入最多 8192 token，输入计费项免费。",
  "contextWindow": 8192,
  "capabilities": [
    "text_embedding",
    "multilingual"
  ],
  "inputPrice": 0,
  "extra": {}
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/siliconflow.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `BAAI/bge-m3` | 8192 / 未声明 | CNY：0 / 未声明 | `modelName`→[sf-price-v151](../SOURCES.md#sf-price-v151)、`inputPrice`→[sf-m3-catalog-v158](../SOURCES.md#sf-m3-catalog-v158)、`contextWindow`→[sf-m3-catalog-v158](../SOURCES.md#sf-m3-catalog-v158) | [siliconflow](../SOURCES.md#siliconflow)、[sf-price-v151](../SOURCES.md#sf-price-v151)、[sf-live-v151](../SOURCES.md#sf-live-v151)、[sf-m3-catalog-v158](../SOURCES.md#sf-m3-catalog-v158) | partial | `150dc7efa0d5d1a451209f5730ffb3bcb9ad9f41f0db22ba977e067560b8019c` |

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
  "supplier": "siliconflow",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
