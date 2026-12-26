# mt-coder：模型来源与接入记录

## 2026-12-26 批次 156

旧套餐已无预设型号或服务。仅在该入口登记 `mt-coder` 清退标识，不停用自定义连接，不迁移密钥。[夸娥云 GLM-4.7](../models/glm-4.7.md)保持独立。尚无原厂停服公告，记录为本仓移除。以下旧参数与证据指纹仅作历史记录。

[供应商索引](../README.md) · [官网证据目录](../SOURCES.md)

- 精确模型 ID：`mt-coder`。
- 2026-10-03 迁移旧记录，本轮核验范围见下文。

## 历史接入面

- [compute/coding-plans/moorethread-coding.json](../access/coding-plans--moorethread-coding.md)

## 2026-12-26 批次 151 复核

**套餐接入**  现行夸娥云套餐使用 coding-plan-endpoint.kuaecloud.net/v1 和 GLM-4.7 示例。未证实 mt-coder 别名与旧地址的去向，保留原有凭据边界。 [mt-plan-v151](../SOURCES.md#mt-plan-v151)、[mt-tools-v151](../SOURCES.md#mt-tools-v151)

## 2026-12-26 批次 152 复核

**套餐**　旧域名 TLS 握手未成功。夸娥云官网另列新网关与 GLM-4.7，未证明 mt-coder 是其别名。单独增加默认关闭的入口，旧账号与凭据不跨域迁移。 [mt-public-models-v152](../SOURCES.md#mt-public-models-v152) [mt-new-public-models-v152](../SOURCES.md#mt-new-public-models-v152) [mt-plan-v152](../SOURCES.md#mt-plan-v152) [mt-guide-v152](../SOURCES.md#mt-guide-v152) [mt-svc-v152](../SOURCES.md#mt-svc-v152) [mt-faq-v152](../SOURCES.md#mt-faq-v152)

## 2026-12-26 批次 154 复核

**套餐接入** 旧网关未取得 HTTP 响应。夸娥云文档仍使用独立域名和 GLM-4.7，公开目录路径返回 404。没有证据将旧 mt-coder 跨域迁移。 [mt-public-models-v152](../SOURCES.md#mt-public-models-v152)、[mt-new-public-models-v152](../SOURCES.md#mt-new-public-models-v152)、[mt-svc-v152](../SOURCES.md#mt-svc-v152)、[mt-guide-v152](../SOURCES.md#mt-guide-v152)

## 2026-12-26 批次 155 复核

摩尔线程原套餐首页指向夸娥云，展示 GLM-4.7。旧 mt-coder 的网关、别名和参数缺少证据，未找到正式下线公告。隐藏旧入口的常规选项，保留显式配置，不迁移凭据。 [mt-offers-v155](../SOURCES.md#mt-offers-v155)、[mt-portal-v155](../SOURCES.md#mt-portal-v155)、[mt-svc-v152](../SOURCES.md#mt-svc-v152)、[mt-legacy-console-v155](../SOURCES.md#mt-legacy-console-v155)、[mt-public-models-v152](../SOURCES.md#mt-public-models-v152)

## 字段级来源记录

各接入面分开记录；价格为 inputPrice/outputPrice 快照，具体单位和限制看配置及引用官网。partial 只确认已列字段，不代表全部参数、平台可用性或账号调用已验收。

### 历史接入 compute/coding-plans/moorethread-coding.json

[查看配置](../../../../../compute/coding-plans/moorethread-coding.json) · [接入面说明](../access/coding-plans--moorethread-coding.md)

移除前的配置快照仅用于回查。

<!-- historical-source-details: {"config":"compute/coding-plans/moorethread-coding.json","id":"mt-coder"} -->
```json
{
  "serviceType": [
    "chat"
  ],
  "description": "摩尔线程历史套餐标识。当前夸娥云接入地址和凭据不同，需单独核对。",
  "capabilities": [
    "chat",
    "code"
  ],
  "source": "preset",
  "extra": {
    "deprecated": true,
    "deprecationNotice": "旧预设的地址和型号尚未获原厂确认。夸娥云套餐请使用独立入口与专用密钥。"
  }
}
```
<!-- historical-source-details:end -->

<!-- historical-source-config: compute/coding-plans/moorethread-coding.json -->

| 模型 ID | 上下文 / 输出 | 计价 | 已核字段→来源 | 来源入口 | 状态 | 数据指纹 |
| --- | --- | --- | --- | --- | --- | --- |
| 旧 `mt-coder` | 未声明 / 未声明 | 套餐：未声明 / 未声明 | 待核实 | [mt-plan-v151](../SOURCES.md#mt-plan-v151)、[mt-tools-v151](../SOURCES.md#mt-tools-v151)、[moorethread](../SOURCES.md#moorethread)、[mt-public-models-v152](../SOURCES.md#mt-public-models-v152)、[mt-new-public-models-v152](../SOURCES.md#mt-new-public-models-v152)、[mt-plan-v152](../SOURCES.md#mt-plan-v152)、[mt-guide-v152](../SOURCES.md#mt-guide-v152)、[mt-svc-v152](../SOURCES.md#mt-svc-v152)、[mt-faq-v152](../SOURCES.md#mt-faq-v152)、[mt-portal-v155](../SOURCES.md#mt-portal-v155)、[mt-offers-v155](../SOURCES.md#mt-offers-v155)、[mt-legacy-console-v155](../SOURCES.md#mt-legacy-console-v155) | pending | `990b2e00edc09577c619816df038f486669ed6705993808d29b4c3d94298ec65` |

## 下次更新核查

- 对照官网核查精确 ID／别名、是否仍列出、上下文／输入／输出限制及单位。
- 分别核查推理档位、默认值、是否可关闭思考、采样和强制工具选择限制、多模态输入／输出。
- 按本接入面核对价格、缓存、阶梯／峰谷、套餐支持；不能把其他平台参数直接复制。
- 只更新真正复核的字段与引用来源；保留其余待核实项及历史记录。
- 同步对应 canonical JSON、回归和模型指纹，再运行来源校验。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moorethread",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
