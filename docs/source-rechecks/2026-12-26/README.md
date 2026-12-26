# 2026-12-26 模型预设核查

后续清理与迁移见[批次 150](v150.md)。剩余 292 条记录的逐项结果见[批次 151](v151/README.md)。其余 109 条的复核与升级影响见[批次 152](v152/README.md)。百度精简与方舟公告复核见[批次 153](v153.md)。火山引擎精简与其余缺口见[批次 154](v154/README.md)。剩余 13 条和近期停服接入见[批次 155](v155/README.md)。最后两条记录的移除见[批次 156](v156.md)。554 条已具部分证据的记录见[批次 157](v157/README.md)。剩余 227 条参数和费率缺口见[批次 158](v158/README.md)。剩余 104 条证据缺口见[批次 159](v159/README.md)。停服清退规则与升级影响见[批次 160](v160.md)。旧版图像回退见[批次 161](v161.md)。显式旧图像绑定的自动回退规则见[批次 162](v162.md)。下文为批次 149 的历史记录。

主线 `35d778a` 和运行时 `05f1235` 的预设版本均为 148。批次 149 新增 17 条共享规格和 16 条接入，移除 17 条旧接入。更新后共有 342 条共享规格、30 个 Provider、11 个套餐和 376 条接入。V2 继续保持 candidate。用途映射未改，新型号不参与默认自动路由。

## 新增接入

| 入口 | 模型 | 适用范围 |
| --- | --- | --- |
| [Google](../../model-sources/providers/google/models/gemini-helium.md) | Gemini Helium | 原生窗口 1048576、单次输出 65536。默认 high，当前客户端仅暴露 minimal、low、medium、high。 |
| [百炼 Token Plan](../../model-sources/providers/alibaba/SOURCES.md#2026-12-26-增量核查) | Qwen4-35B-A3B、DeepSeek V4.1 Flash 1214、GLM-5.4 | 北京套餐按额度扣费。仅声明公告列明的能力。窗口和输出采用本地规划值，套餐的独立上限及工具支持待核。 |
| [Kimi Code](../../model-sources/providers/moonshot/models/k3.2-flash.md) | K3.2 Flash | 套餐使用 `k3.2-flash`，默认 high，输出上限未公布。原厂开放平台未预置。 |
| [MiniMax](../../model-sources/providers/minimax/models/minimax-m4-highspeed.md) | M4 Highspeed | 国内按量 API 使用 CNY 10/40/0.6 每百万 token，分别为输入、输出、缓存读。未加入套餐。 |
| [火山方舟](../../model-sources/providers/volcengine/SOURCES.md#2026-12-26-增量核查) | 豆包 Seed 2.2 Turbo、Coze 2.2 Turbo | 分别使用带 261215 后缀的精确 ID。支持 1048576 窗口和 262144 输出，独立记录音频输入与缓存费用。 |
| [OpenRouter](../../model-sources/providers/openrouter/SOURCES.md#2026-12-26-增量核查) | Claude Opus / Sonnet 5.6、Gemini Helium、Kimi K3.2 Flash、Hy4.1 Flash、Mistral 5 Flash / Nano、DeepSeek V4.1 Flash 1214 | 使用公开端点的保守预算和美元挂牌价。不同路由可能适用不同的缓存、折扣和工具限制。 |

- [Claude 5.6](../../model-sources/providers/anthropic/SOURCES.md#2026-12-26-增量核查) 的原厂 API 和订阅仍需验证历史前缀与思考签名，未新增直连或订阅预设。OpenRouter 使用 Chat Completions。已用 pi-ai 1.10.0 的消息转换函数和合成数据核对同一型号连续调用工具时保留完整 `reasoning_details` 与工具 ID。切换路由、历史压缩和真实签名待账号验收。
- [Mistral 5](../../model-sources/providers/mistral/SOURCES.md#2026-12-26-增量核查) 的原厂 1M/256K 按十进制登记，思考内容块的客户端适配待验。托管端点公开上限为 1048576/262144。[腾讯 TokenHub](../../model-sources/providers/tencent/models/hy4-flash.md) 的 Hy4.1 Flash 沿用 `hy4-flash`，OpenRouter 使用 `tencent/hy4.1-flash`。
- 仅登记规格的型号包括 [GPT-6.2 Cyber、GPT-Live 1.2](../../model-sources/providers/openai/SOURCES.md#2026-12-26-增量核查)、[Gemini Live 1、Live Duplex 1、Decision 2 和 Lyria 4](../../model-sources/providers/google/SOURCES.md#2026-12-26-增量核查) 以及 [MiniMax Internal](../../model-sources/providers/minimax/models/minimax-internal-model.md)。这些型号依赖专门权限、协议或消息回放能力。

## 旧预设与计价

- [Google](../../model-sources/providers/google/SOURCES.md#2026-12-26-增量核查) 直连 Argon 已转发至 Carbon，由 Carbon 接替第一项。OpenRouter 仍有独立端点。四款 Flash 移除采样默认值，3.5 Flash-Lite 默认改为 minimal。3.5 和 3.7 Flash 兼容 ID 转发后的结算未单独确认，保留原有价格快照。
- [DeepSeek](../../model-sources/providers/deepseek/SOURCES.md#2026-12-26-增量核查) 直连保留滚动 ID `deepseek-flash`，移出旧 Flash 和视觉实验版。V4 Pro 修正峰谷价，托管 1214 快照与滚动 ID 分开。
- [MiniMax](../../model-sources/providers/minimax/SOURCES.md#2026-12-26-增量核查) 移除国内 M2.5、M2.7 各两款、Music 2.5 和 2.5+，以及套餐中转发的两款 M2.7。[小米](../../model-sources/providers/xiaomi/SOURCES.md#2026-12-26-增量核查) 移除 MiMo V2.5 Pro，保留独立语音型号。
- [Codex](../../model-sources/providers/openai/SOURCES.md#2026-12-26-增量核查) 通用订阅预设移出 GPT-5.6 Sol 和 Terra，保留 Luna。迁移例外由账号策略决定。[xAI](../../model-sources/providers/xai/SOURCES.md#2026-12-26-增量核查) 移除 Grok Build 0.1，修正 Grok 4.20 窗口及三款 Grok 的长输入阶梯价。
- OpenRouter 的 `tencent/hy4-preview` 和 `baidu/ernie-5.5-flash-preview:free` 本次均缺席公共目录，精确端点返回 404。仅移除该平台预设。20 条存量记录更新费用或缓存项，动态路由 Auto 仍省略单价。
- Mistral Large 4 直连不再接受 none，支持 low、medium、high，默认 high。托管预设仅提供双方均列出的 high。原厂流式思考块的显示仍需实测。另修正 Claude Sonnet 5.5 原厂缓存读和火山 Seed Evolving 的音频与缓存费率。

## 验证边界

- 使用 DesireCore v10.0.216、v10.0.217、v10.0.218、v10.0.220、v10.0.229 标签的配置准入代码、Schema、匹配器和解析器复核。五版均接受配置，376 条解析结果与生成的对照摘要一致，360 条保留接入的绑定未变。
- 17 条新增规格中的 27 个精确名称均唯一命中。16 条新增接入中 15 条在 V1 精确命中。Kimi Code 的短名刻意与全局匹配隔离，避免误填原厂输出上限。其 V2 接入显式绑定共享规格，并将套餐输出上限保留为未知。
- 本次仅核对所列官方资料、公共 API 和本地契约。未实测收费请求、订阅账号、客户端界面、线上同步或实际结算。
