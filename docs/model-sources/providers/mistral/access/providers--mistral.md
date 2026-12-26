# Mistral：mistral 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/mistral.json](../../../../../compute/providers/mistral.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://api.mistral.ai/v1`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/mistral.json -->
<!-- source-config-fingerprint: 608cec9563de6a1c2d11105c695d317683a7fda27e200cffab22d8471d9bfc1a -->

## 2026-12-26 批次 152

原厂 [最新型号表](../SOURCES.md#m-model-index-v152) 明确将 `mistral-large-latest` 列入 Large 4。此浮动名称不继承 Large 3 的退役日期或费率。

## 2026-12-26 批次 155

Codestral 25.08 已弃用，将于 2026-12-31 退役。同步清退 codestral-latest、codestral-2508 和 codestral-25-08。Medium 3.5 的日期另计。 [原厂公告](../SOURCES.md#m-code-v151)

### 本批撤下的原厂预设

- [`codestral-latest`](../models/codestral-latest.md)

## 2026-12-26 批次 160 清退预设

- [`mistral-medium-3-5`](../models/mistral-medium-3-5.md) · 2027-04-30 · [官方依据](../SOURCES.md#mistral-medium-eos-v160)
- [`mistral-medium-latest`](../models/mistral-medium-latest.md) · 2027-04-30 · [官方依据](../SOURCES.md#mistral-medium-eos-v160)

## 关联模型

- [`mistral-large-4`](../models/mistral-large-4.md)

- [`mistral-large-latest`](../models/mistral-large-latest.md)
- [`mistral-small-latest`](../models/mistral-small-latest.md)

## 批次 150 退役提醒

2026-12-26 核对 [Codestral](../SOURCES.md#mistral-codestral-v150) 的 2026-12-31 退役日期和 [Medium 3.5](../SOURCES.md#mistral-medium-v150) 两个 ID 的 2027-04-30 退役日期。原厂未明确具体时刻，保留当期选择，不作 UTC 零点强制阻断。

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "mistral",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
