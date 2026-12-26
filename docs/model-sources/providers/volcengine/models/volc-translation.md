# volc-translation：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`volc-translation`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  专用 TranslateText 请求使用独立主机和签名鉴权。未证实该短名及现有方舟对话端点适用。 [ark-trans-v151](../SOURCES.md#ark-trans-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  官方 Node.js SDK 通过 TranslateText 操作发起独立签名请求，未确认当前短名映射。V1 禁止菜单选用，V2 拒绝未适配协议。 [ark-sdk-mt-v152](../SOURCES.md#ark-sdk-mt-v152)、[ark-trans-v152](../SOURCES.md#ark-trans-v152)

**共享规格**  官方 Node.js SDK 通过 TranslateText 操作发起独立签名请求，未确认当前短名映射。保留本地标识，不据接口说明补模型事实。 [ark-sdk-mt-v152](../SOURCES.md#ark-sdk-mt-v152)、[ark-trans-v152](../SOURCES.md#ark-trans-v152)

v10.0.225 的原始对话入口没有为此短名提供所需协议。V1 的 `extra.deprecated` 仅用于选择器，不能保证阻断显式调用。候选 V2 在协议层标记 `unsupported`。

## 2026-12-26 批次 154 复核

**北京按量** 机器翻译使用独立签名与 TranslateText 请求。当前通用对话协议不能承载此接口。移出按量预设，仅在此入口登记清退。 [ark-trans-v152](../SOURCES.md#ark-trans-v152)

**共享规格** 机器翻译使用独立签名与 TranslateText 请求。当前通用对话协议不能承载此接口。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-trans-v152](../SOURCES.md#ark-trans-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"volc-translation"} -->
```json
{
  "serviceType": [
    "translation"
  ],
  "description": "火山引擎机器翻译，支持多语种互译",
  "capabilities": [
    "translation",
    "multilingual",
    "chinese_optimized"
  ],
  "extra": {
    "deprecated": true,
    "deprecationNotice": "机器翻译需要独立的 TranslateText 签名接口，当前接入未适配。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `volc-translation` | 未声明 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [ark-sdk-mt-v152](../SOURCES.md#ark-sdk-mt-v152)、[ark-trans-v152](../SOURCES.md#ark-trans-v152)、[ark-trans-v151](../SOURCES.md#ark-trans-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `ed4edf4ea37ffed703a643c68a04873a3fb145a3fad013a456722e9d359abf71` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"volc-translation"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `volc-translation` | 未声明 / 未声明 | 非计价主数据 | 待核实 | [ark-sdk-mt-v152](../SOURCES.md#ark-sdk-mt-v152)、[ark-trans-v152](../SOURCES.md#ark-trans-v152)、[ark-trans-v151](../SOURCES.md#ark-trans-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `00f2ad0dadfb736975ee091bd874981edf3badb1c7eeff8a634832a9c0ee4316` |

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
