# 火山引擎：volcengine-coding 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/coding-plans/volcengine-coding.json](../../../../../compute/coding-plans/volcengine-coding.json)
- 核验日期：2026-10-03。
- 接入类别：`coding-plans`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://ark.cn-beijing.volces.com/api/coding/v3`。
- 计价币种：`套餐`。
- 访问模式：`coding-plan`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/coding-plans/volcengine-coding.json -->
<!-- source-config-fingerprint: 92e4f5b9ebe526c84ba78afa632ba48c0a1046fe58d0d674c56910e4daee4692 -->

## 2026-12-26 个人版复核

[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226)、[ark-cp-eos-20261226](../SOURCES.md#ark-cp-eos-20261226)

保留套餐专属地址，原首选仍为 Seed 2.1 Pro。可指定 Model Name，或显式选择 ark-code-latest 由控制台路由。套餐只应在官方支持的工具与场景中使用，地区和权限以控制台为准。未做付费账号调用。

## 2026-12-26 批次 152 的套餐预算

官方[套餐模型表](../SOURCES.md#ark-cp-v152)公布同名短 ID 的能力与长度。[Pi 手工配置](../SOURCES.md#ark-cp-pi-v152)使用 1024000 和 256000 等整数，[OpenCode 示例](../SOURCES.md#ark-cp-oc-v152)则采用更小的输出预算。除保留原有 2.0 Mini 独立合同外，本批按 Pi 示例和现有值取较小者。可使用的窗口和输出仍受账号、工具与实际路由限制，示例不等于服务端硬上限。

## 2026-12-26 批次 154

个人版保留 Auto 和三个固定短名，撤下八个固定预设。旧选择可能回退至控制台选型。下线表中的原型号列与本仓精简分别核对，未更换凭据、端点或订阅。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-eos-v154](../SOURCES.md#ark-cp-eos-v154)

## 关联模型

- [`ark-code-latest`](../models/ark-code-latest.md)
- [`doubao-seed-2.2-turbo`](../models/doubao-seed-2.2-turbo.md)
- [`glm-5.4`](../models/glm-5.4.md)
- [`deepseek-v4.1-flash-1214`](../models/deepseek-v4.1-flash-1214.md)

## 本批撤下的预设

- [`doubao-seed-2.1-pro`](../models/doubao-seed-2.1-pro.md)
- [`coze-2.2-turbo`](../models/coze-2.2-turbo.md)
- [`kimi-k3.2-flash`](../models/kimi-k3.2-flash.md)
- [`doubao-seed-evolving`](../models/doubao-seed-evolving.md)
- [`doubao-seed-2.1-lite`](../models/doubao-seed-2.1-lite.md)
- [`doubao-seed-2.0-mini`](../models/doubao-seed-2.0-mini.md)
- [`deepseek-v4.1-flash-economy`](../models/deepseek-v4.1-flash-economy.md)
- [`kimi-k3.1-pro`](../models/kimi-k3.1-pro.md)

## 已下线的个人版预设

- [`minimax-m2.5`](../models/minimax-m2.5.md)
- [`kimi-k2.5`](../models/kimi-k2.5.md)
- [`glm-4.7`](../models/glm-4.7.md)
- [`glm-5.1`](../models/glm-5.1.md)
- [`deepseek-v3.2`](../models/deepseek-v3.2.md)
- [`doubao-seed-code`](../models/doubao-seed-code.md)
- [`doubao-seed-2.0-code`](../models/doubao-seed-2.0-code.md)
- [`doubao-seed-2.0-pro`](../models/doubao-seed-2.0-pro.md)
- [`kimi-k2.6`](../models/kimi-k2.6.md)
- [`minimax-m2.7`](../models/minimax-m2.7.md)
- [`doubao-seed-2.1-turbo`](../models/doubao-seed-2.1-turbo.md)
- [`doubao-seed-2.0-lite`](../models/doubao-seed-2.0-lite.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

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
