# stable-audio-3.0：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`stable-audio-3.0`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　稳定版于 2026-05-20 发布，原厂使用 stable-audio-3，最长 6 分钟，44.1kHz 立体声。补原厂精确别名，音频需要单独接入，不继承图像协议。 [s-model-v151](../SOURCES.md#s-model-v151) [s-retire-v151](../SOURCES.md#s-retire-v151)

## 适用接入面

- [compute/model-specs/stability.json](../access/model-specs--stability.md)

## 批次 157 复核

**`compute/model-specs/stability.json`** 原厂音频模型仍有独立音频合同。保留音频规格，旧图像接入已退役，禁止替换同一端点或凭据。 [s-release-v157](../SOURCES.md#s-release-v157)、[s-audio-v157](../SOURCES.md#s-audio-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/stability.json

[查看配置](../../../../../compute/model-specs/stability.json) · [接入面说明](../access/model-specs--stability.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/stability.json","id":"stable-audio-3.0"} -->
```json
{
  "spec.serviceType": [
    "music_gen"
  ],
  "spec.capabilities": [
    "music_generation",
    "audio_generation"
  ],
  "spec.releasedAt": "2026-05-20",
  "spec.description": "Stable Audio 3.0，原厂模型名 stable-audio-3，支持最长 6 分钟的音频生成。未配置音频接入。",
  "match": {
    "exact": [
      "stable-audio-3.0",
      "stable-audio-3"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/stability.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `stable-audio-3.0` | 未声明 / 未声明 | 非计价主数据 | `spec.releasedAt`→[s-retire-v151](../SOURCES.md#s-retire-v151)、`spec.serviceType`→[s-model-v151](../SOURCES.md#s-model-v151)、`id`→[s-audio-v157](../SOURCES.md#s-audio-v157) | [stability](../SOURCES.md#stability)、[s-model-v151](../SOURCES.md#s-model-v151)、[s-retire-v151](../SOURCES.md#s-retire-v151)、[s-release-v157](../SOURCES.md#s-release-v157)、[s-audio-v157](../SOURCES.md#s-audio-v157) | partial | `ad5b2829d8879b947ed3cf94f894bee60f229f5515dba662b7f33cab5128b363` |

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
  "supplier": "stability",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
