# volc-mega-tts-clone：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`volc-mega-tts-clone`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/providers/volcengine.json](../access/providers--volcengine.md)
- [compute/model-specs/volcengine.json](../access/model-specs--volcengine.md)

## 2026-12-26 批次 151 复核

**共享规格和接入**  语音复刻 V3 需专用 /api/v3/tts/voice_clone 及音色资源。未找到与本地短名的正式映射，保留协议待验。 [ark-clone-v151](../SOURCES.md#ark-clone-v151)

## 2026-12-26 批次 152 复核

**北京按量 API**  官方复刻 V3 依赖 OpenSpeech 音色训练及资源槽位，未见本地短名对应的上游对话模型。V1 禁止菜单选用，V2 拒绝未适配协议。 [ark-clone-v152](../SOURCES.md#ark-clone-v152)、[ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)

**共享规格**  官方复刻 V3 依赖 OpenSpeech 音色训练及资源槽位，未见本地短名对应的上游对话模型。保留本地标识，不据接口说明补模型事实。 [ark-clone-v152](../SOURCES.md#ark-clone-v152)、[ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)

v10.0.225 的原始对话入口没有为此短名提供所需协议。V1 的 `extra.deprecated` 仅用于选择器，不能保证阻断显式调用。候选 V2 在协议层标记 `unsupported`。

## 2026-12-26 批次 154 复核

**北京按量** 声音复刻使用 OpenSpeech 训练接口、专有凭据和音色槽位。当前通用对话协议不能承载此接口。移出按量预设，仅在此入口登记清退。 [ark-clone-v152](../SOURCES.md#ark-clone-v152)

**共享规格** 声音复刻使用 OpenSpeech 训练接口、专有凭据和音色槽位。当前通用对话协议不能承载此接口。仅保留历史 ID 的精确匹配，原有参数仍为兼容快照。 [ark-clone-v152](../SOURCES.md#ark-clone-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/providers/volcengine.json

[查看配置](../../../../../compute/providers/volcengine.json) · [接入面说明](../access/providers--volcengine.md)

撤下前配置快照（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-source-details: {"config":"compute/providers/volcengine.json","id":"volc-mega-tts-clone"} -->
```json
{
  "serviceType": [
    "voice_clone"
  ],
  "description": "火山引擎声音复刻，支持极少样本",
  "capabilities": [
    "voice_clone",
    "chinese_optimized",
    "few_shot"
  ],
  "extra": {
    "maxCloneSamples": 3,
    "minCloneDuration": 5,
    "deprecated": true,
    "deprecationNotice": "声音复刻需要专用音色训练接口及音色资源，当前接入未适配。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/providers/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `volc-mega-tts-clone` | 未声明 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [ark-clone-v152](../SOURCES.md#ark-clone-v152)、[ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-clone-v151](../SOURCES.md#ark-clone-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | pending | `20d5db13155fc6868a3ef69e08388146a2c381ab8a9ed43086b13c5d1c0d5d18` |

### compute/model-specs/volcengine.json

[查看配置](../../../../../compute/model-specs/volcengine.json) · [接入面说明](../access/model-specs--volcengine.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/volcengine.json","id":"volc-mega-tts-clone"} -->
```json
{}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/volcengine.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `volc-mega-tts-clone` | 未声明 / 未声明 | 非计价主数据 | 待核实 | [ark-clone-v152](../SOURCES.md#ark-clone-v152)、[ark-sdk-discovery-v152](../SOURCES.md#ark-sdk-discovery-v152)、[ark-clone-v151](../SOURCES.md#ark-clone-v151)、[volcengine-models](../SOURCES.md#volcengine-models) | historical | `cca4e647bab3e757e06815c6fd00196daa6160b4a9277916eb3d47cc2b6ec909` |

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
