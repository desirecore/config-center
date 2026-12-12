# 2026-12-12 模型数据核查

远端 `main` 基线为 `afedac6`，远端 `runtime` 为 `287182a`，两个 manifest 都是 145。工作区预设更新为 146，共 322 条共享规格与 374 条接入。新增可调用预置仍由用户手动选择，媒体型号仅登记精确规格。V2 保持候选状态。

## 新增规格与接入

| 模型 | 新接入 | 关键合同 |
| --- | --- | --- |
| [GPT-6.3 Astra](../../model-sources/providers/openai/models/gpt-6.3-astra.md) | OpenAI API、ChatGPT 登录的 Codex、OpenRouter | 原厂窗口 1050000、独立最大输入 922000、最大输出 128000。原厂预设走 Responses。Codex 默认窗口 272000，输出 128000 为本仓规划预算。 |
| [MiniMax M4](../../model-sources/providers/minimax/models/minimax-m4.md) | 国内按量 API、M Plan、OpenRouter | 国内 Messages 输出上限 262144，套餐预设用 131072 预算，OpenRouter 公共端点的上限为 524288。国内 Standard 为 CNY 5/20，缓存读 0.30 每百万 token。 |
| [GLM-5.4](../../model-sources/providers/zhipu/models/glm-5.4.md) | 智谱国内按量 API、Z.AI 国际 Coding Plan、OpenRouter | 国内 1M/128K 按十进制换算，Anthropic 接入通过 adaptive thinking 表达强度。国内按量 CNY 8/28，缓存命中 2 每百万 token。国际套餐使用独立额度，512000 是本仓保守窗口预算。 |
| [Qwen4-35B-A3B](../../model-sources/providers/alibaba/models/qwen4-35b-a3b.md) | 百炼北京按量 API、OpenRouter | 百炼总窗口 1000000。思考与非思考有独立上限，预置采用共同的 128000 输出预算。北京 CNY 0.4/2.4，缓存读 0.02 每百万 token。 |
| [Gemini 4 Neon](../../model-sources/providers/google/models/gemini-4-neon.md) | Google Gemini API、OpenRouter | 原厂统一窗口 1048576，GenerateContent 单次输出 65536。原生采用 low/medium/high，默认 high。Standard USD 3/15，缓存读 0.15 每百万 token。 |
| Gemini Nano Banana 3、Gemini Transcribe 1、Gemini Transcribe Live 1、Gemini 4 Live、Gemini 4 Live Translate | 共享规格 | 按各自型号页记录独立的输入和输出上限、模态与服务类型。媒体 HTTP 或 WebSocket 适配待验。[Google 来源目录](../../model-sources/providers/google/SOURCES.md#2026-12-12-增量核查) |

OpenRouter 的挂牌价、各路由限额和工具限制分别核对。使用多路由共同预算的 GLM-5.4、Qwen4-35B-A3B 和 Neon 保留具体取值依据。实际分派与结算取决于所选路由。[OpenRouter 来源目录](../../model-sources/providers/openrouter/SOURCES.md#2026-12-12-增量核查)

## 现有型号修正

- OpenAI API 的 `gpt-5`、`gpt-5-mini`、`gpt-5-nano`、`gpt-5-pro`、`o3`、`o3-pro` 到达 12 月 11 日公告停服日。删除六条原厂 API 预置，同时登记这六个 ID 和六个官方日期快照。共享历史规格与原核验记录保留。[OpenAI API 停服表](https://developers.openai.com/api/docs/deprecations#upcoming-deprecations)
- Google 自 12 月 1 日把 Gemini 2.5 Pro 和 Gemini 2.5 Flash 分别转发到已配置的 Gemini 3.8 Flash 和 Gemini 3.5 Flash-Lite。Google 直连移除两个旧选择并登记 tombstones。Gemini 4 Carbon、Argon 的 Standard 费率均更新为每百万 token USD 4/20/0.20（输入、输出、隐式缓存读）。Argon 将从 12 月 15 日起由上游转发到 Carbon，本批保留该直连。Omni 1.1 已转发到 1.2，记录该事件。Google 2027 年 1 月 12 日生效的缓存新规仍按未来公告处理。[Google API 发布说明](https://aistudio.google.com/docs/changelog)
- 百炼 Token Plan 公告记录 Qwen4-Max-Preview 于北京时间 11 月 25 日 10:00 实际下线，旧 ID 继续转发到正式版。保留旧预览的计划窗口及精确标识，同时记录实际转发时间。[Token Plan 更新记录](https://help.aliyun.com/zh/model-studio/token-plan-product-updates)

## 验证范围

- V1 投影、V2 候选目录、冻结 Schema、模型来源、数据来源和运行时来源通过仓库校验。
- DesireCore v10.0.216、v10.0.217、v10.0.218 和 v10.0.220 标签中的 Schema 均接受 40 份 Provider/套餐配置、322 条共享规格及 V2 候选目录。
- v10.0.218 客户端匹配器确认 361 条保留接入的匹配结果一致，13 条新增接入均精确命中。该版本的纯 resolver 与 374 条目录对照结果一致。完整的 190 项仓库测试在本机临时副本中通过。
- MiniMax 新旧国内域名的公共 Messages 端点都返回鉴权要求。付费 API、订阅账号、客户端界面与后台拉取待验。
