# v152 模型参数与接入复核

以 [v151 主线](https://github.com/desirecore/config-center/commit/a82409eba6dbeb1d5d63750560031b6d21abc79d) 的 109 条参数缺口为基线。优先复核 55 条实际接入，再逐条核对 54 条共享规格。文件路径和模型 ID 共同标识一条记录，同名直连、订阅和托管分别计数。

| 范围 | 基线 | 补到部分字段 | 撤下接入 | 转为历史规格 | 仅确认 ID | 仍待核 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [实际接入](access.md) | 55 | 12 | 6 | 0 | 16 | 21 |
| [共享规格](specs.md) | 54 | 13 | 0 | 6 | 18 | 17 |
| 合计 | 109 | 25 | 6 | 6 | 34 | 38 |

[当前缺口](../../../source-gaps/README.md)中仍有 72 条缺少 ID 以外的字段证据，其中接入 37 条、规格 35 条。部分字段可能只覆盖客户端的推理能力映射或特定接口的请求限制。逐行结论链接到供应商的 API、文档和固定提交，型号页标明已核字段。鉴权失败、空壳页面、业务错误和未列出某型号均不能单独证明退役或参数上限。未使用付费账号或私有密钥。

本批新增 176 条来源记录，覆盖 17 个供应商目录，包括 30 条 API、88 条文档、58 条开源仓库记录。152 条取得可读内容，24 条未能读取。可读来源可能只佐证产品身份，未读来源仅登记核查经过。

## 接入与升级影响

- [百炼](../../../model-sources/providers/alibaba/SOURCES.md)旧 Coding Plan 公开目录两次返回相同的六个型号并指示没有下一页。结合套餐公告，仅在该入口撤下 `glm-4.7`、`qwen3-coder-plus`、`qwen3-coder-next` 和 `qwen3-max-2026-01-23`。百度旧套餐的八条和小米邀测的两条预设退出常规选择，保留显式配置。
- [可灵](../../../model-sources/providers/kling/SOURCES.md)视频入口撤下图像标识 `kling-v2` 和把模式写成型号的 `kling-v2-5-turbo-pro`。以上六条撤下项均按入口登记 tombstones，升级后原选择可能回退。可灵即使回退至 `kling-v3`，仍缺少视频适配器。
- [摩尔线程夸娥云](../../../model-sources/providers/moorethread/access/coding-plans--moorethread-kuae-coding.md)独立提供 `GLM-4.7`。默认关闭，独立密钥，不迁移旧地址的凭据，预设不从其他 GLM 接入继承价格或预算。旧版客户端对手动添加的同名模型单独做规格补全时，仍可能忽略大小写，匹配原厂短名。无问芯穹旧入口取消无依据的固定预算。
- [火山引擎](../../../model-sources/providers/volcengine/SOURCES.md)按量 Seed Lite 和 Mini 请求指定 260428 版本，另存 260215 历史规格。套餐短名不变，客户端示例中的预算只用于本地规划。同传、实时语音、声音复刻和翻译各需专用协议，V2 候选目录阻止通用对话调用。新装移除[同传默认映射](../../../data-sources/policies/service-map.md)，没有指定替代供应商。旧版合并可能保留旧映射，弃用标志不能阻止所有显式调用或聊天回退。
- [MiniMax](../../../model-sources/providers/minimax/SOURCES.md)媒体参数以对应接口为限，不推断现有套餐权益或固定额度。[腾讯](../../../model-sources/providers/tencent/SOURCES.md)区分 SDK 推理映射、历史日期版本和视觉短名。[Mistral](../../../model-sources/providers/mistral/models/mistral-large-latest.md)区分 Large 4 浮动别名与 Large 3 日期规格。
- [Luna Reserve](../../../model-sources/providers/openai/models/gpt-reserve.md)按额度条件临时可用，清除借用的固定参数。OpenRouter 返回的三条 GPT Pro 和一条 Qwen Max Prime 限制仅用于对应托管规格，不作为原厂直连或套餐证明。

## 兼容核查

v152 有 355 条共享规格、31 个普通入口和 13 个套餐，共 343 条接入，正式目录维持 candidate。用客户端 v10.0.216、217、218、220、225、229 的准入、匹配、解析与合并逻辑对照 v151。342 条保留接入未出现绑定漂移，六条按入口撤下，一条独立新增。新装保留 18 条本地静态用途和一条外部动态用途。模拟升级保留自定义模型与旧凭据。检查不覆盖实际账号调用、终端后台同步或供应商实时可用性。
