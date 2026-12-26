# Stability AI：stability 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/stability.json](../../../../../compute/providers/stability.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 保留的历史平台配置

- API 协议：`stability-rest-api`。
- 端点：`https://api.stability.ai/v2beta`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/stability.json -->
<!-- source-config-fingerprint: 1ec54d0e41c9395b96d028c7be80f5234b5219afe4740a185fa5a693609ebd6c -->

## 2026-12-26 批次 151

[官方退役公告](../SOURCES.md#s-retire-v151) 明确 2026-12-10 23:59 EST 后的图像请求均不再成功。本接入只保留旧 ID、协议、地址与凭据引用，清空服务和型号列表，将 stable-diffusion-3.5-large、sd3.5-large、sd3-large 加入 tombstones。原厂 audio 是独立协议，不自动迁移。

## 历史关联模型

- [`stable-diffusion-3.5-large`](../models/stable-diffusion-3.5-large.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "stability",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
