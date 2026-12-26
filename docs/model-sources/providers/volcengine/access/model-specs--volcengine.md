# 火山引擎：volcengine 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/model-specs/volcengine.json](../../../../../compute/model-specs/volcengine.json)
- 核验日期：2026-10-03。
- 接入类别：`model-specs`。

## 平台配置快照

这是模型共享规格文件，不声明账号权限、平台计价或服务端点。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/model-specs/volcengine.json -->
<!-- source-config-fingerprint: 55cc9d28b5af742857ebe757debb6522da634d994396dea3e2d38a90f665d81c -->

## 2026-12-26 批次 154

20 条不再有接入的旧短名转为历史精确匹配。保留套餐 Seed 2.2 Turbo 的同名专用规格，补录输入能力和工具支持，未继承日期版的限制。

## 2026-12-27 视频生成

[方舟视频文档](../SOURCES.md#ark-video-v163) 支持四个 2.6、2.5 日期版本。直连视频列表优先列出 2.6 标准和 Flash 版，保留 2.0 精确 ID。选择具体型号时还需确认账号已开通。

## 关联模型

- [`doubao-seedance-2-6-261215`](../models/doubao-seedance-2-6-261215.md)
- [`doubao-seedance-2-6-flash-261215`](../models/doubao-seedance-2-6-flash-261215.md)
- [`doubao-seedance-2-5-260628`](../models/doubao-seedance-2-5-260628.md)
- [`doubao-seedance-2-5-flash-261115`](../models/doubao-seedance-2-5-flash-261115.md)
- [`doubao-seed-2-0-lite-260215`](../models/doubao-seed-2-0-lite-260215.md)
- [`doubao-seed-2-0-mini-260215`](../models/doubao-seed-2-0-mini-260215.md)

- [`doubao-seed-2.2-turbo`](../models/doubao-seed-2.2-turbo.md)
- [`coze-2.2-turbo`](../models/coze-2.2-turbo.md)
- [`doubao-seed-2.1-lite`](../models/doubao-seed-2.1-lite.md)
- [`deepseek-v4.1-flash-economy`](../models/deepseek-v4.1-flash-economy.md)

- [`doubao-seedream-4-0-260415`](../models/doubao-seedream-4-0-260415.md)

- [`doubao-seed-2-2-turbo-261215`](../models/doubao-seed-2-2-turbo-261215.md)
- [`coze-2-2-turbo-261215`](../models/coze-2-2-turbo-261215.md)
- [`doubao-seed-evolving`](../models/doubao-seed-evolving.md)
- [`doubao-seed-2.1-pro`](../models/doubao-seed-2.1-pro.md)
- [`doubao-seed-2.0-pro`](../models/doubao-seed-2.0-pro.md)
- [`doubao-seed-2.0-lite`](../models/doubao-seed-2.0-lite.md)
- [`doubao-seed-2.0-mini`](../models/doubao-seed-2.0-mini.md)
- [`doubao-seed-2.0-code`](../models/doubao-seed-2.0-code.md)
- [`doubao-seed-1.8`](../models/doubao-seed-1.8.md)
- [`doubao-seed-1.6`](../models/doubao-seed-1.6.md)
- [`doubao-seed-1.6-thinking`](../models/doubao-seed-1.6-thinking.md)
- [`doubao-seed-1.6-flash`](../models/doubao-seed-1.6-flash.md)
- [`doubao-seed-1.6-lite`](../models/doubao-seed-1.6-lite.md)
- [`doubao-seed-1.6-vision`](../models/doubao-seed-1.6-vision.md)
- [`doubao-seed-code`](../models/doubao-seed-code.md)
- [`deepseek-v3.2`](../models/deepseek-v3.2.md)
- [`deepseek-r1`](../models/deepseek-r1.md)
- [`doubao-embedding`](../models/doubao-embedding.md)
- [`doubao-embedding-large`](../models/doubao-embedding-large.md)
- [`volc-mega-tts-clone`](../models/volc-mega-tts-clone.md)
- [`volc-realtime-voice`](../models/volc-realtime-voice.md)
- [`volc-simultaneous`](../models/volc-simultaneous.md)
- [`volc-translation`](../models/volc-translation.md)
- [`doubao-seedance-2.0`](../models/doubao-seedance-2.0.md)
- [`doubao-seedance-2.0-fast`](../models/doubao-seedance-2.0-fast.md)
- [`doubao-seedance-2.0-mini`](../models/doubao-seedance-2.0-mini.md)
- [`doubao-seedance-1.5-pro`](../models/doubao-seedance-1.5-pro.md)
- [`doubao-seedance-1.0-pro`](../models/doubao-seedance-1.0-pro.md)
- [`doubao-seedance-1.0-pro-fast`](../models/doubao-seedance-1.0-pro-fast.md)
- [`doubao-seed-2.1-turbo`](../models/doubao-seed-2.1-turbo.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-10-03",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
