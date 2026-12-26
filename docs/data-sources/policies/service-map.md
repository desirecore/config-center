# 默认模型选择

默认映射属于本仓产品策略，最新型号不自动替换旧默认。所有本地 providerId/modelName 必须实际存在；云端动态目录例外逐项记录。引用校验不代表新模型质量、成本、延迟或协议实测。

## 2026-12-26 批次 161 旧版图像回退

图像默认使用 MiniMax 国内按量 `image-01`。旧版普通图像生成也可使用已启用并具备凭据的火山方舟北京 `doubao-seedream-4-0-260415`。OpenAI 原厂及百炼北京按量的无适配器型号退出旧版图像候选。详见[客户端验证与显式绑定切换](../../source-rechecks/2026-12-26/v161.md)。

## 2026-12-26 批次 160 极速默认

OpenAI 公告 GPT-5.4 nano 将于 2027-04-01 停服。极速默认迁到同一 API 入口的 GPT-6 Luna，沿用现有凭据。该型号同时支持 Chat Completions 和 Responses。该预设的标准输入和输出价格分别为每百万 token 0.10 和 0.50 美元。

[OpenAI 停服公告](https://developers.openai.com/api/docs/deprecations) · [GPT-6 Luna 参数和费率](../../model-sources/providers/openai/models/gpt-6-luna.md)

## 2026-12-26 批次 157 OCR

百炼北京 qwen3-vl-plus 将于 2026-12-30 停止新购，停服计划为 2027-03-01。OCR 默认迁到同一北京按量入口的 qwen-vl-ocr，当批保留存量入口和停服提醒，批次 160 清退该预设。兼容协议使用文字提示和图片输入，账号默认最大输出 4096。

[下线公告](https://help.aliyun.com/zh/model-studio/model-depreciation) · [OCR 参数和费率](../../model-sources/providers/alibaba/models/qwen-vl-ocr.md)

## 2026-12-26 批次 155 停服与旧映射

当前默认用途均未命中本批撤下项。旧版客户端对显式配置的 OpenAI 朗读可能回退至 Realtime，旧语音合成协议仍不支持此路由。默认朗读保持 MiniMax。无问芯穹个人套餐停用后，支持退役清理的客户端会清除指向该受管入口的用途映射并保留凭据。详见[升级说明](../../source-rechecks/2026-12-26/v155/README.md)。

## 2026-12-26 批次 154 火山精简

现有默认用途均未引用火山预设，映射保持不变。新目录不再包含旧同传及向量等入口。旧版客户端解析用户保留的映射时仍可能回退至通用对话模型，见[本批升级核查](../../source-rechecks/2026-12-26/v154/README.md)。

## 2026-12-26 批次 152 同传入口

取消新装配置中的 `simultaneous_interpret` 默认映射。[火山同传](../../model-sources/providers/volcengine/models/volc-simultaneous.md)需要独立 WebSocket 会话和真实 CLASI 型号，现有对话适配器无法承载。其他供应商也需要专用会话，不自动替用户切换凭据或供应商。

客户端合并预设时只遍历新映射，已安装客户端的原默认或自选同传映射可能保留。V1 将旧入口标为弃用，显式指定仍可能发出请求，找不到映射时也可能回退至聊天型号。V2 按缺失适配器阻止调用。待确认有效上游 ID、客户端协议和可用账号后再设默认。

## 2026-12-26 语音合成迁移

[OpenAI 公告](https://developers.openai.com/api/docs/deprecations#upcoming-deprecations)中两款 TTS 将于 2027-01-06 下线，替代型号需 Realtime 协议。现有适配器只接受 `tts-1`、`tts-1-hd` 并请求 `/audio/speech`。为保留逐字朗读能力，本批将默认 `tts` 切换为 [MiniMax Speech 2.8 Turbo](../../model-sources/providers/minimax/models/speech-2.8-turbo.md)。保留原厂在售的两款 OpenAI 语音预设供用户手动选择。

- 使用 MiniMax 国内按量入口和独立凭据。新用户需要启用该入口并配置有效的 MiniMax Key。修改映射不启用提供方，不把 OpenAI 凭据转交给其他供应商。
- 选择已支持普通话音色、单声道 24 kHz PCM 的适配器。国内按量 Turbo 每万计费字符 2 元，HD 为 3.5 元，均按汉字计两个字符。客户端默认音色为 `female-shaonv`。该选择依据接口兼容性及同平台成本，未做付费音质、延时或实际账单评测。
- 在 v10.0.218 和 v10.0.225 标签上分别执行 25 个 MiniMax 模拟响应测试，覆盖请求、解码、限额、取消和失败。已模拟旧预设升级，未修改的映射跟随新默认，用户自选或旧快照缺失时保留当前选择。已自选旧型号的用户仍需在停服前切换。
- 音乐生成沿用 `music-2.6` 以保留历史付费用户入口。[新账号无法开通](https://platform.minimax.cn/docs/faq/models.md)，预设明确提示该限制。暂未确认另一款同时具备新用户权限及客户端适配器的模型。

其他服务保持原映射。新增型号、退役或端点变更后复查默认用途，比较质量、费用、延迟、协议和失败回退。供应商资料见[模型来源](../../model-sources/README.md)。

## 历史决策

调整记录（2026-10-03，summary）：`desirecore-cloud/mimo-v2.5` 已不在云端动态目录中（2026-09-30 客户端云端同步后模型列表不再包含该型号），客户端钉选落空后回退主查询模型，后台话题分析/摘要常被推理模型拖到超时。改指同系后继 `mimo-v2.6-flash`（model-specs/xiaomi.json：balanced 档，思考模式支持 off，可供辅助调用关闭思考）。本次为产品决策替换已下架型号，尚未做专门的质量、成本、延迟对比；后续以客户端审计中 callPurpose=matter-analysis / conversation-summary 的成功率与耗时复查。

<!-- data-source:start -->
```json
{
  "kind": "routing-policy",
  "config": "compute/service-map.json",
  "checkedAt": "2026-12-26",
  "status": "policy",
  "externalProviders": [
    {
      "id": "desirecore-cloud",
      "reason": "云端动态目录不在本仓 Provider 文件中，需部署方独立确认 summary 模型可用。"
    }
  ],
  "claims": {
    "chat": {
      "modelName": "gpt-5.4-mini",
      "providerId": "provider-openai-001"
    },
    "reasoning": {
      "modelName": "deepseek-flash",
      "providerId": "provider-deepseek-001"
    },
    "fast": {
      "modelName": "gpt-6-luna",
      "providerId": "provider-openai-001"
    },
    "embedding": {
      "modelName": "text-embedding-3-small",
      "providerId": "provider-openai-001"
    },
    "rerank": {
      "modelName": "qwen3-rerank",
      "providerId": "provider-dashscope-001"
    },
    "vision": {
      "modelName": "gpt-5.4-mini",
      "providerId": "provider-openai-001"
    },
    "tts": {
      "modelName": "speech-2.8-turbo",
      "providerId": "provider-minimax-001"
    },
    "asr": {
      "modelName": "whisper-large-v3",
      "providerId": "provider-local-whisper"
    },
    "ocr": {
      "modelName": "qwen-vl-ocr",
      "providerId": "provider-dashscope-001"
    },
    "responses": {
      "modelName": "gpt-5.5",
      "providerId": "provider-openai-001"
    },
    "image_gen": {
      "modelName": "image-01",
      "providerId": "provider-minimax-001"
    },
    "video_gen": {
      "modelName": "MiniMax-Hailuo-2.3",
      "providerId": "provider-minimax-001"
    },
    "omni": {
      "modelName": "gpt-realtime-2.1",
      "providerId": "provider-openai-001"
    },
    "voice_clone": {
      "modelName": "cosyvoice-clone",
      "providerId": "provider-dashscope-001"
    },
    "realtime_voice": {
      "modelName": "gpt-realtime-2.1",
      "providerId": "provider-openai-001"
    },
    "translation": {
      "modelName": "qwen-mt-plus",
      "providerId": "provider-dashscope-001"
    },
    "computer_use": {
      "modelName": "claude-sonnet-5",
      "providerId": "provider-anthropic-001"
    },
    "music_gen": {
      "modelName": "music-2.6",
      "providerId": "provider-minimax-001"
    },
    "summary": {
      "modelName": "mimo-v2.6-flash",
      "providerId": "desirecore-cloud"
    }
  }
}
```
<!-- data-source:end -->
