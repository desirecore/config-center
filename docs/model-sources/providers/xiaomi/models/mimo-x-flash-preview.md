# mimo-x-flash-preview：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mimo-x-flash-preview`。
- 原始记录于 2026-10-03 迁移。此次补证范围见下文，尚未实测账号。

## 2026-12-26 目录与源码复核（批次 152）

**接入面** MiMo Code 按登录端点使用动态目录。开放平台目录请求需鉴权，未确认桌面邀测代号可作 API 参数。V1 与 V2 均不列入默认候选，保留邀测账号的显式配置。 [v152-xiaomi-plugin](../SOURCES.md#v152-xiaomi-plugin)、[v152-xiaomi-catalog](../SOURCES.md#v152-xiaomi-catalog)、[v152-xm-list](../SOURCES.md#v152-xm-list)、[v152-xm-mimo-cn](../SOURCES.md#v152-xm-mimo-cn)

**共享规格** 小米发布记录和 API 型号表均未列出此桌面邀测代号。官方客户端不以陈旧快照恢复缺失模型，百万窗口与图像能力仍为待核配置。 [v152-xm-latest](../SOURCES.md#v152-xm-latest)、[v152-xm-mimo-api](../SOURCES.md#v152-xm-mimo-api)、[v152-xm-mimo-cn](../SOURCES.md#v152-xm-mimo-cn)、[v152-xiaomi-catalog](../SOURCES.md#v152-xiaomi-catalog)

该接入的 `extra.deprecated` 用于兼容旧客户端的候选筛选。下方提示仅说明资格限制，不代表原厂宣布停服。

## 2026-12-26 首轮核查（批次 151）

**按量接口** 桌面邀测公告确认预览代号，未在开放平台公开清单和价格表查到同名 API。保留内测条目，图像能力和百万窗口未在 API 侧核实。 [xm-cn-preview-review-20261226](../SOURCES.md#xm-cn-preview-review-20261226)、[xm-list-review-20261226](../SOURCES.md#xm-list-review-20261226)、[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)

**共享规格** 桌面邀测公告确认预览代号，未在开放平台公开清单和价格表查到同名 API。保留内测条目，图像能力和百万窗口未在 API 侧核实。 [xm-cn-preview-review-20261226](../SOURCES.md#xm-cn-preview-review-20261226)、[xm-list-review-20261226](../SOURCES.md#xm-list-review-20261226)、[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)

## 适用接入面

- 历史接入 [compute/providers/xiaomi.json](../access/providers--xiaomi.md)
- [compute/model-specs/xiaomi.json](../access/model-specs--xiaomi.md)

## 2026-12-26 批次 154 复核

取消该短名的家族前缀匹配，避免把未证实的预算推给同前缀的其他型号。保留原有精确键，客户端仍按自身规则归一化名称。

**按量接入** MiMo-X-Flash-Preview 在中英文桌面公告中均为邀测代号。开放平台目录返回 401，未确认小写请求名或权限，继续隐藏常规选择。 [mimo-desktop-en-v154](../SOURCES.md#mimo-desktop-en-v154)、[v152-xm-mimo-cn](../SOURCES.md#v152-xm-mimo-cn)、[v152-xm-list](../SOURCES.md#v152-xm-list)

**共享规格** 中英文模型总览未提供 MiMo-X-Flash-Preview 的独立规格。桌面应用可处理混合素材不足以证明单模型的图像能力，原有百万窗口与视觉参数仍待核。 [mimo-model-cn-v154](../SOURCES.md#mimo-model-cn-v154)、[v152-xm-mimo-api](../SOURCES.md#v152-xm-mimo-api)、[mimo-desktop-en-v154](../SOURCES.md#mimo-desktop-en-v154)

## 2026-12-26 批次 155 复核

**按量接入** MiMo-X-Flash-Preview 为限时桌面邀测代号。小米在 2026-10-13 的正式开放变更中移除该名称，桌面介绍改列 V2.6 系列。撤下本仓按量预设，不将展示名变更认作 API 停服公告或自动映射。 [mimo-invite-v155](../SOURCES.md#mimo-invite-v155)、[mimo-ga-v155](../SOURCES.md#mimo-ga-v155)、[mimo-current-v155](../SOURCES.md#mimo-current-v155)

**共享规格** 旧邀测名称已退出本仓接入，仅保留历史精确匹配。未取得同名 API 的窗口和图像能力证据，撤下此前借用的百万窗口及模态声明。保留独立的 [MiMo-V2.6-Flash](mimo-v2.6-flash.md) 预设，不建立自动别名。旧客户端可能按同一供应商的可用型号回退。[mimo-model-cn-v154](../SOURCES.md#mimo-model-cn-v154)、[v152-xm-list](../SOURCES.md#v152-xm-list)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/providers/xiaomi.json

[查看配置](../../../../../compute/providers/xiaomi.json) · [接入面说明](../access/providers--xiaomi.md)

撤下前配置快照。旧参数、引用和指纹仅供回查。

<!-- historical-source-details: {"config":"compute/providers/xiaomi.json","id":"mimo-x-flash-preview"} -->
```json
{
  "contextWindow": 1000000,
  "serviceType": [
    "chat",
    "vision"
  ],
  "capabilities": [
    "chat",
    "vision"
  ],
  "description": "MiMo-X-Flash Preview，桌面邀测型号，开放平台调用权限、窗口与图像支持待核",
  "extra.deprecated": true,
  "extra.deprecationNotice": "MiMo-X 预览型号仅限获邀内测。请确认账号具有相应接口权限，桌面邀测资格不保证开放平台可用。"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/xiaomi.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `mimo-x-flash-preview` | 1000000 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [xiaomi](../SOURCES.md#xiaomi)、[xm-cn-preview-review-20261226](../SOURCES.md#xm-cn-preview-review-20261226)、[xm-list-review-20261226](../SOURCES.md#xm-list-review-20261226)、[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)、[v152-xiaomi-plugin](../SOURCES.md#v152-xiaomi-plugin)、[v152-xiaomi-catalog](../SOURCES.md#v152-xiaomi-catalog)、[v152-xm-list](../SOURCES.md#v152-xm-list)、[v152-xm-mimo-cn](../SOURCES.md#v152-xm-mimo-cn)、[mimo-desktop-en-v154](../SOURCES.md#mimo-desktop-en-v154) | pending | `c1c02526a55075659009e32063b1406f208163b3c0b082fca469a82960283ee1` |

### compute/model-specs/xiaomi.json

[查看配置](../../../../../compute/model-specs/xiaomi.json) · [接入面说明](../access/model-specs--xiaomi.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/xiaomi.json","id":"mimo-x-flash-preview"} -->
```json
{
  "match": {
    "exact": [
      "mimo-x-flash-preview"
    ]
  },
  "spec": {
    "description": "MiMo-X-Flash-Preview 是早期小米桌面邀测代号。仅作旧配置精确匹配，未确认同名公开 API 的请求参数。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/xiaomi.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `mimo-x-flash-preview` | 未声明 / 未声明 | 非计价主数据 | 历史名称，未核参数 | [mimo-invite-v155](../SOURCES.md#mimo-invite-v155)、[mimo-ga-v155](../SOURCES.md#mimo-ga-v155)、[mimo-current-v155](../SOURCES.md#mimo-current-v155)、[xiaomi](../SOURCES.md#xiaomi)、[xm-cn-preview-review-20261226](../SOURCES.md#xm-cn-preview-review-20261226)、[xm-list-review-20261226](../SOURCES.md#xm-list-review-20261226)、[xm-price-review-20261226](../SOURCES.md#xm-price-review-20261226)、[v152-xm-latest](../SOURCES.md#v152-xm-latest)、[v152-xm-mimo-api](../SOURCES.md#v152-xm-mimo-api)、[v152-xm-mimo-cn](../SOURCES.md#v152-xm-mimo-cn)、[v152-xiaomi-catalog](../SOURCES.md#v152-xiaomi-catalog)、[mimo-model-cn-v154](../SOURCES.md#mimo-model-cn-v154)、[mimo-desktop-en-v154](../SOURCES.md#mimo-desktop-en-v154) | historical | `26f0cd911520b73182ce650f7c0cd382b483f1d7c3838c5a7c9cdda3cad74fe3` |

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
  "supplier": "xiaomi",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
