# 腾讯云 TokenHub（按量）

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

2026-12-26 核对 [配置](../../../../../compute/providers/tencent-tokenhub.json)。广州在线推理按量 API。费率按人民币刊例价写入，每百万 token 计价。临时优惠仅作备注。[tx-migration-20261226](../SOURCES.md#tx-migration-20261226) · [tx-price-20261226](../SOURCES.md#tx-price-20261226)

- 提供方 ID 为 `provider-tencent-tokenhub-001`，协议为 `openai-completions`。
- 接入地址为 `https://tokenhub.tencentmaas.com/v1`。
- 独立密钥引用，默认未启用。用户需主动配置，不从旧地址或其他套餐复制凭据。

在 V2 metadata 声明使用 system 角色、支持 reasoning_effort 和历史 reasoning_content 回填。客户端是否采用这些声明取决于版本。

<!-- source-config: compute/providers/tencent-tokenhub.json -->
<!-- source-config-fingerprint: a6758115299cb9d8d0aae6af1dc871f9ddb1d5b5c9a54657ae14af371a098d54 -->

## 关联模型

- [`hy4`](../models/hy4.md)
- [`hy4-flash`](../models/hy4-flash.md)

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
