# gemini-3.1-flash-lite-image：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`gemini-3.1-flash-lite-image`。
- 2026-10-03 迁移时保留原记录，后续仅复核下列字段。

## 2026-12-26 批次 151 核查

**共享规格**　型号页分别列出最大输入 65536 与最大输出 4096。V2 记录独立输入，V1 保留输出，未假定总窗口。此型号支持 minimal 和 high 思考。仅登记规格。 [g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151)

## 适用接入面

- [compute/model-specs/google.json](../access/model-specs--google.md)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### compute/model-specs/google.json

[查看配置](../../../../../compute/model-specs/google.json) · [接入面说明](../access/model-specs--google.md)

当前配置详情（不是全部官网确认值；routing 是本仓策略）：

<!-- source-details: {"config":"compute/model-specs/google.json","id":"gemini-3.1-flash-lite-image"} -->
```json
{
  "spec.maxOutputTokens": 4096,
  "spec.serviceType": [
    "image_gen"
  ],
  "spec.capabilities": [
    "chat",
    "vision",
    "image_generation",
    "image_editing",
    "tool_use"
  ],
  "spec.supportsReasoning": true,
  "spec.releasedAt": "2026-06-30",
  "spec.description": "Nano Banana 2 Lite，Google 面向高吞吐图像生成与编辑的轻量模型",
  "match": {
    "exact": [
      "gemini-3.1-flash-lite-image"
    ]
  }
}
```
<!-- source-details:end -->

<!-- source-config: compute/model-specs/google.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| `gemini-3.1-flash-lite-image` | 未声明 / 4096 | 非计价主数据 | `id`→[g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151)、`spec.maxOutputTokens`→[g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151)、`spec.serviceType`→[g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151)、`spec.supportsReasoning`→[g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151) | [google-models](../SOURCES.md#google-models)、[g-gemini-3-1-flash-lite-image-v151](../SOURCES.md#g-gemini-3-1-flash-lite-image-v151) | partial | `3e9c950ac0e17162a950bb232a529775b8ced6fab4854993bb8e1432240f1da2` |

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
  "supplier": "google",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
