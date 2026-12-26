# v158 剩余字段与费率复核

以 v157 的 227 条配置字段证据缺口为基线。逐条结论列出原文件、精确型号、官方来源及剩余字段。[实际接入](access.md) · [共享规格](specs.md)

| 范围 | 基线 | 修正配置 | 仅补字段证据 | 转为历史 | 复查后保留原记录 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 实际接入 | 124 | 42 | 30 | 0 | 52 |
| 共享规格 | 103 | 48 | 21 | 12 | 22 |

本批后，104 条现行记录仍有配置字段缺少对应的官方证据，其中实际接入 74 条、共享规格 30 条。各型号页注明兼容预算、公开价格及账号权限边界。[当前缺口清单](../../../source-gaps/README.md)

- 百炼向量模型按北京 API 的单条输入限制设置预算。智谱国内按量、国际 Coding Plan 和 OpenRouter 的窗口与输出分开维护。GLM-5.3 国际套餐保留原客户端预算，OpenRouter 采用该平台公开端点的 131072 输出。[百炼](../../../model-sources/providers/alibaba/SOURCES.md) · [智谱](../../../model-sources/providers/zhipu/SOURCES.md) · [OpenRouter](../../../model-sources/providers/openrouter/SOURCES.md)
- 撤去未获原厂证明的固定采样值。百川四款模型的按量和 Plus 搜索费与官方一致。讯飞最大输入、最大输出按端点记录，并在 V1 保留必要的输入预算。[百川](../../../model-sources/providers/baichuan/SOURCES.md) · [讯飞](../../../model-sources/providers/xunfei/SOURCES.md)
- 核实 Cohere 两款 Chat 模型的标准费率，清除 Embed 4 兼容端点缺证的费率。硅基流动 BGE-M3 保持免费输入，移除输出占位。[Cohere](../../../model-sources/providers/cohere/SOURCES.md) · [硅基流动](../../../model-sources/providers/siliconflow/SOURCES.md)
- 12 条已经退场的旧规格来源转为历史。30 天内的公开停服记录按端点和日期别名复核，本批所查的已退场入口此前已清退。保留 286 条实际接入和 355 条共享规格。[期限登记](../../../data-maintenance/supplier-reviews.json)

以 v10.0.216、217、218、220、225、229 客户端代码核验准入、规格匹配、解析和预设合并。账号权益、实际用量和账单仍需独立实测。
