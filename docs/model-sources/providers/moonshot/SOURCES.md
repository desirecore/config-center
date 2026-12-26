# 月之暗面 Kimi：官网证据目录

[供应商索引](README.md)

核验日期：2026-10-03。这里只登记可复用的官网证据与适用边界，具体模型与接入面分别记录。

## 官网证据

### kimi-k3

- 入口：[kimi-k3](https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Kimi 国内 api.moonshot.cn/v1；K3 固定采样/思考合同`。
### kimi-pricing

- 入口：[kimi-pricing](https://platform.kimi.com/docs/pricing/chat.md)
- 类型：`official-doc`；当前读取状态：`fetched`；地域/接入面：`Kimi 国内人民币每百万token计价；本轮正文已返回K3与K2单价`。

### kimi-k26

- 入口：[kimi-k26](https://platform.kimi.com/docs/guide/kimi-k2-6-quickstart.md)
- 本轮实际读取正文；Kimi 国内原生 Chat Completions。

### kimi-k27

- 入口：[kimi-k27](https://platform.kimi.com/docs/guide/kimi-k2-7-code-quickstart.md)
- 本轮实际读取正文；Kimi 国内原生 Chat Completions。

## 已知边界与核验说明

K3 国内端点和 low/high/max（默认 max）、始终思考、固定采样参数已核对。max_completion_tokens 的默认值 131072 与允许设置上限 1048576 分开记录；实际输出受剩余窗口约束。早期读取未返回国内单价；本轮重读已返回K3与当前K2单价，已按国内CNY表补齐，未换算国际美元价。

状态 `partial` 仅表示列出的字段已核实；不能推断整条配置、价格、账号权限或真实模型调用都已验收。`pending` 没有已核字段；`historical` 只作历史兼容参考。路由 tier/priority、产品标签和默认选择属于本仓策略，不伪装成官网数据。

## 2026-10-03 字段复核：kimi-pricing

本轮正文已明确返回国内单价，纠正之前“未返回单价”的读取结论。K3 输入20、输出100、缓存命中2 CNY/M；缓存写入5分钟20、1小时40 CNY/M仅在文档说明，不新增客户端未验证字段。K2.7 Code 6.5/27/1.3、高速13/54/2.6、K2.6 6.5/27/1.1。各表窗口为1048576或262144。

## 2026-10-03 字段复核：kimi-k26

已核思考开关和固定temperature；max_tokens=32768 是默认值，不由此认定为最大输出。不得以该默认值替换共享规格输出上限。图片仅支持base64、视频支持声明格式；未实测客户端。

## 2026-10-03 字段复核：kimi-k27

已核思考开关和固定temperature；max_tokens=32768 是默认值，不由此认定为最大输出。不得以该默认值替换共享规格输出上限。图片仅支持base64、视频支持声明格式；未实测客户端。

## 2026-10-28 新型号核对

按量 API 与 Kimi Code 分开：原厂 ID 是 kimi-k3.1-pro / kimi-k3.1-pro-highspeed，默认 max，输出默认 131072、允许最大 1048576，输入与输出共享 1048576。Code 使用 k3.1-pro / k3.1-pro-highspeed；本次模型配置页写明默认 high（旧概览页写 max，采用逐型号表），Plus 的普通版预置窗口 262144，Pro/Allegretto 及以上可达 1048576，高速版要求 Pro/Allegretto 及以上；订阅输出上限未声明，V2 明确 null，V1 不填输出字段，短 ID 不添加全局 Spec 别名。定价 Markdown 当前表格为空，价格使用国内首页可读价格卡；没有据国际美元价换算。图片需 base64 或文件 ID，公网 URL 不支持；未验收客户端视觉转换和账号调用。

### kimi-k31

- 入口：[kimi-k31](https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md。
- 适用范围：Kimi 国内 Chat Completions；Pro/Highspeed 精确 ID、思考/采样/回放和 max_completion_tokens 限制。

### kimi-k31-pricing

- 入口：[kimi-k31-pricing](https://platform.kimi.com/)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.kimi.com/。
- 适用范围：Kimi 国内官网首页完整价格卡；CNY/百万 tokens，普通版 13/68/1.3，高速版 26/136/1.3；缓存写入单列。

### kimi-k31-context

- 入口：[kimi-k31-context](https://platform.kimi.com/docs/pricing/chat.md)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://platform.kimi.com/docs/pricing/chat.md。
- 适用范围：Kimi 国内定价页正文明确 K3 系列上下文 1,048,576；本次该 Markdown 价格表为空，不能以此页证明价格。

### kimi-k31-code

- 入口：[kimi-k31-code](https://www.kimi.com/code/docs/en/kimi-code/models)。
- 读取日期：2026-10-28；状态：`fetched`；最终地址：https://www.kimi.com/code/docs/en/kimi-code/models。
- 适用范围：Kimi Code 独立订阅合同；短 ID、Plus/Pro 权限、262144/1048576 窗口和默认 high；没有输出上限字段。

## 2026-12-26 增量核查

### kimi-flash-20261226

[官网原文](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md)（`fetched`）。K3.2 Flash 的长 ID、图像和视频输入、工具调用、推理档位、采样、回放和最大输出。官网注明仍未上线公开 API。

### kimi-price-20261226

[官网原文](https://platform.kimi.com/docs/pricing/chat.md)（`fetched`）。国内开放平台的全部 K3 型号窗口为 1048576。K3.2 Flash 尚未上线该平台，网页中的空价格表不作为定价依据。

### kimi-code-20261226

[官网原文](https://www.kimi.com/code/docs/en/kimi-code/models)（`fetched`）。Kimi Code 模型配置表明确 k3.2-flash 的账户档位、最大窗口、模态与强制思考三档。该订阅未列明独立输出上限。

## 2026-12-26 批次 151 逐项复核

按量 API 将已下线与仅限存量账号的模型分开处理。Kimi Code 订阅使用独立的模型表和推理参数。原厂权重卡用于核对历史标识及模型结构，不能代替当前各渠道的可用性和费用。

### kimi-state-v151

[官方入口](https://platform.kimi.com/docs/models.md) · `fetched`。模型列表逐个注明已下线的 API ID，以及 K2.6、K2.7 Code 和高速版的存量账号限制。

### kimi-events-v151

[官方入口](https://platform.kimi.com/docs/changelog.md) · `fetched`。2026 年 5 月和 8 月旧 K2 及 Moonshot V1 停服记录。

### kimi-params-v151

[官方入口](https://platform.kimi.com/docs/api/models-overview.md) · `fetched`。原厂存量 K2 模型的思考、采样和工具选择限制。

### kimi-code-current-v151

[官方入口](https://www.kimi.com/code/docs/en/kimi-code/models) · `fetched`。Kimi Code 公共套餐页面中 K2.8 Preview 的调用 ID、档位、图像与视频输入以及最高窗口。

### kimi-cost-v151

[官方入口](https://platform.kimi.com/docs/pricing/chat.md) · `fetched`。K2 系列当时的 262144 窗口。K2.5 已列入下线表，不能从本页推测托管供应商上限。

### kimi-k25-model-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2.5) · `fetched`。K2.5 发布者模型卡，256K 及多模态、思考模式、工具说明。

### kimi-k25-config-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json) · `fetched`。K2.5 官方权重配置中最大位置数 262144。

### kimi-think-model-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2-Thinking) · `fetched`。K2 Thinking 原厂 256K 规格和推理能力。

### kimi-think-config-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/config.json) · `fetched`。K2 Thinking 官方权重的最大位置数，不据此推断生成上限。

### kimi-k2-original-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2-Instruct) · `fetched`。原始 K2 Instruct 上下文为 128K。

### kimi-k2-revision-v151

[官方入口](https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905) · `fetched`。0905 更新为 256K，不能将其套用于所有未注明版本的短名。

## 批次 157 官方参数复核

### km-code-v157

[官方来源](https://www.kimi.com/code/docs/en/kimi-code/models)。Kimi Code 的订阅专用 ID、滚动请求名与账号档位。

### km-quick-v157

[官方来源](https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md)。K3.1 Pro 及 Highspeed 国内按量入口、输出和固定采样。

### km-price-v157

[官方来源](https://platform.kimi.com/docs/pricing/chat)。中国大陆 Kimi API 可见价格表。嵌入前端的定价表列出各 K3 型号的人民币未命中、输出、命中和两种 TTL 写入价。

### km-cache-v157

[官方来源](https://platform.kimi.com/docs/guide/context-caching.md)。Kimi API 缓存写入、命中及 5 分钟与 1 小时的续期规则。

### km-flash-v157

[官方来源](https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md)。K3.2 Flash 模型指南列出参数与建议；公开 API 状态独立核查。

### km-k3-v157

[官方来源](https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md)。国内 K3 按量窗口、默认输出、工具调用及采样。

### km-k25-weights-v157

[官方来源](https://huggingface.co/moonshotai/Kimi-K2.5)。核对公开权重的精确身份与上下文，独立于托管合同。

### km-models-v157

[官方来源](https://platform.kimi.com/docs/models.md)。国内按量目录，确认 K3 系列型号及 K2 旧型号产品状态。

## 批次 158 证据缺口复核

### km-code-selection-v158

[官方来源](https://www.kimi.com/code/docs/en/kimi-code/models)。Kimi Code 的现行模型 ID、兼容端点和会员档。短名 k3 和 k3-256k 标记即将下线，按量 kimi-k3 的状态独立。

### km-k3-thinking-v158

[官方来源](https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md)。Kimi K3 按量指南明确思考常开，支持 low、high、max。未把固定采样设置外推到订阅短名。

### km-code-native-comparison-v158

[官方来源](https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md)。公开按量的 K3.1 Pro 与高速版固定采样条件，端点属于 api.moonshot.cn，不以按量参数断言 Kimi Code 订阅短名。

### km-api-lifecycle-v158

[官方来源](https://platform.kimi.com/docs/models.md)。K3 与两款 K3.1 为当前按量模型。K2.5 原厂按量已停止服务，第三方套餐不受此公告直接约束。

## 2026-12-26 批次 159

### kimi-k25-positions-v159

[官方原文](https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json) · `fetched`。K2.5 官方权重明文 max_position_embeddings 为 262144。

### kimi-k25-card-v159

[官方原文](https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/README.md) · `fetched`。模型卡列 256K 上下文，推理示例的 max_tokens 4096、8192 是演示值。

### kimi-code-edge-v159

[官方原文](https://www.kimi.com/code/docs/en/kimi-code/models) · `fetched`。Edge 核对套餐三个短名的思考和额度。表列 low、high、max，默认 high，无法关闭思考。

### kimi-cli-config-v159

[官方原文](https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html) · `fetched`。官方 CLI 每请求采样覆盖属于客户端配置。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "moonshot",
  "checkedAt": "2026-10-03",
  "sources": [
    {
      "id": "kimi-k3",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md",
      "kind": "official-doc",
      "scope": "Kimi 国内 api.moonshot.cn/v1；K3 固定采样/思考合同",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "58cefbeb0d2707c8297c762aa64e3f36879d4074de2dba32006920dcb3fa944d",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md"
    },
    {
      "id": "kimi-pricing",
      "url": "https://platform.kimi.com/docs/pricing/chat.md",
      "kind": "official-doc",
      "scope": "Kimi 国内 CNY/百万token，K3及当前K2系列",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "fe0dad2bcf7ac9c6de011eb6d18f8e33b01b67e1aef7a9154664acc1b7225262",
      "resolvedUrl": "https://platform.kimi.com/docs/pricing/chat.md"
    },
    {
      "id": "kimi-k26",
      "url": "https://platform.kimi.com/docs/guide/kimi-k2-6-quickstart.md",
      "kind": "official-doc",
      "scope": "Kimi 国内原生 Chat Completions",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "5722f9999083ebac1347b1ccca13141f88ed32ae021361cce5084416cc8472b0",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k2-6-quickstart.md"
    },
    {
      "id": "kimi-k27",
      "url": "https://platform.kimi.com/docs/guide/kimi-k2-7-code-quickstart.md",
      "kind": "official-doc",
      "scope": "Kimi 国内原生 Chat Completions",
      "retrieval": "fetched",
      "checkedAt": "2026-10-03",
      "contentSha256": "60221158b8350411da7a768eb773023ac865d783ebb8d3ebcb403ab202ebd397",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k2-7-code-quickstart.md"
    },
    {
      "id": "kimi-k31",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md",
      "kind": "official-doc",
      "scope": "Kimi 国内 Chat Completions；Pro/Highspeed 精确 ID、思考/采样/回放和 max_completion_tokens 限制",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "b98a24beee67d8dbb381a56fe55bc2f36a64b72b247523ece9232f03ed9eb4ed",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md"
    },
    {
      "id": "kimi-k31-pricing",
      "url": "https://platform.kimi.com/",
      "kind": "official-doc",
      "scope": "Kimi 国内官网首页完整价格卡；CNY/百万 tokens，普通版 13/68/1.3，高速版 26/136/1.3；缓存写入单列",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "6d84a072bfad119b97fcfe7db1de2238c384b463a2e9fb6701d3c49f46710404",
      "resolvedUrl": "https://platform.kimi.com/"
    },
    {
      "id": "kimi-k31-context",
      "url": "https://platform.kimi.com/docs/pricing/chat.md",
      "kind": "official-doc",
      "scope": "Kimi 国内定价页正文明确 K3 系列上下文 1,048,576；本次该 Markdown 价格表为空，不能以此页证明价格",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "186af0af5e8b174be988d2e1931978217a172603c54c439aa4ac973f0e79359e",
      "resolvedUrl": "https://platform.kimi.com/docs/pricing/chat.md"
    },
    {
      "id": "kimi-k31-code",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "scope": "Kimi Code 独立订阅合同；短 ID、Plus/Pro 权限、262144/1048576 窗口和默认 high；没有输出上限字段",
      "retrieval": "fetched",
      "checkedAt": "2026-10-28",
      "contentSha256": "74c22fd9407079293a9aac93af8627f7d4683f1a99ac91e82b6a273eed56a549",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models"
    },
    {
      "id": "kimi-flash-20261226",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md",
      "kind": "official-doc",
      "scope": "K3.2 Flash 的长 ID、图像和视频输入、工具调用、推理档位、采样、回放和最大输出。官网注明仍未上线公开 API。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "a08363cc9ebba6cf26c277855f10f61c937706a33917d7a01b12a819e0b7455b",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md"
    },
    {
      "id": "kimi-price-20261226",
      "url": "https://platform.kimi.com/docs/pricing/chat.md",
      "kind": "official-doc",
      "scope": "国内开放平台的全部 K3 型号窗口为 1048576。K3.2 Flash 尚未上线该平台，网页中的空价格表不作为定价依据。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e8b974967eb10e074a9cd1a7a863cef12b99685a90d5b12bbec765005a218f39",
      "resolvedUrl": "https://platform.kimi.com/docs/pricing/chat.md"
    },
    {
      "id": "kimi-code-20261226",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "scope": "Kimi Code 模型配置表明确 k3.2-flash 的账户档位、最大窗口、模态与强制思考三档。该订阅未列明独立输出上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4911394251be1cfe6d1363f3c06f88ae8f02045a2c37b52842ef7f32682eebe4",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models"
    },
    {
      "id": "kimi-state-v151",
      "url": "https://platform.kimi.com/docs/models.md",
      "resolvedUrl": "https://platform.kimi.com/docs/models.md",
      "kind": "official-doc",
      "scope": "模型列表逐个注明已下线的 API ID，以及 K2.6、K2.7 Code 和高速版的存量账号限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "eae49f5ad27b4c791e67224aeae752541b655e534c7802064dcc5d098d4f7001"
    },
    {
      "id": "kimi-events-v151",
      "url": "https://platform.kimi.com/docs/changelog.md",
      "resolvedUrl": "https://platform.kimi.com/docs/changelog.md",
      "kind": "official-doc",
      "scope": "2026 年 5 月和 8 月旧 K2 及 Moonshot V1 停服记录。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "3d18a56bb05f53c929842a62a5cd2dac98c6bd97098a76605d15605028489175"
    },
    {
      "id": "kimi-params-v151",
      "url": "https://platform.kimi.com/docs/api/models-overview.md",
      "resolvedUrl": "https://platform.kimi.com/docs/api/models-overview.md",
      "kind": "official-doc",
      "scope": "原厂存量 K2 模型的思考、采样和工具选择限制。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "5640c9ef70fba0ba3c5e9f623b5bbf804be92711ba280589292f3cc8335f2a3f"
    },
    {
      "id": "kimi-code-current-v151",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "scope": "Kimi Code 公共套餐页面中 K2.8 Preview 的调用 ID、档位、图像与视频输入以及最高窗口。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4911394251be1cfe6d1363f3c06f88ae8f02045a2c37b52842ef7f32682eebe4"
    },
    {
      "id": "kimi-cost-v151",
      "url": "https://platform.kimi.com/docs/pricing/chat.md",
      "resolvedUrl": "https://platform.kimi.com/docs/pricing/chat.md",
      "kind": "official-doc",
      "scope": "K2 系列当时的 262144 窗口。K2.5 已列入下线表，不能从本页推测托管供应商上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "e8b974967eb10e074a9cd1a7a863cef12b99685a90d5b12bbec765005a218f39"
    },
    {
      "id": "kimi-k25-model-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2.5",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2.5",
      "kind": "official-repository",
      "scope": "K2.5 发布者模型卡，256K 及多模态、思考模式、工具说明。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "963b450c0d01e5dc7081110c524a1dcd24601a5b1f185b18b97bbd13d1e9ac74"
    },
    {
      "id": "kimi-k25-config-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json",
      "kind": "official-repository",
      "scope": "K2.5 官方权重配置中最大位置数 262144。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "acd5bb01a16f64b309599cd6ed196be056f613c99d6bc9300692b82cd10882f6"
    },
    {
      "id": "kimi-think-model-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2-Thinking",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2-Thinking",
      "kind": "official-repository",
      "scope": "K2 Thinking 原厂 256K 规格和推理能力。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "9e9c8b25113ddfdb0124d8257a7f889284de2139fd67e5598c6335988049f7cd"
    },
    {
      "id": "kimi-think-config-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2-Thinking/raw/main/config.json",
      "kind": "official-repository",
      "scope": "K2 Thinking 官方权重的最大位置数，不据此推断生成上限。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "666ee58fc3871ecc369a22bc8c100075c2ad24ccbe8b3e336fa5f726e6111c15"
    },
    {
      "id": "kimi-k2-original-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2-Instruct",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2-Instruct",
      "kind": "official-repository",
      "scope": "原始 K2 Instruct 上下文为 128K。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "137c7a340dc0fb2e53ee8588a2c0beea23b23f016957e2b779713546ac4828e6"
    },
    {
      "id": "kimi-k2-revision-v151",
      "url": "https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2-Instruct-0905",
      "kind": "official-repository",
      "scope": "0905 更新为 256K，不能将其套用于所有未注明版本的短名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "044770aef8cd0a4da801d3a9c8060103d4139910d804fa37238d80f213bb9be4"
    },
    {
      "id": "km-code-v157",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "scope": "Kimi Code 的订阅专用 ID、滚动请求名与账号档位。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "contentSha256": "4911394251be1cfe6d1363f3c06f88ae8f02045a2c37b52842ef7f32682eebe4"
    },
    {
      "id": "km-quick-v157",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md",
      "kind": "official-doc",
      "scope": "K3.1 Pro 及 Highspeed 国内按量入口、输出和固定采样。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md",
      "contentSha256": "f7100cced0270807379739d2f90aaff84ebee8026b9c9ad6e3a06a0fd77fafa1"
    },
    {
      "id": "km-price-v157",
      "url": "https://platform.kimi.com/docs/pricing/chat",
      "kind": "official-doc",
      "scope": "中国大陆 Kimi API 可见价格表。嵌入前端的定价表列出各 K3 型号的人民币未命中、输出、命中和两种 TTL 写入价。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/pricing/chat",
      "contentSha256": "33b5e0a7b94ee32ff20b703b115ff1ccbea7872e8e760571fea625eb0d1fa1dd"
    },
    {
      "id": "km-cache-v157",
      "url": "https://platform.kimi.com/docs/guide/context-caching.md",
      "kind": "official-doc",
      "scope": "Kimi API 缓存写入、命中及 5 分钟与 1 小时的续期规则。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/context-caching.md",
      "contentSha256": "001b82c7e7e726a9dd872e6eb49a5fb0034015ba847d22d9bb04d204306934ca"
    },
    {
      "id": "km-flash-v157",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md",
      "kind": "official-doc",
      "scope": "K3.2 Flash 模型指南列出参数与建议；公开 API 状态独立核查。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-2-flash-quickstart.md",
      "contentSha256": "a08363cc9ebba6cf26c277855f10f61c937706a33917d7a01b12a819e0b7455b"
    },
    {
      "id": "km-k3-v157",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md",
      "kind": "official-doc",
      "scope": "国内 K3 按量窗口、默认输出、工具调用及采样。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md",
      "contentSha256": "26da1a574ea654fd147edb07e5b08f3bccc2d779f194e7557b7268d827bcd741"
    },
    {
      "id": "km-k25-weights-v157",
      "url": "https://huggingface.co/moonshotai/Kimi-K2.5",
      "kind": "official-doc",
      "scope": "核对公开权重的精确身份与上下文，独立于托管合同。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2.5",
      "contentSha256": "a950aa61ac5ff94d366a9d06692334f976b0e6bf7338ca3725af10774911d2c9"
    },
    {
      "id": "km-models-v157",
      "url": "https://platform.kimi.com/docs/models.md",
      "kind": "official-doc",
      "scope": "国内按量目录，确认 K3 系列型号及 K2 旧型号产品状态。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "resolvedUrl": "https://platform.kimi.com/docs/models.md",
      "contentSha256": "eae49f5ad27b4c791e67224aeae752541b655e534c7802064dcc5d098d4f7001"
    },
    {
      "id": "km-code-selection-v158",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "scope": "Kimi Code 的现行模型 ID、兼容端点和会员档。短名 k3 和 k3-256k 标记即将下线，按量 kimi-k3 的状态独立。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "4911394251be1cfe6d1363f3c06f88ae8f02045a2c37b52842ef7f32682eebe4"
    },
    {
      "id": "km-k3-thinking-v158",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-quickstart.md",
      "kind": "official-doc",
      "scope": "Kimi K3 按量指南明确思考常开，支持 low、high、max。未把固定采样设置外推到订阅短名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "26da1a574ea654fd147edb07e5b08f3bccc2d779f194e7557b7268d827bcd741"
    },
    {
      "id": "km-code-native-comparison-v158",
      "url": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md",
      "resolvedUrl": "https://platform.kimi.com/docs/guide/kimi-k3-1-pro-quickstart.md",
      "kind": "official-doc",
      "scope": "公开按量的 K3.1 Pro 与高速版固定采样条件，端点属于 api.moonshot.cn，不以按量参数断言 Kimi Code 订阅短名。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "f7100cced0270807379739d2f90aaff84ebee8026b9c9ad6e3a06a0fd77fafa1"
    },
    {
      "id": "km-api-lifecycle-v158",
      "url": "https://platform.kimi.com/docs/models.md",
      "resolvedUrl": "https://platform.kimi.com/docs/models.md",
      "kind": "official-doc",
      "scope": "K3 与两款 K3.1 为当前按量模型。K2.5 原厂按量已停止服务，第三方套餐不受此公告直接约束。",
      "retrieval": "fetched",
      "checkedAt": "2026-12-26",
      "contentSha256": "eae49f5ad27b4c791e67224aeae752541b655e534c7802064dcc5d098d4f7001"
    },
    {
      "id": "kimi-k25-positions-v159",
      "url": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/config.json",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "K2.5 官方权重明文 max_position_embeddings 为 262144。",
      "checkedAt": "2026-12-26",
      "contentSha256": "acd5bb01a16f64b309599cd6ed196be056f613c99d6bc9300692b82cd10882f6"
    },
    {
      "id": "kimi-k25-card-v159",
      "url": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/README.md",
      "resolvedUrl": "https://huggingface.co/moonshotai/Kimi-K2.5/raw/main/README.md",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "模型卡列 256K 上下文，推理示例的 max_tokens 4096、8192 是演示值。",
      "checkedAt": "2026-12-26",
      "contentSha256": "0d28c75f7fc749bb0179a4b78ebf41c10e6f4fdec6f810cd055ec361dd8654d0"
    },
    {
      "id": "kimi-code-edge-v159",
      "url": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code/models",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "Edge 核对套餐三个短名的思考和额度。表列 low、high、max，默认 high，无法关闭思考。",
      "checkedAt": "2026-12-26",
      "contentSha256": "4911394251be1cfe6d1363f3c06f88ae8f02045a2c37b52842ef7f32682eebe4"
    },
    {
      "id": "kimi-cli-config-v159",
      "url": "https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html",
      "resolvedUrl": "https://www.kimi.com/code/docs/en/kimi-code-cli/configuration/config-files.html",
      "kind": "official-doc",
      "retrieval": "fetched",
      "scope": "官方 CLI 每请求采样覆盖属于客户端配置。",
      "checkedAt": "2026-12-26",
      "contentSha256": "960d3e89978b68682c30dc547262adf52fe186365fbe1f9c2556c2f58ea685da"
    }
  ]
}
```
<!-- source-metadata:end -->
