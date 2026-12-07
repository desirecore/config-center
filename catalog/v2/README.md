# V2作者数据

`catalog.json` 是迁移后的唯一模型/接入作者数据。`field-decisions.json` 为149路径静态消费核查记录，`retirements.json` 为独立退役注册（若存在）。编译器只读取这里，不从旧Provider再次推导。

- `node scripts/catalog-v2/compile.mjs` 生成 `compute/v2/catalog.json`、版本manifest、诊断、`compute/v2/compatibility/**`，并将同一冻结V1投影发布到根 `compute/providers`、`compute/coding-plans`、`compute/model-specs` 正文。索引、manifest、来源记录仍按各自维护规则更新，编译器不重写。
- `node scripts/catalog-v2/compile.mjs --check` 校验可复现结果、根V1完整字段与canonical投影一致、frozen schema、旧键回流、绑定和覆盖说明。根V1任何手工数值更改都会失败，不能将那里作为第二个作者位置。根文件已有序列化不影响语义一致时保留，避免无意义的key顺序变更。
- `migrate.mjs --write --client-root <client repo>` 是首次摄取工具，**不能作为日常编译入口**。重新摄取会丢掉人工canonical编辑，必须先保存基线、review差异；当前批次允许在并行官网规格修正结束后重新摄取一次。

当前 `publication.state=candidate` 与 `requiredClientVersion=null` 是刻意失败关闭，尚未启用线上V2。正式发布版本和行为验收后才能将发布状态及最低版本一起更新；未知协议/动态身份不能借发布变成精确可调用。

2026-10-28 数据批次 134：新增 7 个精确原厂型号、18 条接入记录，并将 MiniMax 套餐已下线的 Preview 预置替换为正式版，当前共 293 条规格、353 条接入。原厂、订阅与 OpenRouter 的窗口、输出、推理和计价分别维护；新型号不加入默认自动路由。下文的 340 条是初次迁移核对范围，当前编译器实际对照全部 353 条。

2026-11-01 数据批次 135：语音识别预置可用化，新增 3 个精确规格（`fun-asr-realtime`、`gpt-transcribe`、`whisper-large-v3`）与 1 条净增接入（`gpt-transcribe`；`fun-asr-realtime` 替换 dashscope 的 `paraformer-v2`，后者写入 tombstones、规格保留），当前共 296 条规格、354 条接入。

2026-11-02 数据批次 136：MiniMax 六个 speech 规格声明 `minimax-t2a-http` 协议与预置音色，解除 8 条接入的未适配标记；规格与接入数量不变。

`access.metadata.v1Connection` 放只进 V1 Provider 投影的连接字段：已发布客户端的 V2 连接 Schema 为 `additionalProperties: false`，未知键会让整份配置中心数据被拒收（`算力目录Schema不兼容当前客户端`）。目前有本地 Whisper 的 `credentialMode`，以及 OpenAI 接入面厂商线上方言声明 `wireCompat`（见下方数据批次 144）。编译产物删除这个键，等客户端 V2 Schema 接受并铺开后再移入 `connection`。

metadata不消费。V1布局及历史未消费extra保存在canonical metadata，完整回投影；运行时产物删除布局信息。迁移不刷新官方核验日期、不提升proof等级。价格币种和原数值保持，复杂价阶/注释保留sourceKey和源单位；没有转换为零或统一按token收费。

客户端用户配置迁移不由这个仓库对用户磁盘执行，由客户端迁移器保留秘密、用户覆写与一次回滚基线；本工具只迁移受管作者数据。

## 实施后的执行边界

- `access-local` / `dynamic` 是明确的接入合同，不虚构原厂Spec。已知适配器上的现存显式模型可手动调用；保留全部340条记录，禁止Spec/family继承、Smart自动路由。未知/未实现适配器仍门控，不将无Spec条目静默丢弃。
- 原厂硬约束（强制思考、拒绝采样、拒绝强制tool_choice）不能被接入false放松。未核的更大输入/窗口/输出不突破已核Spec限制；保留原候选与pending解释，只允许本次已核的独立平台合同扩大。
- `protocolProfiles` 保存严格作用于指定协议的合同，例如8条adaptive thinking仅适用于anthropic-messages。V1 adaptive副本从profile生成，动态云目录的精确身份也必须经过同一协议resolver。
- 只有执行性 `lifecycle.retiredAt` 会按UTC日00:00门控；旧且缺字段证明的日期保存在 `metadata.recordedFacts`，不冒充正式停服执行证据。Nano官网退役日期已纳入执行性生命周期。
- `compute/v2/resolver-parity.json` 为真实340条配置生成消费摘要；其中999.0.0/0.0.0只用于测试，不是实际发布或最低版本。客户端用相同纯resolver与固定时间验证，不能维护第二套不同算法。

## 日常修改顺序

2026-11-18 数据批次 141：新增 GPT-6.2 Sol/Astra 两条精确规格及八条接入，当前共 311 条规格、373 条接入。原厂 API 显式投影 Responses 协议；订阅默认窗口为 Sol 500000 / Astra 272000，独立输入/输出限制与硬默认未被官方单列的部分保留未知，128000 输出仅作本仓规划策略。OpenRouter Pro 使用平台直接 listing 合约、access-local 且不造原厂 Pro 身份。所有新条目追加、不改变默认首匹配，V2 继续 candidate；不扩展 Ultra/Ultrafast 枚举或冒称可选长缓存已适配。

2026-11-16 数据批次 140：增加 13 个精确规格与 11 条接入，当前共 309 条规格、365 条接入。Qwen4 Max 的 API/Token Plan、Gemini 4 Carbon/Hydrogen 原生接入，以及七条 OpenRouter 接入分别维护限制与计价。百度两条托管入口保留为 access-local，不推定国内 API ID。Fable 5.2、HY4 Flash 及五个媒体型号仅补规格；不将尚未验收的历史消息合同、端点或媒体协议视为已适配。新型号不加入默认自动路由，V2 继续保持 candidate。

只编辑 `catalog/v2` 中相应事实、接入覆盖或计价，运行 `npm run catalog:compile` 同步根V1与V2产物；随后更新对应官方来源记录、规格索引缓存标记及发布manifest，运行全套校验。禁止改根Provider/Spec后通过重新import制造双写或提升证明等级。`catalog:check` 会拒绝根V1漂移；用户本地compute与秘密不在生成范围。

2026-12-06 数据批次 144：为 14 条预置 Provider 写入 `wireCompat`（desirecore ADR-409、desirecore#7154），放在 `metadata.v1Connection`，只进根 V1 Provider 与 `compute/v2/compatibility` 投影，`compute/v2/catalog.json` 不变。取值与客户端种子表 `packages/shared/src/compute/openai-wire-compat.json` 在该 slug 的全部模型上一致：DeepSeek 声明 compat、`thinkingDialect` 与 `reasoningContentReplay`；DashScope、Moonshot、智谱、小米与保守收敛的七家（火山、百度、腾讯、讯飞两条、百川、硅基流动、MiniMax）只声明 compat；Ollama 只声明 `thinkingDialect: generic`。DashScope、火山、百度、腾讯等来源（含同 slug 套餐）托管 DeepSeek / GLM / Kimi 模型，种子表按模型 ID 识别方言与回填，按 slug 写死会改变这些组合，所以不写；OpenRouter 在种子表里没有 compat 规则、方言随模型而变，不写声明。套餐记录不参与客户端的声明登记，不写。

2026-11-30 数据批次 142：在 ChatGPT 登录的 Codex 接入移除 GPT-5.4、GPT-5.4 mini、GPT-5.3-Codex-Spark 和 GPT-5.5，并写入该接入的 tombstones。当前共 311 条规格、369 条接入。
