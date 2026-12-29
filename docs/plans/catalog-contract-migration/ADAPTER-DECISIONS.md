# 原生协议适配核查决定

文本决策连接的九个候选型号、旧客户端路径差异和下发验收见[文本决策连接](SYSTEM-ONE.md)。

本次是源码注册/真实派发路径核查，未作账号或媒体生成实测。机器明细：[ADAPTER-DECISIONS.json](ADAPTER-DECISIONS.json)。

openai-responses/openai-completions只声明通用对话协议。Realtime WebSocket/实时翻译、原生图像/视频任务、批量ASR/TTS各有不同endpoint、请求/响应和流式状态机；同域/Bearer认证或同名apiFormat不证明模型协议适配。

- 2026-12-26 批次 154 撤下火山同传、实时语音、声音复刻和翻译四个未适配入口，其余 23 条原生协议门控保持不变。移除后旧版解析器仍能回退到普通对话，见[升级影响](../../source-rechecks/2026-12-26/v154/README.md)。

- 2026-12-26 批次 152 撤下两个可灵视频标识，原始 26 条中的 23 条仍标为未适配。另新增火山同传、实时语音、声音复刻和翻译四条未适配标记，共 27 条。旧客户端的弃用提示和默认映射调整无法阻止所有显式调用，见[升级边界](../../source-rechecks/2026-12-26/v152/README.md)。

- 2026-12-26 批次 151 移除已退役的 Stability 图像入口。原始 26 条记录中，25 条继续受未适配标记保护，1 条由受管入口退役规则和型号 tombstones 处理。历史清单保留供回归对照。

- 2026-12-18 TypeSafe System One：客户端已进入结构化文本决策适配开发，未发布正式版本或作账号实测。配置中心保持 V1 真实 `system-one` 协议和最低版本候选 `10.0.224`；发布前核实实际包含适配器的客户端 tag。冻结 V2 协议枚举暂不表达 System One，candidate 中三条 Jev 接入为 unknown，V2 正式发布前按真实客户端 Schema 和实际适配能力重新核查。

- 2026-11-02 解除 8 条 MiniMax TTS（直连 6 条、套餐 2 条）：客户端新增 `minimax-t2a-http` 适配器，规格声明语音协议；当前共 26 条，其中 ASR/TTS 2 条。未做账号调用。
- 2026-11-01 解除两条ASR：`whisper-large-v3` 补精确规格与语音协议；dashscope 的 `paraformer-v2` 只有公网URL异步转写，移出接入面，由 `fun-asr-realtime` 替换。下文的 12 条与数量是 2026-10-03 核查时的记录，当前清单以 JSON 为准（共 34 条，其中 ASR/TTS 10 条）。
- 3条Realtime、21条媒体和12条ASR/TTS接入确认当前没有对应注册适配器，保留候选信息，标记protocol unsupported；不猜最低版本。
- 图像/视频工具在findProvider后按实际provider slug查getAdapter，undefined立即返回失败，没有通用Provider.apiFormat兜底。
- Speech Registry仅TTS/ASR；OpenAI兼容表只tts-1/tts-1-hd/whisper-1，三个Realtime型号既不在兼容表，也无独立session/WebSocket/翻译实现。
- 已注册MiniMax/火山/百炼视频、云/NewAPI图像视频、六类语音协议未因本清单被误关。新型号是否完全符合这些已注册协议仍需其单型号协议/账号验收，当前核查没有把provider slug注册当全部型号实测。

| 配置 | 型号 | 缺少适配 |
| --- | --- | --- |
| `compute/providers/dashscope.json` | `qwen-image-3.0` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `qwen-image-3.0-pro` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `wan2.7-image-pro` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `wan2.7-image` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `wan2.6-t2i` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `wan2.2-t2i-plus` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `wan2.2-t2i-flash` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `qwen-image-2.0-pro` | no-registered-image_gen-provider-adapter |
| `compute/providers/dashscope.json` | `qwen-image-2.0` | no-registered-image_gen-provider-adapter |
| `compute/providers/kling.json` | `kling-v3` | no-registered-video_gen-provider-adapter |
| `compute/providers/kling.json` | `kling-v2-5-turbo` | no-registered-video_gen-provider-adapter |
| `compute/providers/kling.json` | `kling-v2-5-turbo-pro` | no-registered-video_gen-provider-adapter |
| `compute/providers/kling.json` | `kling-v2` | no-registered-video_gen-provider-adapter |
| `compute/providers/kling.json` | `kling-v2-master` | no-registered-video_gen-provider-adapter |
| `compute/providers/openai.json` | `gpt-image-2.5-sunburst` | no-registered-image_gen-provider-adapter |
| `compute/providers/openai.json` | `gpt-image-2.5-flare` | no-registered-image_gen-provider-adapter |
| `compute/providers/openai.json` | `gpt-image-2` | no-registered-image_gen-provider-adapter |
| `compute/providers/openai.json` | `gpt-realtime-2.1` | no-model-specific-realtime-adapter |
| `compute/providers/openai.json` | `gpt-realtime-2.1-mini` | no-model-specific-realtime-adapter |
| `compute/providers/openai.json` | `gpt-realtime-translate` | no-model-specific-realtime-adapter |
| `compute/providers/stability.json` | `stable-diffusion-3.5-large` | no-registered-image_gen-provider-adapter |
| `compute/providers/xiaomi.json` | `mimo-v2.5-tts-voicedesign` | missing-speech-profile-and-compatibility |
| `compute/providers/xiaomi.json` | `mimo-v2.5-tts-voiceclone` | missing-speech-profile-and-compatibility |
| `compute/coding-plans/dashscope-token-plan.json` | `wan2.7-image-pro` | no-registered-image_gen-provider-adapter |
| `compute/coding-plans/dashscope-token-plan.json` | `wan2.7-image` | no-registered-image_gen-provider-adapter |
| `compute/coding-plans/dashscope-token-plan.json` | `qwen-image-3.0-pro` | no-registered-image_gen-provider-adapter |

## 真实派发证据

- `packages/agent-service/src/media/adapters/registry.ts`：getImageAdapter/getVideoAdapter只查映射。
- `packages/agent-service/src/builtin-tools/generate-image.ts`：execute调用后无adapter立即返回失败。
- `packages/agent-service/src/builtin-tools/generate-video.ts`：同样无adapter返回失败。
- `packages/speech-core/src/providers/index.ts`：六类已注册ASR/TTS协议。
- `packages/speech-core/src/model-compatibility.ts`：精确OpenAI语音兼容表，不含Realtime。
- `packages/agent-service/src/speech/speech-resolver.ts`：无speech profile/兼容项时fail，不猜协议。

源文件路径相对客户端工作区 `/Users/wangyi/.codex/worktrees/catalog-contract-client/desirecore`；机器清单保存实际读取文件摘要，便于适配新增后重新核查。

ASR/TTS额外12条由实际recognize/synthesize → resolveSpeechCompute → resolveProfile核实：无显式modelOrigin/speech且兼容表精确/前缀均不命中，立即报missing_model_profile。包括paraformer-v2、whisper-large-v3、MiniMax六种speech版本（含两条套餐副本）和MiMo voicedesign/voiceclone。不是据供应商slug缺失推断；也未发现local-whisper按名称另走本地执行的特殊分派。默认service-map引用whisper-large-v3仍须完成实际profile适配，不能仅凭默认映射声明ASR可用。

<a id="decision-v167"></a>

## 批次 168 文本决策协议与客户端版本

百炼北京体验域名、博查 Jev 和蚂蚁数科使用各自的密钥引用与独立连接，由 `metadata.v1Connection` 向 V1 投影 `system-one`。硅基流动、火山方舟保留原连接和版本要求，只在决策型号的 `metadata.recordedExtra` 中声明 `apiFormatOverride`。方舟另需配套客户端切换到北京的 `/api/v1/systemone` 并携带 `ark-beta-systemone-api: true`。这些型号仅声明 decision 用途。V2 冻结协议枚举仍缺该适配器，维持 `unknown`、禁止调用与自动路由。

九个型号各自声明 `requiredClientVersion`，百炼、博查和蚂蚁数科的三条独立连接也声明 10.0.236。硅基流动与方舟只在决策型号上设置门槛。TypeSafe Jev 沿用原门槛。批次 168 将五家预置从 #164 的暂存区移到正式作者目录，来源校验直接读取编译后的 V1 文件。

2026-12-29 核验首个兼容正式版 [v10.0.236](https://github.com/desirecore/desirecore/releases/tag/v10.0.236) 已包含 [客户端适配 #10059](https://github.com/desirecore/desirecore/pull/10059)，对应提交 `fd494c734ab`。核对了 [三平台发行产物](https://github.com/desirecore/agent-os/releases/tag/v10.0.236) 和更新清单，通过范围请求确认安装包可下载。发布复核时主备 stable 通道均启用，Windows、macOS 与 Linux 的目标为 10.0.238，比例 100%。逐型号门槛以首个支持版本为准。

使用正式标签中的客户端可用性判断核对九个型号，10.0.235 全部返回 `client-update-required`，10.0.236 和 10.0.238 均通过版本门槛。用两个新版标签的服务识别和传输适配器逐条检查用途、路径及方舟请求头，并对照混合连接中的旧型号。未向供应商发起计费请求。老客户端可能同步到目录记录，客户端在选择和执行时按版本拦截。离线客户端在后台同步成功后才会看到更新。
