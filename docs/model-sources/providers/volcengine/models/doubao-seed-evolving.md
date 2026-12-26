# doubao-seed-evolving：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`doubao-seed-evolving`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 适用接入面

- 历史接入 [compute/coding-plans/volcengine-coding.json](../access/coding-plans--volcengine-coding.md)
- [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 增量核查

滚动 ID 自 12 月 16 日起新增音频输入。默认 high，原厂支持 none、minimal、low、medium、high、xhigh、max、ultra。冻结契约未收录 ultra，预置省略该档。官方建议在工具轮次回传 encrypted_content，该行为未做账号验收。

官网给出 1024K 上下文、1024K 最大输入、256K 最大思维链和 256K 最大输出。参照同平台 [2.2 Turbo 详情](../SOURCES.md#volcengine-turbo-20261226) 的二进制 K 换算。 窗口和最大输入按 1048576 登记，最大输出为 262144。

火山方舟北京按量接口使用常规在线推理价，人民币每百万 token 非音频输入 3、缓存命中 0.15，音频输入 45、缓存命中 2.25，输出 15。缓存存储每百万 token 每小时 0.017 元。音视频输入转换、工具回放和实际账单待验。

## 2026-12-26 批次 150 复核

个人版套餐列明 1024K 窗口、256K 最大输出，支持文本、图片、视频输入。K 参照同平台 256K 对应 262144 的口径换算。仅按套餐明列模态登记，未继承按量渠道的音频能力。套餐不继承按量费率，独立工具、采样、思考回放与账号权益待验。

## 2026-12-26 批次 152 复核

**北京个人套餐**  个人套餐预算取 1024000 / 256000。参考 Pi 与 OpenCode 的同名示例，原有更低值不扩大。字段按官方套餐 K 表与 Pi 同名示例均可支持的预算登记，不声称示例就是上游硬上限。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)

## 2026-12-26 批次 154 复核

**个人套餐** 按套餐收敛固定选项，移除此预设。当前套餐目录仍列该名称，未认定原厂或其他入口下线。 [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-eos-v154](../SOURCES.md#ark-cp-eos-v154)

北京按量仍保留同名模型。

## 2026-12-26 批次 158 复核

**compute/providers/volcengine.json** 按量深度思考表确认默认 high 与已登记的档位。minimal 对应关闭，medium 映射 high，xhigh 映射 max。兼容键按客户端能力保留。 [ark-think-v158](../SOURCES.md#ark-think-v158)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

<!-- source-details: {"config":"compute/providers/volcengine.json","id":"doubao-seed-evolving"} -->
```json
{
  "serviceType": [
    "chat",
    "reasoning"
  ],
  "description": "Seed 系列滚动模型，2026-12-16 起支持音频输入，可理解图像、视频和音频",
  "contextWindow": 1048576,
  "maxOutputTokens": 262144,
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "vision",
    "tool_use",
    "agent",
    "long_context",
    "video_understanding",
    "audio_understanding"
  ],
  "inputPrice": 3,
  "outputPrice": 15,
  "extra": {
    "reasoning": {
      "supportedEfforts": [
        "none",
        "minimal",
        "low",
        "medium",
        "high",
        "xhigh",
        "max"
      ],
      "defaultEffort": "high"
    },
    "cacheHitPrice": 0.15,
    "audioInputPrice": 45,
    "audioCachedInputPrice": 2.25,
    "cacheStoragePricePerMillionTokenHour": 0.017,
    "pricingNotes": "火山方舟在线推理常规价，人民币每百万 token，缓存存储另按每百万 token 每小时计费。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-evolving` | 1048576 / 262144 | CNY：3 / 15 | `modelName`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`contextWindow`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`maxOutputTokens`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`capabilities`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`extra.reasoning.defaultEffort`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`inputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`outputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.cacheHitPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.audioInputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.audioCachedInputPrice`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.cacheStoragePricePerMillionTokenHour`→[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、`extra.reasoning.supportedEfforts`→[ark-think-v158](../SOURCES.md#ark-think-v158) | [volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、[volcengine-price-20261226](../SOURCES.md#volcengine-price-20261226)、[ark-think-v158](../SOURCES.md#ark-think-v158)、[ark-registry-v152](../SOURCES.md#ark-registry-v152)、[ark-fees-v152](../SOURCES.md#ark-fees-v152) | partial | `a3e1da18fd2965207323b1c5f566131c5d0d25a2527d3b6bdd6beed264b99c7c` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"doubao-seed-evolving"} -->
```json
{
  "spec": {
    "contextWindow": 1048576,
    "maxOutputTokens": 262144,
    "capabilities": [
      "chat",
      "reasoning",
      "code",
      "vision",
      "tool_use",
      "agent",
      "long_context",
      "video_understanding",
      "audio_understanding"
    ],
    "serviceType": [
      "chat",
      "reasoning"
    ],
    "supportsReasoning": true,
    "description": "Seed 系列滚动模型，2026-12-16 起支持音频输入，可理解图像、视频和音频"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `doubao-seed-evolving` | 1048576 / 262144 | 非计价主数据 | `id`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`spec.contextWindow`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`spec.maxOutputTokens`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`spec.capabilities`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226)、`spec.supportsReasoning`→[volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226) | [volcengine-news-20261226](../SOURCES.md#volcengine-news-20261226) | partial | `6ee7b5a4fce5b95972ea8b7af8eab1d6a56a2c5b4ac3a25d9486bf5df2eb5d8f` |

### 历史记录 compute/coding-plans/volcengine-coding.json

[查看配置](../../../../../compute/coding-plans/volcengine-coding.json) · [接入面说明](../access/coding-plans--volcengine-coding.md)

<!-- historical-source-details: {"config":"compute/coding-plans/volcengine-coding.json","id":"doubao-seed-evolving"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "方舟 Coding Plan 个人版，豆包 Seed Evolving，按套餐额度抵扣。",
  "contextWindow": 1024000,
  "maxOutputTokens": 256000,
  "capabilities": [
    "chat",
    "vision",
    "video_understanding",
    "long_context"
  ],
  "source": "preset"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/volcengine-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `doubao-seed-evolving` | 1024000 / 256000 | 套餐：未声明 / 未声明 | `modelName`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`maxOutputTokens`→[ark-cp-v152](../SOURCES.md#ark-cp-v152)、`contextWindow`→[ark-cp-v152](../SOURCES.md#ark-cp-v152) | [ark-cp-v152](../SOURCES.md#ark-cp-v152)、[ark-cp-pi-v152](../SOURCES.md#ark-cp-pi-v152)、[ark-cp-oc-v152](../SOURCES.md#ark-cp-oc-v152)、[ark-cp-list-20261226](../SOURCES.md#ark-cp-list-20261226)、[ark-cp-gateway-20261226](../SOURCES.md#ark-cp-gateway-20261226) | partial | `c62691df0f685a77bebd83badeab0b80cb6630c74da38f1cfdfce27cc955eed1` |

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
  "supplier": "volcengine",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
