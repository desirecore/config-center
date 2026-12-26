# music-cover：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`music-cover`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 批次 151 复核

**接入**　预处理接口允许时长 6 至 360 秒、最大 50 MB，列举 mp3、wav、flac。仅历史付费用户可用。 [mm-cover-v151](../SOURCES.md#mm-cover-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

**共享规格**　原厂参考音频要求为 6 至 360 秒，文件不超过 50 MB。音乐服务保留存量付费权限。 [mm-cover-v151](../SOURCES.md#mm-cover-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

## 批次 157 复核

**`compute/providers/minimax.json`** 付费音乐旧型号对新用户停开，符合条件的历史付费用户仍可用。账户权益单独确认。 [mm-cover-v157](../SOURCES.md#mm-cover-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/model-specs/minimax.json`** 付费音乐旧型号对新用户停开，符合条件的历史付费用户仍可用。账户权益单独确认。 [mm-cover-v157](../SOURCES.md#mm-cover-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"music-cover"} -->
```json
{
  "serviceType": [
    "music_gen"
  ],
  "description": "MiniMax AI 翻唱模型，基于参考音频生成翻唱版本，支持修改歌词；音乐付费 API 自2026-08-20起仅历史付费用户可继续使用，不向新用户开放；免费音乐接口已停止服务",
  "capabilities": [
    "music_generation",
    "cover",
    "chinese_optimized"
  ],
  "extra": {
    "maxAudioDuration": 360,
    "maxAudioSize": "50MB",
    "supportedFormats": [
      "mp3",
      "wav",
      "flac"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-cover` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[mm-cover-v151](../SOURCES.md#mm-cover-v151)、`extra.maxAudioDuration`→[mm-cover-v151](../SOURCES.md#mm-cover-v151)、`extra.maxAudioSize`→[mm-cover-v151](../SOURCES.md#mm-cover-v151)、`extra.supportedFormats`→[mm-cover-v151](../SOURCES.md#mm-cover-v151) | [minimax-models](../SOURCES.md#minimax-models)、[mm-cover-v151](../SOURCES.md#mm-cover-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-cover-v157](../SOURCES.md#mm-cover-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `8d8dce1753537e6b54fa2a57e27d01c631b394d9d2eac56e654ed166b7e369b4` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"music-cover"} -->
```json
{
  "spec": {
    "capabilities": [
      "music_generation",
      "cover",
      "chinese_optimized"
    ],
    "serviceType": [
      "music_gen"
    ],
    "description": "仅历史付费用户可用。参考音频 6 至 360 秒，最大 50 MB。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-cover` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-cover-v151](../SOURCES.md#mm-cover-v151)、`spec.description`→[mm-cover-v151](../SOURCES.md#mm-cover-v151) | [minimax-models](../SOURCES.md#minimax-models)、[mm-cover-v151](../SOURCES.md#mm-cover-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-cover-v157](../SOURCES.md#mm-cover-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `411e62491790a5f8e463cf5e98b621a4769bcd5651e9a646d6a79bd8fcd0ff06` |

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
  "supplier": "minimax",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->

## 音乐 API 生命周期边界

[官方模型目录](../SOURCES.md#minimax-models)公告：自2026-08-20起，付费音乐生成/歌词生成不向新用户开放，历史付费用户可继续使用；Music-3.0-free、Music-2.6-free、music-cover-free 停止服务。本记录保留历史付费型号，不以目录公告推断旧2.5系列仍适用于任何新账号；下次核查账号资格与型号可用性。
