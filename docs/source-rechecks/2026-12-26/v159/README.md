# v159 参数、价格与停服复核

以 v158 主线 `2c7a086` 的 104 条配置字段缺口为基线。四组按供应商并行核查，每条保留精确型号、适用渠道、官方依据和剩余字段。[实际接入](access.md) · [共享规格](specs.md)

| 范围 | 基线 | 修正配置 | 仅补证据 | 转为历史 | 复查后保留 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 实际接入 | 74 | 20 | 17 | 0 | 37 |
| 共享规格 | 30 | 6 | 18 | 1 | 5 |

- 北京百炼 Token Plan 采用同协议官方客户端的窗口预算和模型档位，服务端输出上限继续待核。Kimi K2.5 共享窗口修为 262144，两个百炼套餐各保留 32768 的本地输出预算。[百炼](../../../model-sources/providers/alibaba/SOURCES.md) · [Kimi K2.5](../../../model-sources/providers/moonshot/models/kimi-k2.5.md)
- 智谱精确型号的原厂输出上限进入 V2 规格，各兼容接入保留独立预算。智谱限时缓存优惠、国际套餐积分和腾讯个人版积分刊例分别登记。[智谱](../../../model-sources/providers/zhipu/SOURCES.md) · [腾讯](../../../model-sources/providers/tencent/SOURCES.md)
- Claude Code 四条输出预算对齐官方同步模型封顶与保守换算，Codex 的独立上限继续待核。Edge 对照 Kimi Code 型号表及 Sonar 迁移页，确认后者同步和流式继续转发。OpenRouter 的 Kimi K3.2 Flash 补录固定采样依据。[Anthropic](../../../model-sources/providers/anthropic/SOURCES.md) · [Sonar](../../../model-sources/providers/perplexity/SOURCES.md) · [OpenRouter](../../../model-sources/providers/openrouter/SOURCES.md)

近期停服复核沿用 30 天窗口。腾讯 `hy3` 于北京时间 2026-12-30 退场，符合条件的旧请求适用转发规则。现行目录此前已撤下接入，本批将剩余规格归为历史精确匹配。[官方停服公告](https://cloud.tencent.com/announce/detail/2602)

现行 286 条实际接入和 355 条共享规格均有来源记录。已配置字段缺口剩 84 条，其中实际接入 65 条、共享规格 19 条。按六个客户端版本验证准入、匹配、解析和预设合并。账号实际限额与账单需独立实测。[现行字段清单](../../../source-gaps/README.md)
