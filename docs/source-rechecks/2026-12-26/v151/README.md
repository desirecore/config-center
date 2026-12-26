# 批次 151 模型证据复核

基于 [v150 主线](https://github.com/desirecore/config-center/commit/2324a7ac2f14a6922002226ebd63558450593af2) 的来源缺口清单，按原文件和大小写敏感的模型 ID 逐条复核。供应商按量、套餐、平台托管和共享规格分别计数。

| 核查清单 | 基线 | 已有部分参数证据 | 撤下接入 | 历史规格 | 仅 ID | 仍待核 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [实际接入](access.md) | 115 | 44 | 16 | 0 | 29 | 26 |
| [共享规格](specs.md) | 177 | 83 | 0 | 40 | 18 | 36 |
| 合计 | 292 | 127 | 16 | 40 | 47 | 62 |

**109 条仍缺参数证据**，其中实际接入 55 条、共享规格 54 条。各行保留具体缺口，包括别名未确认、原厂只公布当前版本、套餐未单列上限、用户账号决定的动态路由和客户端专用协议。仅确认 ID 的条目不提升为参数已核。部分已核仅覆盖型号页中有字段引用的内容，也可能仅覆盖模态、服务类型或推理参数。

## 接入与使用影响

- [Moonshot](../../../model-sources/providers/moonshot/SOURCES.md#2026-12-26-批次-151-逐项复核) 的 K2.5 与六个 V1 旧 ID 已下线。直连撤下 7 项，其他平台的同名入口独立保留。Kimi Code 的 `kimi-for-coding` 现为 K2.8 Preview，按套餐最高 1048576 上下文、默认 max 登记，未公布的输出上限留空。K2.6 和 K2.7 Code 的原厂存量用户安排另设提前复核日。
- [百度千帆](../../../model-sources/providers/baidu/SOURCES.md) 撤下 5 个过期按量型号，增加 ERNIE 5.1、Light DT 1.0 和 5.5 Flash Preview。均为精确国内 ID，不覆盖国际托管版本。[硅基流动](../../../model-sources/providers/siliconflow/SOURCES.md) 撤下两款旧 Qwen，按平台合同新增 Qwen3.8 27B，保留 BGE-M3 免费版本。
- [Stability](../../../model-sources/providers/stability/SOURCES.md) 的图像 API 已退役。保留空预设及旧 ID 清退记录，规则只停用匹配受管 ID、原主机与路径的入口，并保留凭据。自行改写地址的同一提供方不触发整组停用，但其中已撤下的受管模型仍会按 ID 清理。
- [Google](../../../model-sources/providers/google/models/text-embedding-005.md) 的 `text-embedding-005` 属于另一云端协议，移出当前 Gemini Developer API 预设并保留规格。曾显式绑定旧型号的应用应复核回退选择，迁移向量索引前确认新旧向量空间与维度，不能假定兼容。Gemini 3.1 Flash-Lite 正式版改用独立精确规格，不再匹配预览或图像变体。
- [OpenAI](../../../model-sources/providers/openai/SOURCES.md) 的 Codex 窗口和推理档位按订阅资料处理，[Anthropic](../../../model-sources/providers/anthropic/SOURCES.md) 的 Claude Code 默认值与直连区分。[百川](../../../model-sources/providers/baichuan/SOURCES.md) 的总窗口不再兼作最大输出。MiniMax 存量套餐去掉未经确认的日额度。Sonar 和可灵撤去无法证明的固定报价，未将未知费用写成免费。
- [供应商清单](../../../source-gaps/README.md)可查智谱、火山、腾讯、小米、Cohere 等其余渠道。无权访问的控制台参数、私有部署和套餐授权均留待独立核验。原有默认用途未变，新增预设不扩大默认自动路由。

## 兼容性和范围

更新后有 352 条共享规格与 348 条接入。与 v150 相比，移除 16 条接入，新增 4 条接入及 4 条规格。新增的三条百度接入按精确规格解析，硅基流动保持仅本平台有效的独立合同。V2 仍为 candidate，冻结 Schema 不变。

用 DesireCore v10.0.216、217、218、220、225、229 的配置准入、模型匹配、解析器与升级合并逻辑复核。344 条保留接入只发生一处预期绑定变化，即 Gemini 3.1 Flash-Lite 从预览版模式匹配改为正式版精确命中。19 条静态默认用途未改变。模拟只检查预设迁移和绑定，未进行付费账号调用、真实账单、客户向量库迁移或线上应用验收。
