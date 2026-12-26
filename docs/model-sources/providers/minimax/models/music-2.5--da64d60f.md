# music-2.5+：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`music-2.5+`。
- 核验日期：2026-10-03；该日只迁移旧记录，最新核验范围见下文。

## 2026-12-26 接入变更

国内官方模型表已将此版本标记为下线。按量预置登记历史小写 ID 与官方列表中大写首字母的 ID，原规格保留。music-2.6 与 music-cover 仍允许历史付费用户调用。[minimax-faq-20261226](../SOURCES.md#minimax-faq-20261226)

## 适用接入面

- [compute/providers/minimax.json（历史）](../access/providers--minimax.md)
- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 批次 151 复核

**共享规格**　官方历史清单已标下线。保留旧 ID 用于历史识别，不能用存量付费音乐通知推定其他旧型号仍开放。 [mm-list-v151](../SOURCES.md#mm-list-v151)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/minimax.json

[查看配置](../../../../../compute/providers/minimax.json) · [接入面说明](../access/providers--minimax.md)

以下为已移除预置的历史参数和核验记录。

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
  ]
}
```


| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-2.5+` | 未声明 / 未声明 | CNY：未声明 / 未声明 | 待核实 | [minimax-models](../SOURCES.md#minimax-models) | pending | `371610be5d9573032307c17f798c9b39d00f92d1014d031ae6c239b004288b03` |

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"music-2.5+"} -->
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
    "description": "music-2.5+，原厂已下线，仅供历史配置识别。"
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `music-2.5+` | 未声明 / 未声明 | 非计价主数据 | 仅历史兼容 | [minimax-models](../SOURCES.md#minimax-models)、[mm-list-v151](../SOURCES.md#mm-list-v151) | historical | `2593d8fb696bdd85fa74932d058cb1999f2aa2c9c88c0c20ad152d86443a2f02` |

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

[官网目录](../SOURCES.md#minimax-models)自2026-08-20起不向新用户开放付费音乐/歌词生成，历史付费用户可继续调用；免费Music3.0/2.6/cover停止服务。旧2.5型号是否在特定存量账号仍开放需另核，未删用户历史付费配置。
