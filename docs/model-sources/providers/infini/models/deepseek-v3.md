# deepseek-v3：模型来源与接入记录

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`deepseek-v3`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 适用接入面

- 历史接入 [compute/coding-plans/infini-coding.json](../access/coding-plans--infini-coding.md)

## 2026-12-26 批次 151 复核

**套餐接入**  公开 GenStudio 接入指南只确认普通 /maas/v1，未证实旧 Coding Plan 的 deepseek-v3、128000 窗口或 8192 输出。 [infini-mod-v151](../SOURCES.md#infini-mod-v151)、[infini-deepseek-v151](../SOURCES.md#infini-deepseek-v151)、[infini-code-v151](../SOURCES.md#infini-code-v151)

## 2026-12-26 批次 152 复核

**套餐**　原套餐和 GenStudio 两个模型目录均需认证。官方 OpenCode 与 CC Switch 指南仅列通用 /maas/v1，未证实旧套餐的 deepseek-v3 限额。撤掉 128000/8192 未证硬限制，保留原地址。 [infini-public-models-v152](../SOURCES.md#infini-public-models-v152) [infini-maas-v152](../SOURCES.md#infini-maas-v152) [infini-id37-v152](../SOURCES.md#infini-id37-v152) [infini-cc-v152](../SOURCES.md#infini-cc-v152) [infini-oc-v152](../SOURCES.md#infini-oc-v152)

## 2026-12-26 批次 154 复核

**套餐接入** Claude Code 指南和推理教程均针对通用目录或 V4 版本。旧套餐和通用目录均返回 401，无法确认旧名或其推理参数。 [infini-cc-guide-v154](../SOURCES.md#infini-cc-guide-v154)、[infini-thinking-v154](../SOURCES.md#infini-thinking-v154)、[infini-public-models-v152](../SOURCES.md#infini-public-models-v152)、[infini-maas-v152](../SOURCES.md#infini-maas-v152)

## 2026-12-26 批次 155 复核

个人用户服务调整公告明确包含 Infini 编码套餐，2026-06-26 23:59:59 停止服务。撤下该入口的 deepseek-v3，不外推企业账号、普通 GenStudio API 或其他厂商同名模型。 [infini-sunset-v155](../SOURCES.md#infini-sunset-v155)、[infini-portal-v155](../SOURCES.md#infini-portal-v155)、[infini-general-v155](../SOURCES.md#infini-general-v155)、[infini-public-models-v152](../SOURCES.md#infini-public-models-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史记录 compute/coding-plans/infini-coding.json

[查看配置](../../../../../compute/coding-plans/infini-coding.json) · [接入面说明](../access/coding-plans--infini-coding.md)

原预设的参数和来源指纹保留供历史核对。

<!-- historical-source-details: {"config":"compute/coding-plans/infini-coding.json","id":"deepseek-v3"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "无问芯穹旧套餐兼容标识，调用前请在服务列表核对实际模型 ID 与限额。",
  "capabilities": [
    "chat",
    "reasoning",
    "code",
    "multilingual"
  ],
  "source": "preset"
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/infini-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `deepseek-v3` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [infini-mod-v151](../SOURCES.md#infini-mod-v151)、[infini-deepseek-v151](../SOURCES.md#infini-deepseek-v151)、[infini-code-v151](../SOURCES.md#infini-code-v151)、[infini](../SOURCES.md#infini)、[infini-public-models-v152](../SOURCES.md#infini-public-models-v152)、[infini-maas-v152](../SOURCES.md#infini-maas-v152)、[infini-id37-v152](../SOURCES.md#infini-id37-v152)、[infini-cc-v152](../SOURCES.md#infini-cc-v152)、[infini-oc-v152](../SOURCES.md#infini-oc-v152)、[infini-cc-guide-v154](../SOURCES.md#infini-cc-guide-v154)、[infini-thinking-v154](../SOURCES.md#infini-thinking-v154) | pending | `f262d2cb1f9fc0c5d5ff2ef54942402cd29a650586ac7a15de2df2c404ffff2f` |

## 恢复前核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "infini",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
