# volcengine：2026-10-03 字段复核与剩余过程

[官网证据](SOURCES.md) · [模型与接入导航](README.md)

## 2026-12-26 批次 154

[按量](access/providers--volcengine.md)和[个人套餐](access/coding-plans--volcengine-coding.md)各保留 4 条接入。原先 38 条缺口中，16 条随入口撤下，20 条改作历史精确匹配。Auto 的对话协议和 Seed 2.2 Turbo 套餐短名的输入及工具能力获得证据。仍需逐字段区分尚未证实的硬上限与账号权限。见[汇总与旧用途回退](../../../source-rechecks/2026-12-26/v154/README.md)。

## 2026-12-26 批次 153 公告复核

[模型发布公告](https://docs.volcengine.com/docs/zh/ark/model-release-announcement.md)分别列出 `doubao-seed-2-2-turbo-261215`、`coze-2-2-turbo-261215` 和 `deepseek-v4-1-flash-economy-261214`。不能将按量版本的能力、上限和价格直接记到个人套餐短名。[模型下线公告](SOURCES.md#ark-eos-v152)指向具体的日期版本，`doubao-seed-2-0-pro-260215` 计划于 2027-01-22 14:00（UTC+8）结束服务。旧 Seed 1.6、1.8、Code Preview 和 DeepSeek 日期版本的替换规则也不能单独证明本仓短名实际路由。

[产品更新公告](https://console.volcengine.com/ark/region:cn-beijing/docs/product-update-announcements)和[日志采集说明](https://docs.volcengine.com/docs/ark/log-collection?lang=zh)区分模型发布与实际调用追踪。已配置投递的推理接入点可在同地域日志服务 TLS 的 `ark-inference-log` 主题中核对请求型号和状态码。没有记录不代表不支持，单条成功记录不能证明上限或账号间的通用权限。当前[缺口表](../../../source-gaps/providers/volcengine.md)按接入与规格分别统计。

## 2026-10-03 原始记录

本轮实际读取 model-list、coding-plan 和 Seed入口的清洗正文，三者均只返回“需要启用JavaScript”的页面壳，11914字节HTML不含模型合同；latest入口另有TLS握手超时。Seed入口最终跳到latest页面，不能当作旧Seed详情。

所有66条记录继续pending，不使用第三方补参数。下一步用官方文档可读正文/官方仓库或有授权的控制台，首先查Seed2.1 Pro/Turbo、Doubao精确日期版本的上下文、输入和输出独立限制，再查媒体任务轮询/端点、国内价格以及套餐清单。取得正文前不调整数值，不把200或跳转成功视为核实。

## 待核实队列

本轮收尾快照：66条接入面记录，66 pending，0条partial只核ID；同一模型可占多条，非独立型号数。partial是已列字段证明，不是全部通过。

### 尚无字段证明

- `compute/coding-plans/volcengine-coding.json`：`ark-code-latest`、`deepseek-v3.2`、`doubao-seed-2.0-code`、`doubao-seed-2.0-lite`、`doubao-seed-2.0-pro`、`doubao-seed-2.1-pro`、`doubao-seed-2.1-turbo`、`doubao-seed-code`、`glm-4.7`、`glm-5.1`、`kimi-k2.5`、`kimi-k2.6`、`minimax-m2.5`、`minimax-m2.7`。
- `compute/providers/volcengine.json`：`deepseek-r1`、`deepseek-v3.2`、`doubao-embedding-large`、`doubao-embedding`、`doubao-seed-1.6-flash`、`doubao-seed-1.6-lite`、`doubao-seed-1.6-thinking`、`doubao-seed-1.6-vision`、`doubao-seed-1.6`、`doubao-seed-1.8`、`doubao-seed-2.0-code`、`doubao-seed-2.0-lite`、`doubao-seed-2.0-mini`、`doubao-seed-2.0-pro`、`doubao-seed-2.1-pro`、`doubao-seed-2.1-turbo`、`doubao-seed-code`、`doubao-seed-evolving`、`doubao-seedance-2-0-260128`、`doubao-seedream-4-0-250828`、`volc-mega-tts-clone`、`volc-realtime-voice`、`volc-simultaneous`、`volc-translation`。
- `compute/model-specs/volcengine.json`：`deepseek-r1`、`deepseek-v3.2`、`doubao-embedding-large`、`doubao-embedding`、`doubao-seed-1.6-flash`、`doubao-seed-1.6-lite`、`doubao-seed-1.6-thinking`、`doubao-seed-1.6-vision`、`doubao-seed-1.6`、`doubao-seed-1.8`、`doubao-seed-2.0-code`、`doubao-seed-2.0-lite`、`doubao-seed-2.0-mini`、`doubao-seed-2.0-pro`、`doubao-seed-2.1-pro`、`doubao-seed-2.1-turbo`、`doubao-seed-code`、`doubao-seed-evolving`、`doubao-seedance-1.0-pro-fast`、`doubao-seedance-1.0-pro`、`doubao-seedance-1.5-pro`、`doubao-seedance-2.0-fast`、`doubao-seedance-2.0-mini`、`doubao-seedance-2.0`、`volc-mega-tts-clone`、`volc-realtime-voice`、`volc-simultaneous`、`volc-translation`。

### 仅ID有证明

无。

## 完成标准

逐条打开对应官网正文/官方API，按原厂、套餐、地域分别登记精确参数和单位；有差异才改canonical JSON，同步该模型详情、字段引用和指纹。保留未证实字段。运行来源/结构测试；协议改动需客户端和实际调用验收。没有账号授权，本轮未执行收费模型调用。

## 本轮最终记录统计

本仓记录 66 条：pending 66、partial 0、historical 0；partial 中仅 ID 证明 0 条。此统计反映字段证明覆盖，不是账号调用或整条参数通过数量。
