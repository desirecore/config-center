# stable-diffusion-3.5-large：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`stable-diffusion-3.5-large`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**原厂接入**　原厂于 2026-12-10 23:59 EST 停止全部 /v2beta/stable-image 接口。清退图像预设和旧调用名，旧凭据及 URL 留在原接入，不转投其他平台。 [s-retire-v151](../SOURCES.md#s-retire-v151) [s-image-v151](../SOURCES.md#s-image-v151)

**共享规格**　原厂确认 SD 3.5 Large 图像生成能力与 sd3.5-large 调用名。官方云端接口已关闭，权重和独立部署不作同一退役判断。 [s-image-v151](../SOURCES.md#s-image-v151) [s-retire-v151](../SOURCES.md#s-retire-v151)

## 适用接入面

- [原厂历史接入](../access/providers--stability.md)
- [compute/model-specs/stability.json](../access/model-specs--stability.md)

## 批次 157 复核

**`compute/model-specs/stability.json`** 旧图像 API 已退役。仅保留发布权重及历史规格，按量计价与云端调用资格仍独立。 [s-release-v157](../SOURCES.md#s-release-v157)、[s-weights-v157](../SOURCES.md#s-weights-v157)

## 2026-12-26 批次 158 复核

**共享规格** 官方权重名称和历史 API 请求名有各自依据，取消过宽家族匹配。图像 API 退役已由旧接入墓碑处理。 [s-sd35-card-v158](../SOURCES.md#s-sd35-card-v158)、[s-image-end-v158](../SOURCES.md#s-image-end-v158)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/providers/stability.json（历史预设）

[查看配置](../../../../../compute/providers/stability.json) · [接入面说明](../access/providers--stability.md)

移除前的历史配置（不是全部官网确认值；routing 是本仓策略）：

<!-- historical-details: {"config":"compute/providers/stability.json","id":"stable-diffusion-3.5-large"} -->
```json
{
  "serviceType": [
    "image_gen"
  ],
  "capabilities": [
    "image_generation",
    "high_quality",
    "controllable"
  ]
}
```
<!-- historical-details:end -->

<!-- historical-config: compute/providers/stability.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `stable-diffusion-3.5-large` | 未声明 / 未声明 | USD：未声明 / 未声明 | 待核实 | [stability](../SOURCES.md#stability) | pending | `64524c4615b4fdf9b332e192d5875cde2ee001b5a39dba98d682c5e8a6256f4d` |

### compute/model-specs/stability.json

[查看配置](../../../../../compute/model-specs/stability.json) · [接入面说明](../access/model-specs--stability.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/stability.json","id":"stable-diffusion-3.5-large"} -->
```json
{
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "image_generation",
    "high_quality",
    "controllable"
  ],
  "spec.description": "Stable Diffusion 3.5 Large 图像模型。Stability AI 的原厂图像端点已停止，独立部署需单独确认。",
  "match": {
    "exact": [
      "stable-diffusion-3.5-large",
      "sd3.5-large"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/stability.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `stable-diffusion-3.5-large` | 未声明 / 未声明 | 非计价主数据 | `spec.serviceType`→[s-image-v151](../SOURCES.md#s-image-v151)、`id`→[s-sd35-card-v158](../SOURCES.md#s-sd35-card-v158)、`match.exact.1`→[s-image-end-v158](../SOURCES.md#s-image-end-v158) | [stability](../SOURCES.md#stability)、[s-image-v151](../SOURCES.md#s-image-v151)、[s-retire-v151](../SOURCES.md#s-retire-v151)、[s-release-v157](../SOURCES.md#s-release-v157)、[s-weights-v157](../SOURCES.md#s-weights-v157)、[s-sd35-card-v158](../SOURCES.md#s-sd35-card-v158)、[s-image-end-v158](../SOURCES.md#s-image-end-v158) | partial | `ec8bf02bf766cbc2bc1aa24ee156a9bd5356e1dbd9134fd35776db96fa5fd2e3` |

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
