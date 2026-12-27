# 阿里云百炼 · 决策（北京体验） · 独立 API 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

[查看配置 compute/providers/bailian-decision.json](../../../../../compute/providers/bailian-decision.json)

## 2026-12-28 批次 167 文本决策

默认端点为 `https://trial.cn-beijing.maas.aliyuncs.com/compatible-mode/v1`，协议为 `system-one`，按人民币计价。默认使用北京体验域名。生产环境请替换为 https://{WorkspaceId}.cn-beijing.maas.aliyuncs.com/compatible-mode/v1，使用所属业务空间的 API Key。原 DashScope 连接和凭据不变。

独立连接默认关闭，使用专属密钥引用。最低客户端暂按当前预览版 `10.0.234` 登记。发布前须复核实际包含适配器的发布版本及产物。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。

仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。 [bailian-decision-api](../SOURCES.md#bailian-decision-api) [bailian-decision-price](../SOURCES.md#bailian-decision-price) [bailian-decision-regions](../SOURCES.md#bailian-decision-regions)

<!-- source-config: compute/providers/bailian-decision.json -->
<!-- source-config-fingerprint: 0c0bf851b069a7ed0f52082362fc43384fbc8d47afb4cee6f78eb80da7af4175 -->

## 关联模型

- [`decision-model`](../models/decision-model.md)

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "alibaba",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
