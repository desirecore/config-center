# v155 旧入口、近期停服与参数复核

基线为 [v154 主线](https://github.com/desirecore/config-center/commit/86d975a646555f178e920721adc8e79d2f04ab30)。按原接入文件与型号分别核查，优先处理 7 条实际接入。详细记录见[接入清单](access.md)、[规格清单](specs.md)和[现行缺口](../../../source-gaps/README.md)。

| 范围 | 原有缺口 | 补到部分字段 | 撤下接入 | 转为历史 | 仍待核 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 实际接入 | 7 | 1 | 5 | 0 | 1 |
| 共享规格 | 6 | 3 | 0 | 2 | 1 |
| 合计 | 13 | 4 | 5 | 2 | 2 |

4 条部分补证只涉及文本对话用途。7 条旧记录因接入撤下或规格归档移出缺口。全仓另有 10 条已有部分证据的直连预设因临近停服撤下。共移除 15 条接入，实际接入从 304 降至 289，保留 355 条共享规格和各型号的历史记录。

## 原有缺口的处理

- [无问芯穹](../../../model-sources/providers/infini/SOURCES.md#infini-sunset-v155)公告明确停止个人编码套餐。撤下 `deepseek-v3`，仅停用受管的个人套餐 ID 与原始主机、路径相符的入口。公告时间按北京时间换算为 UTC。保留凭据，不改变企业通用网关或自定义接入。
- [快手](../../../model-sources/providers/kwai/SOURCES.md#kwai-models-v155)的国内模型表已将旧套餐对应的 KAT-Coder 各版本标为停止服务。清退旧预设及明确的型号名称，不认定国内整个网关已经停服。
- [百炼](../../../model-sources/providers/alibaba/SOURCES.md#ali-extension-split-v155)的旧 Coding Plan 和 Token Plan 使用不同目录。本仓在切换网关时错误沿用 `glm-4.7`，本次撤下 Token Plan 中的该项。智谱原厂和其他套餐分别核实。
- [小米](../../../model-sources/providers/xiaomi/SOURCES.md#mimo-ga-v155)将桌面邀测名称换成正式版名称。两个旧 MiMo-X 预设没有同名开放 API 证据，撤下接入并从历史规格去掉百万窗口和视觉假设。没有据此推断 API 停服或建立自动转发。
- [Luna Reserve](../../../model-sources/providers/openai/models/gpt-reserve.md)在 Codex 服务授权后用于临时文本对话。保留显式 ID，关闭常规手选与自动路由，未推定本地客户端获得使用权限。[Opus](../../../model-sources/providers/anthropic/models/claude-opus.md)和[Sonnet](../../../model-sources/providers/anthropic/models/claude-sonnet.md)只对现行系列核实文本对话分类，家族键不作可直接请求的 ID。
- [摩尔线程 mt-coder](../../../model-sources/providers/moorethread/models/mt-coder.md)仍缺旧网关的型号映射和正式退役依据。退出常规选择，保留显式配置，旧密钥不迁往夸娥云。[DesireCore Flash](../../../model-sources/providers/desirecore/models/desirecore-flash.md)仍缺独立参数说明，精确键及原有本地预算保留，不对其他云端型号作推断。

## 近期停服

本批按核查日 2026-12-26 起 30 天内的明确停服计划，以及官方预计当月底全面下线的型号处理。日常巡检的 14 天预告窗口不变。停止新购、调价和正式停服按不同事件管理。

| 原厂接入 | 已撤下预设 | 原厂时间 |
| --- | --- | --- |
| [Kimi 按量](https://platform.kimi.com/docs/models.md) | `kimi-k2.6`、`kimi-k2.7-code`、`kimi-k2.7-code-highspeed` | 预计 2026 年 12 月底，仅存量账号可用，未给出确切日期 |
| [Mistral](https://docs.mistral.ai/models/codestral-25-08.md) | `codestral-latest`，同时登记 25.08 的两个别名 | 2026-12-31 |
| [OpenAI 语音](https://developers.openai.com/api/docs/deprecations.md) | `tts-1`、`tts-1-hd` | 2027-01-06 |
| [OpenAI 对话](https://developers.openai.com/api/docs/deprecations.md) | `gpt-4o`、`gpt-4o-mini`、`gpt-4.1`、`gpt-4.1-mini`，同时清退相应日期快照 | 2027-01-14 |

[百炼下线表](https://help.aliyun.com/zh/model-studio/model-depreciation)中当前使用的八项于 2026-12-30 停止新购，正式停服计划为 2027-03-01，保留两类期限检查。默认 OCR 仍需复核新账号权限。没有将美东地区限定的安排套用到北京入口。

## 升级影响

默认用途文件未变。对照 v10.0.216、217、218、220、225、229 的客户端准入、解析与升级合并，289 条保留接入未出现绑定变化。每版模拟 15 条撤下预设和 45 条用户添加、同步及本地发现模型的保护场景。验证无问芯穹受管入口停用时保留密钥、移除指向该入口的映射，并保留自定义主机和通用路径。

旧客户端显式指定撤下的对话型号时，可能回退至同入口其他模型，价格与能力可能不同。快手和无问芯穹的旧套餐不再包含可回退预设。旧 OpenAI 朗读映射可能回退至 Realtime，但现有适配器不接受该协议。默认朗读仍使用 MiniMax，未自动改派用户自选的凭据。以上验证未涵盖付费调用、账号授权或终端后台同步。
