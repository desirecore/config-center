# v157 接入参数、费用与生命周期复核

以 v156 主线 `ab07fa4` 的 554 条部分已核记录为基线。每条结论按配置文件和精确 ID 定位。[实际接入](access.md) · [共享规格](specs.md)

| 范围 | 基线 | 修正配置 | 仅补字段证据 | 撤下接入 | 转为历史 | 复查后保留 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 实际接入 | 288 | 29 | 46 | 3 | 0 | 210 |
| 共享规格 | 266 | 9 | 18 | 0 | 2 | 237 |

- 国际智谱 Coding Plan 按官方支持清单撤下 GLM-4.7、GLM-5-Turbo、GLM-5.2 及旧请求别名。直连按自己的契约维护。[智谱接入](../../../model-sources/providers/zhipu/access/coding-plans--zhipu-coding.md)
- 百炼北京 `qwen3-vl-plus` 于 12 月 30 日停止新购，停服计划为 2027-03-01。OCR 默认迁到同一按量入口的 `qwen-vl-ocr`。默认输出最多 4096 token，标准输入、输出分别为每百万 token 0.3、0.5 元。升级合并可保留用户自选映射。[OCR 配置与来源](../../../model-sources/providers/alibaba/models/qwen-vl-ocr.md) · [映射策略](../../../data-sources/policies/service-map.md)
- OpenRouter 按当前平台目录更新挂牌价，异构路由的窗口和输出采用保守预算。Gemini 3.5 Flash 与 3.7 Flash 的旧请求名仍在转发，这两个接入清除了旧快照费率。[OpenRouter](../../../model-sources/providers/openrouter/SOURCES.md) · [Google](../../../model-sources/providers/google/SOURCES.md)
- 补充百炼嵌入与重排的独立限制、小米 ASR 音频时长计价、Grok 4.3 推理档位和工具费来源。两条已无接入绑定的 DeepSeek 旧规格转为历史识别。[百炼](../../../model-sources/providers/alibaba/SOURCES.md) · [小米](../../../model-sources/providers/xiaomi/SOURCES.md) · [DeepSeek](../../../model-sources/providers/deepseek/SOURCES.md)

本批新增一条 OCR 接入和一条对应规格，现行目录共 286 条实际接入、355 条共享规格。公开报价、账号权益及实际调用分属不同证据范围。227 条部分已核记录仍有已配置关键字段缺少官方对应证据，其他未公开参数见型号页。[现行缺口清单](../../../source-gaps/README.md)
