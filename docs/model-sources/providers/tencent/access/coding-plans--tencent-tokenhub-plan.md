# 腾讯云 TokenHub 通用 Token Plan（个人版）

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

2026-12-26 核对 [配置](../../../../../compute/coding-plans/tencent-tokenhub-plan.json)。面向通用 Token Plan 个人版，四档均包含下列型号。实际套餐范围由账号决定，Hy 专属套餐不含 Auto。套餐扣减不沿用按量价格。[tx-plan-20261226](../SOURCES.md#tx-plan-20261226)

- 提供方 ID 为 `provider-tencent-tokenhub-plan-001`，协议为 `openai-completions`。
- 接入地址为 `https://tokenhub.tencentmaas.com/plan/v3`。
- 独立密钥引用，默认未启用。用户需主动配置，不从旧地址或其他套餐复制凭据。

Auto 继续动态选择，不绑定共享规格。套餐沿用平台公布的 Hy 型号输入输出预算，具体额度、思考回放及工具调用仍需实测。

<!-- source-config: compute/coding-plans/tencent-tokenhub-plan.json -->
<!-- source-config-fingerprint: 944c87d2386abec86a8e7bdade37848e0042c107db69e3c59b5d73679ee18d03 -->

## 关联模型

- [`tc-code-latest`](../models/tc-code-latest.md)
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
