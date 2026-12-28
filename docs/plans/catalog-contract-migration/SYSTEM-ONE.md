# 文本决策连接的适配与发布

个人密钥连接从配置中心取得型号和协议。登录后的账号模型 `dc-jev` 由 Cloud API 按分组下发，入口是日冕的 `POST /v1/systemone`。日冕自己决定供方和价格。新增个人预置时，保留用户已保存的决策选择和现有聊天用途。参见[客户端实现](https://github.com/desirecore/desirecore/pull/10059)和[四级路由](https://github.com/desirecore/new-api/pull/12)。

## 连接与型号

下表对应[五个接入面的联调快照](https://github.com/desirecore/config-center/tree/46381fb5822c27c9043574d6c9ad8d26f93572bd/docs/model-sources/providers)。按接入面核对精确 ID、访问合同和用户授权。九项只声明 `decision`，协议为 `system-one`。客户端消费结构化文本题，题型为是非、单选、评分。多模态型号在此入口也只收文本。

| 接入面 | 模型代码 | 验收时检查 |
| --- | --- | --- |
| 百炼 | `decision-model` | 北京体验域名和业务空间的基础地址分别核对。推理走 `/compatible-mode/v1/systemone`，目录走 `/api/v1/models`。响应仅给输入量时，补齐零输出量。 |
| 硅基流动 | `Kev-4b`、`SemIf` | 保留中国站连接与凭据引用。逐模型选择协议，检查大小写。在原连接更新密钥时同时复核已有聊天用途。 |
| 蚂蚁数科 | `lingdt-decision-1.1-4b`、`lingdt-decision-1.1-27b`、`lingdt-decision-vl-1.0-4b`、`lingdt-decision-fast-1.0` | 独立凭据。响应须有数值型 `errorCode = 0`，HTTP 200 下的业务错误也应被拒绝。 |
| 火山方舟 | `doubao-seed-2-1-lite-260915-decision` | 复用方舟连接。仅决策调用切到北京的 `/api/v1/systemone`，发送 `ark-beta-systemone-api: true` 和上游 ID `doubao-seed-2-1-lite-260915`。目录与聊天保留 `/api/v3`。 |
| 博查 | `bocha-jev-v1` | 用独立连接和密钥查询 `/v1/models`。同连接下的 `jev-latest` 别名按博查解析。 |

## 从联调到下发

1. 在客户端工作区把 `DESIRECORE_TEST_CATALOG` 指向配置中心的候选工作区。执行 `npm run test:manual -- packages/agent-service/src/compute/cn-decision-providers.manual.test.ts`。该测试用合成密钥和模拟响应检查路由、实际 ID 和凭据引用。验证授权时再以有权限的账号发送小额请求，单独核对结果和账单。
2. 核对正式发行包的实际版本。已发布的 [10.0.235 端点解析](https://github.com/desirecore/desirecore/blob/v10.0.235/packages/shared/src/compute/system-one-model.ts) 会给方舟的 `/api/v3` 追加 `/v1/systemone`。新适配器要切换同源路径和请求头。用首次具备这些行为的正式版核准独立连接的 `requiredClientVersion`。混合连接还要验证旧版的逐型号协议覆盖，保留已有聊天型号的可用性。
3. 在最新主线更新作者数据、索引和清单，按当时版本递增批次，重新生成并校验 V1 投影。三个独立连接首次展示为关闭，硅基流动和方舟只为决策型号写入 `extra.apiFormatOverride`。保持 V2 的候选状态，协议枚举未适配前维持 `unknown` 和禁止调用。
4. 合入数据后比对实际运行分支的清单、首装目录和老用户预置合并结果。逐个检查个人手选和「恢复自动」，确认新目录型号只在决策列表出现。普通云账号另从 `/api/v1/me/models` 验证 `dc-jev` 的分组授权和零输出价。
