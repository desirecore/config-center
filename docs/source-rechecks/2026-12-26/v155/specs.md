# v155 共享规格核查清单

[本批汇总](README.md) · [现行缺口清单](../../../source-gaps/README.md)

基线为 v154 的 6 条共享规格。本批有 2 条历史规格、3 条部分已核、1 条待核。每行按原始文件和精确 ID 定位，来源序号链接到供应商证据目录。字段级证明见型号页，未获证明的值不作上游保证。

## 待核（1）

| 基线文件 | 精确 ID | 本批复核结论 | 官方依据 |
| --- | --- | --- | --- |
| [`compute/model-specs/desirecore.json`](../../../../compute/model-specs/desirecore.json) | [`desirecore-flash`](../../../../docs/model-sources/providers/desirecore/models/desirecore-flash.md) | 公开算力概念、模型选择和支持列表均未提供此云端 ID 的独立参数。模型目录随账号同步，继续保留既有精确匹配和本地预算，不把其他型号的上限或思考档记为已核。 | [1](../../../../docs/model-sources/providers/desirecore/SOURCES.md#dc-concept-v155) · [2](../../../../docs/model-sources/providers/desirecore/SOURCES.md#dc-model-selection-v155) · [3](../../../../docs/model-sources/providers/desirecore/SOURCES.md#dc-supported-v155) · [4](../../../../docs/model-sources/providers/desirecore/SOURCES.md#dc-proxy-list-v154) |

## 部分已核（3）

| 基线文件 | 精确 ID | 本批复核结论 | 官方依据 |
| --- | --- | --- | --- |
| [`compute/model-specs/anthropic.json`](../../../../compute/model-specs/anthropic.json) | [`claude-opus`](../../../../docs/model-sources/providers/anthropic/models/claude-opus.md) | Opus 是官方系列，claude-opus 是本仓家族键。现行带版本成员支持 Messages 文本对话，仅核对本地 chat 分类。未证明家族键可直接请求，不从单一版本推断统一参数或退役日期。 | [1](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-lines-v155) · [2](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-overview-v155) · [3](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-chat-v155) · [4](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-code-models-v151) · [5](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-retirement-v151) |
| [`compute/model-specs/anthropic.json`](../../../../compute/model-specs/anthropic.json) | [`claude-sonnet`](../../../../docs/model-sources/providers/anthropic/models/claude-sonnet.md) | Sonnet 是官方系列，claude-sonnet 是本仓家族键。现行带版本成员支持 Messages 文本对话，仅核对本地 chat 分类。未证明家族键可直接请求，不从单一版本推断统一参数或退役日期。 | [1](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-lines-v155) · [2](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-overview-v155) · [3](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-family-chat-v155) · [4](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-code-models-v151) · [5](../../../../docs/model-sources/providers/anthropic/SOURCES.md#a-retirement-v151) |
| [`compute/model-specs/openai.json`](../../../../compute/model-specs/openai.json) | [`gpt-reserve`](../../../../docs/model-sources/providers/openai/models/gpt-reserve.md) | 官方测试以文本生成 UserTurn 并断言目标为 gpt-reserve。仅核实临时路由的文本对话用途。既不确认独立原厂模型，也不继承常规模型的思考档位和上限。 | [1](../../../../docs/model-sources/providers/openai/SOURCES.md#reserve-input-v155) · [2](../../../../docs/model-sources/providers/openai/SOURCES.md#reserve-turn-v154) · [3](../../../../docs/model-sources/providers/openai/SOURCES.md#reserve-scope-v155) · [4](../../../../docs/model-sources/providers/openai/SOURCES.md#reserve-id-v152) · [5](../../../../docs/model-sources/providers/openai/SOURCES.md#reserve-picker-v152) |

## 历史规格（2）

| 基线文件 | 精确 ID | 本批复核结论 | 官方依据 |
| --- | --- | --- | --- |
| [`compute/model-specs/xiaomi.json`](../../../../compute/model-specs/xiaomi.json) | [`mimo-x-flash-preview`](../../../../docs/model-sources/providers/xiaomi/models/mimo-x-flash-preview.md) | 旧邀测名称已退出本仓接入，仅保留历史精确匹配。未取得同名 API 的窗口和图像能力证据，撤下此前借用的百万窗口及模态声明。 | [1](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-invite-v155) · [2](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-ga-v155) · [3](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-current-v155) · [4](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-model-cn-v154) · [5](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#v152-xm-list) |
| [`compute/model-specs/xiaomi.json`](../../../../compute/model-specs/xiaomi.json) | [`mimo-x-pro-preview`](../../../../docs/model-sources/providers/xiaomi/models/mimo-x-pro-preview.md) | 旧邀测名称已退出本仓接入，仅保留历史精确匹配。未取得同名 API 的窗口和图像能力证据，撤下此前借用的百万窗口及模态声明。 | [1](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-invite-v155) · [2](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-ga-v155) · [3](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-current-v155) · [4](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#mimo-model-cn-v154) · [5](../../../../docs/model-sources/providers/xiaomi/SOURCES.md#v152-xm-list) |
