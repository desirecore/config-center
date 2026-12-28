# 火山引擎：volcengine 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/volcengine.json](../../../../../compute/providers/volcengine.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://ark.cn-beijing.volces.com/api/v3`。
- 计价币种：`CNY`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/volcengine.json -->
<!-- source-config-fingerprint: b2221f7e7db25e9ada1e220b43d7322663146300395e17ab7eccab83e9f5816f -->

2026-12-26 按[下线公告](../SOURCES.md#ark-eos-20261226) 将 `doubao-seedream-4-0-250828` 记入本入口的 tombstones，切换到现行主 ID。端点与认证方式不变。

## 2026-12-26 批次 152 的调用边界

Seed 2.0 Lite、Mini 的按量请求使用[260428 长期支持版](../SOURCES.md#ark-registry-v152)，原菜单名称保留。六款 Seed 1.x 短名继续兼容历史配置。声音复刻、实时语音、同传和机器翻译需要独立协议，菜单不再提供这四项。旧客户端显式请求另需核查，未将凭据改发至其他主机。

## 2026-12-26 批次 154

按量保留通用、图片和视频生成，撤下 22 条。停止声明向量、复刻、实时语音、同传和翻译服务。下线和停止新购的精确日期版本、旧预设与其请求别名分别纳入本入口的 tombstones。移出预设不等于供应商对全部型号停服。 [ark-eos-v154](../SOURCES.md#ark-eos-v154)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)

## 2026-12-27 视频生成

[方舟视频文档](../SOURCES.md#ark-video-v163) 支持四个 2.6、2.5 日期版本。直连视频列表优先列出 2.6 标准和 Flash 版，保留 2.0 精确 ID。选择具体型号时还需确认账号已开通。

## 2026-12-28 待发布文本决策

沿用北京方舟的 API 凭据。仅决策型号使用 POST https://ark.cn-beijing.volces.com/api/v1/systemone 和 ark-beta-systemone-api: true，由客户端适配器处理。聊天等原服务继续使用 /api/v3。 [ark-decision-beta](../SOURCES.md#ark-decision-beta)

连接沿用原版本要求。新增决策型号各自暂设最低版本 10.0.236，正式版发布并核实逐模型协议覆盖后再下发。现行 V1 仅登记 `decision` 用途。候选 V2 的协议枚举尚不支持 System One，保持 unknown 并禁止调用和自动路由。仅核对官方公开材料与预设投影，未验证真实账号的权限、可用性或账单。

## 关联模型

- [`doubao-seed-2-1-lite-260915-decision`](../models/doubao-seed-2-1-lite-260915-decision.md)
- [`doubao-seedance-2-6-261215`](../models/doubao-seedance-2-6-261215.md)
- [`doubao-seedance-2-6-flash-261215`](../models/doubao-seedance-2-6-flash-261215.md)
- [`doubao-seedance-2-5-260628`](../models/doubao-seedance-2-5-260628.md)
- [`doubao-seedance-2-5-flash-261115`](../models/doubao-seedance-2-5-flash-261115.md)
- [`doubao-seed-2-2-turbo-261215`](../models/doubao-seed-2-2-turbo-261215.md)
- [`doubao-seed-evolving`](../models/doubao-seed-evolving.md)
- [`doubao-seedream-4-0-260415`](../models/doubao-seedream-4-0-260415.md)
- [`doubao-seedance-2-0-260128`](../models/doubao-seedance-2-0-260128.md)

## 本批撤下的预设

- [`coze-2-2-turbo-261215`](../models/coze-2-2-turbo-261215.md)
- [`doubao-seed-2.1-pro`](../models/doubao-seed-2.1-pro.md)
- [`doubao-seed-2.1-turbo`](../models/doubao-seed-2.1-turbo.md)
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

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "volcengine",
  "checkedAt": "2026-12-28",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
