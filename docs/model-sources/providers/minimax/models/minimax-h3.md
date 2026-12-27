# MiniMax-H3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`MiniMax-H3`。
- 历史迁移日期为 2026-10-03。本批只复核下列字段。

## 2026-12-28 原厂按量价格复核

标准版以输出分辨率选择单价，768P 每秒 0.50 元，2K 每秒 0.80 元。输入与输出视频秒数合计，每次任务前 5 张图片免费，从第 6 张起每张 0.20 元。输入音频免费。仅记录原厂按量规则，保留共享规格及现有接入范围。 [mm-h3-fees-20261228](../SOURCES.md#mm-h3-fees-20261228)

## 适用接入面

- [compute/model-specs/minimax.json](../access/model-specs--minimax.md)

## 2026-12-26 批次 151 复核

**共享规格**　H3 支持 768P 或 2K、4 至 15 秒。两款都支持文本、图像和多模态参考。仅维护原生视频 V2 规格，不扩大可调用接入。 [mm-h3-v151](../SOURCES.md#mm-h3-v151) [mm-list-v151](../SOURCES.md#mm-list-v151)

## 批次 157 复核

**`compute/model-specs/minimax.json`** 按精确视频 ID 对照原生接口，核对分辨率时长组合。按量价目的元/视频与 H3 元/秒分列。接入门控按原有接口适配情况保留。 [mm-h3-v157](../SOURCES.md#mm-h3-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/minimax.json

[查看配置](../../../../../compute/model-specs/minimax.json) · [接入面说明](../access/model-specs--minimax.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/minimax.json","id":"MiniMax-H3"} -->
```json
{
  "spec": {
    "capabilities": [
      "video_generation",
      "image_to_video",
      "text_to_video"
    ],
    "serviceType": [
      "video_gen"
    ],
    "description": "视频 V2 模型，支持文生视频与多模态参考，768P 或 2K，4 至 15 秒。",
    "extra": {
      "maxVideoDuration": 15
    }
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/minimax.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `MiniMax-H3` | 未声明 / 未声明 | 非计价主数据 | `id`→[mm-h3-v151](../SOURCES.md#mm-h3-v151)、`spec.extra.maxVideoDuration`→[mm-h3-v151](../SOURCES.md#mm-h3-v151)、`spec.description`→[mm-h3-v151](../SOURCES.md#mm-h3-v151) | [minimax-video](../SOURCES.md#minimax-video)、[mm-h3-v151](../SOURCES.md#mm-h3-v151)、[mm-list-v151](../SOURCES.md#mm-list-v151)、[mm-h3-v157](../SOURCES.md#mm-h3-v157)、[mm-facts-v157](../SOURCES.md#mm-facts-v157) | partial | `9b5b5c97ffaf75a14274d97203ec3cd2a87e81bb7b1cb7b22956de7d15a295cc` |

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
