# music-2.6：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`music-2.6`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 适用接入面

- [compute/providers/minimax.json](../access/providers--minimax.md)
- [compute/coding-plans/minimax-coding.json](../access/coding-plans--minimax-coding.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 复核

原厂明确此付费音乐服务仅向历史付费用户保留。预设保留兼容入口，不再承诺新套餐免费或固定日额度。套餐权限仍需用有效账号核实。 按量价格为 1 元每首，价格表未重新核实歌曲时长限制。

## 2026-12-26 批次 151 复核

**套餐**　音乐按量服务仅限历史付费用户。当前订阅表未公开此 ID 的套餐授权与额度，保留存量入口，不推定新用户可用。 [mm-sub-v151](../SOURCES.md#mm-sub-v151) [mm-legacy-v151](../SOURCES.md#mm-legacy-v151) [mm-music-v151](../SOURCES.md#mm-music-v151)

**共享规格**　支持纯音乐与非纯音乐。后者歌词最多 3500 字符，仅限存量付费用户。 [mm-music-v151](../SOURCES.md#mm-music-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

## 2026-12-26 批次 152 复核

**套餐**　公开文档仅列历史付费用户可用。现有 CLI 的套餐额度与新媒体表无法证明旧订阅支持该 ID。两个目录均返回 401，仅保留存量说明，未承诺额度、日限额或新购权限。 [mm-music-v152](../SOURCES.md#mm-music-v152) [mm-sub-v152](../SOURCES.md#mm-sub-v152) [mm-legacy-v152](../SOURCES.md#mm-legacy-v152) [cli-quota-v152](../SOURCES.md#cli-quota-v152) [mm-public-models-v152](../SOURCES.md#mm-public-models-v152) [mm-cloud-models-v152](../SOURCES.md#mm-cloud-models-v152)

## 2026-12-26 批次 154 复核

**套餐接入** 旧 CLI 的权限提示明确关联 Music-2.6 和旧 Max 档。存量用户如有接口权限，提示词最多 2000 字符，歌词最多 3500 字符，可生成纯音乐。现行套餐授权与额度仍需账号确认，不继承按量价格。 [mm-old-cli-v154](../SOURCES.md#mm-old-cli-v154)、[mm-old-quota-v154](../SOURCES.md#mm-old-quota-v154)、[mm-old-music-v154](../SOURCES.md#mm-old-music-v154)、[mm-music-v152](../SOURCES.md#mm-music-v152)、[mm-legacy-v152](../SOURCES.md#mm-legacy-v152)

## 批次 157 复核

**`compute/providers/minimax.json`** 付费音乐旧型号对新用户停开，符合条件的历史付费用户仍可用。账户权益单独确认。 [mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)

**`compute/coding-plans/minimax-coding.json`** 付费音乐旧型号对新用户停开，符合条件的历史付费用户仍可用。账户权益单独确认。 [mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157)

**`compute/model-specs/minimax.json`** 付费音乐旧型号对新用户停开，符合条件的历史付费用户仍可用。账户权益单独确认。 [mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/providers/minimax.json","id":"music-2.6"} -->
```json
{
  "serviceType": [
    "music_gen"
  ],
  "capabilities": [
    "music_generation",
    "lyrics_input",
    "instrumental",
    "chinese_optimized"
  ],
  "description": "仅限历史付费用户，新用户无法开通。MiniMax 歌曲生成，支持歌词与音乐灵感描述。",
  "extra": {
    "maxPromptLength": 2000,
    "maxLyricsLength": 3500,
    "outputFormats": [
      "hex",
      "url"
    ],
    "supportedLyricsStructures": [
      "[Intro]",
      "[Verse]",
      "[Pre Chorus]",
      "[Chorus]",
      "[Interlude]",
      "[Bridge]",
      "[Outro]",
      "[Hook]",
      "[Solo]",
      "[Inst]"
    ],
    "pricePerSongUpToFiveMinutes": 1
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/providers/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-2.6` | 未声明 / 未声明 | CNY：未声明 / 未声明 | `modelName`→[minimax-music-20261226](../SOURCES.md#minimax-music-20261226)、`extra.pricePerSongUpToFiveMinutes`→[mm-pricing-v157](../SOURCES.md#mm-pricing-v157)、`extra.maxLyricsLength`→[minimax-music-20261226](../SOURCES.md#minimax-music-20261226)、`extra.maxPromptLength`→[minimax-music-20261226](../SOURCES.md#minimax-music-20261226) | [minimax-music-20261226](../SOURCES.md#minimax-music-20261226)、[minimax-billing-20261226](../SOURCES.md#minimax-billing-20261226)、[minimax-availability-20261226](../SOURCES.md#minimax-availability-20261226)、[minimax-models](../SOURCES.md#minimax-models)、[mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-pricing-v157](../SOURCES.md#mm-pricing-v157) | partial | `37ba46d098edf71792cb3b5831826c1ecf451befacb9946df22258e500d69b9b` |

### compute/coding-plans/minimax-coding.json

[查看配置](../../../../../compute/coding-plans/minimax-coding.json) · [接入面说明](../access/coding-plans--minimax-coding.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/coding-plans/minimax-coding.json","id":"music-2.6"} -->
```json
{
  "serviceType": [
    "music_gen"
  ],
  "description": "仅供仍有权限的存量用户。提示词最多 2000 字符，歌词最多 3500 字符，支持纯音乐。套餐权益和额度以账号为准。",
  "capabilities": [
    "music_generation",
    "lyrics_input",
    "instrumental"
  ],
  "source": "preset"
}
```
<!-- source-details:end -->

<!-- source-config: compute/coding-plans/minimax-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-2.6` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | `modelName`→[minimax-models](../SOURCES.md#minimax-models)、`capabilities.1`→[mm-old-music-v154](../SOURCES.md#mm-old-music-v154)、`capabilities.2`→[mm-music-v152](../SOURCES.md#mm-music-v152) | [minimax-models](../SOURCES.md#minimax-models)、[minimax-availability-20261226](../SOURCES.md#minimax-availability-20261226)、[mm-sub-v151](../SOURCES.md#mm-sub-v151)、[mm-legacy-v151](../SOURCES.md#mm-legacy-v151)、[mm-music-v151](../SOURCES.md#mm-music-v151)、[mm-music-v152](../SOURCES.md#mm-music-v152)、[mm-sub-v152](../SOURCES.md#mm-sub-v152)、[mm-legacy-v152](../SOURCES.md#mm-legacy-v152)、[cli-quota-v152](../SOURCES.md#cli-quota-v152)、[mm-public-models-v152](../SOURCES.md#mm-public-models-v152)、[mm-cloud-models-v152](../SOURCES.md#mm-cloud-models-v152)、[mm-old-cli-v154](../SOURCES.md#mm-old-cli-v154)、[mm-old-quota-v154](../SOURCES.md#mm-old-quota-v154)、[mm-old-music-v154](../SOURCES.md#mm-old-music-v154)、[mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)、[mm-oldplan-v157](../SOURCES.md#mm-oldplan-v157) | partial | `a51d6222e609788a8d258aaaf45be4a24037e4409477e0a402711ddfb3bbbc56` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"music-2.6"} -->
```json
{
  "spec": {
    "capabilities": [
      "music_generation",
      "lyrics_input",
      "instrumental",
      "chinese_optimized"
    ],
    "serviceType": [
      "music_gen"
    ],
    "description": "仅历史付费用户可用，支持歌词和纯音乐模式。非纯音乐歌词上限 3500 字符。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-2.6` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-music-v151](../SOURCES.md#mm-music-v151)、`spec.description`→[mm-music-v151](../SOURCES.md#mm-music-v151) | [minimax-models](../SOURCES.md#minimax-models)、[mm-music-v151](../SOURCES.md#mm-music-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-music-v157](../SOURCES.md#mm-music-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `fac71fd13d38b60181199bd85ce6dce45adce4d4dde6c1ec6e81e483756e3873` |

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
