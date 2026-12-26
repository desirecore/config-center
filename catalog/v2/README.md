# V2作者数据

`catalog.json` 是迁移后的唯一模型/接入作者数据。`field-decisions.json` 为149路径静态消费核查记录，`retirements.json` 为独立退役注册（若存在）。编译器只读取这里，不从旧Provider再次推导。

- `node scripts/catalog-v2/compile.mjs` 生成 `compute/v2/catalog.json`、版本manifest、诊断、`compute/v2/compatibility/**`，并将同一冻结V1投影发布到根 `compute/providers`、`compute/coding-plans`、`compute/model-specs` 正文。索引、manifest、来源记录仍按各自维护规则更新，编译器不重写。
- `node scripts/catalog-v2/compile.mjs --check` 校验可复现结果、根V1完整字段与canonical投影一致、frozen schema、旧键回流、绑定和覆盖说明。根V1任何手工数值更改都会失败，不能将那里作为第二个作者位置。根文件已有序列化不影响语义一致时保留，避免无意义的key顺序变更。
- `migrate.mjs --write --client-root <client repo>` 是首次摄取工具，**不能作为日常编译入口**。重新摄取会丢掉人工canonical编辑，必须先保存基线、review差异；当前批次允许在并行官网规格修正结束后重新摄取一次。

当前 `publication.state=candidate` 与 `requiredClientVersion=null` 是刻意失败关闭，尚未启用线上V2。正式发布版本和行为验收后才能将发布状态及最低版本一起更新；未知协议/动态身份不能借发布变成精确可调用。

2026-12-18 数据批次 148（JEV 预置）：新增 TypeSafe Jev 三个固定版本决策模型，以及 System One 接入。当前冻结 V2 协议枚举未包含 `system-one`，作者目录仅通过 `access.metadata.v1Connection.apiFormat` 投影到 V1 Provider，编译的候选 V2 不宣称该协议可调用。V1 的 `requiredClientVersion=10.0.224` 是首个包含 System One 适配器的客户端发布版本候选。经用户确认先发布此预置，现有正式客户端最高版本 10.0.223 受版本门控。客户端发版前必须核对正式安装产物是否包含 System One 适配器；实际首个适配版本变化时，须在不含适配器的版本发版前更新该字段。该提供方初始关闭，用户配置凭据后自主选择，默认用途映射沿用原配置。同一协议的新增型号或提供方仍由配置中心作者目录维护。

2026-10-28 数据批次 134：新增 7 个精确原厂型号、18 条接入记录，并将 MiniMax 套餐已下线的 Preview 预置替换为正式版，当前共 293 条规格、353 条接入。原厂、订阅与 OpenRouter 的窗口、输出、推理和计价分别维护；新型号不加入默认自动路由。下文的 340 条是初次迁移核对范围，当前编译器实际对照全部 353 条。

2026-11-01 数据批次 135：语音识别预置可用化，新增 3 个精确规格（`fun-asr-realtime`、`gpt-transcribe`、`whisper-large-v3`）与 1 条净增接入（`gpt-transcribe`；`fun-asr-realtime` 替换 dashscope 的 `paraformer-v2`，后者写入 tombstones、规格保留），当前共 296 条规格、354 条接入。

2026-11-02 数据批次 136：MiniMax 六个 speech 规格声明 `minimax-t2a-http` 协议与预置音色，解除 8 条接入的未适配标记；规格与接入数量不变。

`access.metadata.v1Connection` 放只进 V1 Provider 投影的连接字段：已发布客户端的 V2 连接 Schema 为 `additionalProperties: false`，未知键会让整份配置中心数据被拒收（`算力目录Schema不兼容当前客户端`）。目前只有本地 Whisper 的 `credentialMode`。编译产物删除这个键，等客户端 V2 Schema 接受并铺开后再移入 `connection`。

模型解析忽略记录性 metadata。V1 布局及历史未消费 extra 保存在 canonical metadata，完整回投影。运行时产物删除布局信息。接入线上方言的显式声明见下节。迁移不刷新官方核验日期或提升 proof 等级。价格币种和原数值保持，复杂价阶和注释保留 sourceKey 与源单位。

客户端用户配置迁移不由这个仓库对用户磁盘执行，由客户端迁移器保留秘密、用户覆写与一次回滚基线；本工具只迁移受管作者数据。

## 实施后的执行边界

- `access-local` / `dynamic` 是明确的接入合同，不虚构原厂Spec。已知适配器上的现存显式模型可手动调用；保留全部340条记录，禁止Spec/family继承、Smart自动路由。未知/未实现适配器仍门控，不将无Spec条目静默丢弃。
- 原厂硬约束（强制思考、拒绝采样、拒绝强制tool_choice）不能被接入false放松。未核的更大输入/窗口/输出不突破已核Spec限制；保留原候选与pending解释，只允许本次已核的独立平台合同扩大。
- `protocolProfiles` 保存严格作用于指定协议的合同，例如8条adaptive thinking仅适用于anthropic-messages。V1 adaptive副本从profile生成，动态云目录的精确身份也必须经过同一协议resolver。
- 只有执行性 `lifecycle.retiredAt` 会按UTC日00:00门控；旧且缺字段证明的日期保存在 `metadata.recordedFacts`，不冒充正式停服执行证据。Nano官网退役日期已纳入执行性生命周期。
- `compute/v2/resolver-parity.json` 为真实340条配置生成消费摘要；其中999.0.0/0.0.0只用于测试，不是实际发布或最低版本。客户端用相同纯resolver与固定时间验证，不能维护第二套不同算法。

## 日常修改顺序

2026-12-26 批次 159 复核 104 条字段缺口，按渠道维护窗口和预算，收窄退场型号匹配。见[本批核查](../../docs/source-rechecks/2026-12-26/v159/README.md)。

2026-12-26 批次 158 复核剩余参数和价格，保留渠道独立的窗口、输出与费率。见[本批核查](../../docs/source-rechecks/2026-12-26/v158/README.md)。

2026-12-26 批次 157 复核 554 条记录，补录价格、参数、可用范围与清退依据。见[来源与升级影响](../../docs/source-rechecks/2026-12-26/v157/README.md)。

2026-12-26 批次 156 有 354 条规格和 288 条接入。摩尔线程旧套餐只保留清退标识和连接配置，DesireCore 的共享规格清空。见[变更与升级影响](../../docs/source-rechecks/2026-12-26/v156.md)。

2026-12-26 批次 155 有 355 条规格和 289 条接入。撤下 15 条预设，个人 Infini 编码套餐按受管入口及原始地址限定停用，保留凭据。Luna Reserve 与摩尔线程旧套餐退出常规选择。见[本批核查与升级影响](../../docs/source-rechecks/2026-12-26/v155/README.md)。

2026-12-26 批次 154 有 355 条规格和 304 条接入。火山按量和个人套餐各保留四条预设，退休标识和精简项按接入登记。见[复核汇总与升级影响](../../docs/source-rechecks/2026-12-26/v154/README.md)。

2026-12-26 批次 153 有 355 条规格和 334 条接入。百度千帆套餐仅保留动态控制台选型，九条固定型号在该入口登记 tombstones。见[升级与回退说明](../../docs/source-rechecks/2026-12-26/v153.md)。

2026-12-26 批次 152 有 355 条规格和 343 条接入。核查 109 条来源缺口，撤下 6 条接入，新增独立的夸娥云入口。四条火山专用协议接入标为未适配，新装不再默认指定同传。见[本批复核与升级影响](../../docs/source-rechecks/2026-12-26/v152/README.md)。

2026-12-26 批次 151 有 352 条规格和 348 条接入。核查 v150 的 292 条来源缺口，按入口撤下 16 条旧记录，新增 4 条接入。旧预设向量索引和已显式指定的型号需留意回退差异。见[本批复核与迁移边界](../../docs/source-rechecks/2026-12-26/v151/README.md)。

2026-12-26 数据批次 150 含 348 条规格和 360 条接入。已下线的腾讯按量入口仅保留受管清退记录，新 TokenHub 提供方不复用旧 ID 或凭据。接入级停服提醒只用于巡检。见[迁移说明](../../docs/source-rechecks/2026-12-26/v150.md)。

2026-12-26 数据批次 149 含 342 条规格、376 条接入。新增 16 条手动接入，17 条旧预设按各入口分别移除。Kimi Code 短名仅在套餐内绑定。详见[本轮核查](../../docs/source-rechecks/2026-12-26/README.md)。

2026-12-12 数据批次 146：新增 10 条共享规格、13 条接入，共 322 条规格和 374 条接入。移除到期的六款 OpenAI API 预置和已转发的两个 Gemini 2.5 预置，更新 Gemini 4 Carbon、Argon 的直连价格。五款 Google 媒体型号仅登记规格。详见 [来源核查](../../docs/source-rechecks/2026-12-12/README.md)。

2026-11-18 数据批次 141：新增 GPT-6.2 Sol/Astra 两条精确规格及八条接入，当前共 311 条规格、373 条接入。原厂 API 显式投影 Responses 协议；订阅默认窗口为 Sol 500000 / Astra 272000，独立输入/输出限制与硬默认未被官方单列的部分保留未知，128000 输出仅作本仓规划策略。OpenRouter Pro 使用平台直接 listing 合约、access-local 且不造原厂 Pro 身份。所有新条目追加、不改变默认首匹配，V2 继续 candidate；不扩展 Ultra/Ultrafast 枚举或冒称可选长缓存已适配。

2026-11-16 数据批次 140：增加 13 个精确规格与 11 条接入，当前共 309 条规格、365 条接入。Qwen4 Max 的 API/Token Plan、Gemini 4 Carbon/Hydrogen 原生接入，以及七条 OpenRouter 接入分别维护限制与计价。百度两条托管入口保留为 access-local，不推定国内 API ID。Fable 5.2、HY4 Flash 及五个媒体型号仅补规格；不将尚未验收的历史消息合同、端点或媒体协议视为已适配。新型号不加入默认自动路由，V2 继续保持 candidate。

只编辑 `catalog/v2` 中相应事实、接入覆盖或计价，运行 `npm run catalog:compile` 同步根V1与V2产物；随后更新对应官方来源记录、规格索引缓存标记及发布manifest，运行全套校验。禁止改根Provider/Spec后通过重新import制造双写或提升证明等级。`catalog:check` 会拒绝根V1漂移；用户本地compute与秘密不在生成范围。

2026-12-07 数据批次 145：撤回 144 写入的 `wireCompat`（desirecore#7154 回归）。V2 目录仍是 candidate，10.0.218 及更早的客户端回退到根 V1 Provider 记录，并按当时的 `computeProviderSchema`（`additionalProperties: false`）严格校验，多出的 `wireCompat` 会让整份运行数据被拒收。所以根 V1 记录、`compute/v2/compatibility` 投影与冻结 Schema `schemas/provider.schema.json` 都恢复到 143 的内容。这些声明与客户端种子表取值一致，撤回后 10.0.219 起的客户端回落到种子表，出站行为不变。根 V1 记录与冻结 Schema 不得新增字段，`npm run check:frozen-schemas` 会拦截。

### 预置 Provider 的 OpenAI 线上方言

自批次 147 起，`access.metadata.wireCompat` 随 `compute/v2/catalog.json` 发布。已有客户端接受开放的 metadata 并继续使用种子表。支持该声明的客户端校验 Provider ID 和来源 slug，再登记声明。candidate 继续使用 V1 的 Provider、套餐和模型规格，声明独立生效。根 V1 记录与 `connection` 的兼容契约保持冻结。

只在 `providers` 接入登记。一个 slug 的多条 Provider 记录须都写相同声明，或全部省略。只登记与该 slug 提供的模型无关的事实，省略项仍由客户端种子表决定。本批次复用批次 144 中与种子表等效的 14 条声明。DashScope、火山、百度等平台继续让解释器按实际模型判定方言和历史回填。 [DesireCore #7909](https://github.com/desirecore/desirecore/issues/7909)

2026-11-30 数据批次 142：在 ChatGPT 登录的 Codex 接入移除 GPT-5.4、GPT-5.4 mini、GPT-5.3-Codex-Spark 和 GPT-5.5，并写入该接入的 tombstones。当前共 311 条规格、369 条接入。

## 标准版 Beta 的媒体 Profile

图像和视频接入的协议与素材规则写在 [`media-profiles.beta.json`](media-profiles.beta.json)，字段含义见同目录的 `media-profiles.beta.schema.json`。10.0.217 及更早的客户端不认识 `mediaGeneration`，会拒收整份目录，所以它不能写进 `catalog.json`，也不会进入 `runtime`。

`npm run validate` 会检查每条 Profile 对应唯一接入型号、服务类型与协议相符、附有来源，并确认 `runtime` 目录不含该字段。main 校验通过后，发布工作流把它合并进 V2 目录，发布到文件里 `branch` 指定的分支。该分支的数据版本是 `presetDataVersion × 1000 + revision`。

只改 Profile 时递增 `revision`，不升 `presetDataVersion`。登记前逐项核对官方接口文档，并把结论和相对旧规则的变化写入 `docs/source-rechecks/`。本地查看派生结果时，在一份临时检出上运行 `node .github/runtime-publication/derive-media-beta.cjs <检出目录>`，它会直接改写该目录。
