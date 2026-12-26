# v154 火山引擎精简与参数缺口复核

以 [v153 主线](https://github.com/desirecore/config-center/commit/e35214ba431539363c466c3fd5a8700c62e8ca09) 的 64 条缺口为基线。按文件和精确 ID 分开计数，同名套餐与直连分开核实。见[现行缺口](../../../source-gaps/README.md)。

| 范围 | 原有缺口 | 部分字段补证 | 撤下接入 | 转历史 | 仅确认 ID | 尚无字段证据 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [实际接入](access.md) | 30 | 7 | 16 | 0 | 2 | 5 |
| [共享规格](specs.md) | 34 | 3 | 0 | 25 | 1 | 5 |
| 合计 | 64 | 10 | 16 | 25 | 3 | 10 |

还缺参数依据的有 13 条，含 7 条接入和 6 条共享规格。减少的 51 条中，10 条取得部分字段证据，41 条随入口收缩或历史归档移出。各条已核范围以型号页为准，未实测付费调用。

## 火山引擎保留的八条接入

按通用对话、多模态、图片、视频和编程的使用场景选取。没有按全站调用量排名。两个入口使用各自的请求名和计费规则，端点、凭据和默认用途不变。

| 入口 | 预设名 | 适用范围 |
| --- | --- | --- |
| [北京按量](../../../model-sources/providers/volcengine/access/providers--volcengine.md) | `doubao-seed-evolving` | 通用对话与推理，滚动更新 |
| 北京按量 | `doubao-seed-2-2-turbo-261215` | 多模态与工具调用，固定日期 |
| 北京按量 | `doubao-seedream-4-0-260415` | 图片生成 |
| 北京按量 | `doubao-seedance-2-0-260128` | 视频生成 |
| [个人 Coding Plan](../../../model-sources/providers/volcengine/access/coding-plans--volcengine-coding.md) | `ark-code-latest` | 控制台管理的动态入口，不设置固定窗口和输出 |
| 个人 Coding Plan | `doubao-seed-2.2-turbo` | 套餐专用短名，补录工具和输入能力 |
| 个人 Coding Plan | `glm-5.4` | 编程 |
| 个人 Coding Plan | `deepseek-v4.1-flash-1214` | 编程与快速响应 |

从按量撤下 22 条、套餐撤下 8 条。其中 16 条属于原先的缺口，另 14 条已有部分参数证明。这 30 条都保留历史资料和原指纹。全仓实际接入由 334 减至 304，共享规格仍为 355 条，正式 V2 保持 candidate。

- [按量下线表](../../../model-sources/providers/volcengine/SOURCES.md#ark-eos-v154)第六至十批原型号列、此前的预设短名和实际请求名按入口登记 tombstones。已公告 2027-01-22 停服的 Seed 2.0 Pro 260215 提前撤下。向量旧版停止新购，存量接入仍可能可用。不会把建议替换列当成旧型号。
- [个人套餐下线表](../../../model-sources/providers/volcengine/SOURCES.md#ark-cp-eos-v154)单独处理，包含 GLM-5.3、Kimi K2.8 Preview、DeepSeek V4 Flash。没有将套餐下线扩大到原厂和其他供应商。对仍可用但未保留的型号，仅撤下本仓预设。
- [套餐发布记录](../../../model-sources/providers/volcengine/SOURCES.md#ark-cp-release-v154)证明 Seed 2.2 Turbo 短名支持工具调用。保留不同入口的独立预算。20 条已无接入引用的旧短名改为历史精确匹配，取消按量 Seed 2.1 Turbo 的自动选择资格。

## 升级影响

对照 v10.0.216、217、218、220、225、229 的客户端准入、规格匹配、解析和预设合并。304 条保留接入的绑定不变。每版模拟 30 条撤下预设、90 条用户添加或同步保护场景、旧清单额外别名和自定义凭据。默认映射仍有 18 条本地用途和一条云端用途。

**有显式映射的用户需核对旧用途。** 这些版本的解析器可能把已移除的按量对话、推理映射回退到 Seed Evolving，视觉回退到 Seed 2.2 Turbo，套餐回退到 Auto。向量、同传、复刻、实时语音和翻译在该入口不再有匹配服务，旧客户端仍可能选取首个对话模型，无法保证请求成功。更换向量模型时需要检查向量维度与索引并重建存量数据。本批不迁移本地向量库、不更换账号凭据，不为旧专用用途设置新的默认供应商。

## 其他渠道

- [Perplexity](../../../model-sources/providers/perplexity/SOURCES.md)补核内置检索、引文和多步推理的范围，修正 Sonar Pro 的默认推理标记，取消宽泛匹配。转发后硬上限及价格未确证。
- [智谱](../../../model-sources/providers/zhipu/SOURCES.md)按官方客户端核对思考开关。国际套餐 GLM-5-Turbo 单次输出预算从 131072 调整到 64000，此值用于本地规划。[MiniMax](../../../model-sources/providers/minimax/models/music-2.6.md)仅核对有旧套餐权限时的输入能力，未推定账号权益。
- 五条已从各自接入撤下、仅供兼容的规格归档。包括旧 Qwen Coder 免费路由、Qwen 翻译短名、混元 T1 Vision、GLM-4.7 Thinking 和 GPT-4o Realtime。历史状态描述本仓使用范围。
- 残留的 7 条接入是百炼 Token Plan GLM-4.7、无问芯穹 DeepSeek V3、快手与摩尔线程的旧编程入口、Codex Reserve 和两个小米邀测名。6 条共享规格是两条 Claude 家族键、DesireCore Flash、Reserve 和两条小米邀测名。保留缺口，限制未证实参数通过家族匹配扩散。
