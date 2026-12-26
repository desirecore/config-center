# OpenRouter：openrouter 接入面

[供应商索引](../README.md) · [官网证据](../SOURCES.md)

- 配置文件：[compute/providers/openrouter.json](../../../../../compute/providers/openrouter.json)
- 核验日期：2026-10-03。
- 接入类别：`providers`。

## 平台配置快照

- API 协议：`openai-completions`。
- 端点：`https://openrouter.ai/api/v1`。
- 计价币种：`USD`。
- 访问模式：`普通 API`。

以上是配置快照，不能据此宣布该端点或账号已实际验收。核查地域、套餐支持、凭据来源及协议时，对照官网证据目录并记录结论。

<!-- source-config: compute/providers/openrouter.json -->
<!-- source-config-fingerprint: 3246003bfd99a5c5488ed267fb07e8bf50153230230a1f5e7f82ce6e0dae615f -->

## 2026-12-26 预设调整

新增 8 个精确托管 ID。公共目录缺少以下两条，端点也返回 404，均已记入此提供方的 tombstones。原厂状态单独判断。

- [`baidu/ernie-5.5-flash-preview:free`](../models/baidu--ernie-5.5-flash-preview--free.md)
- [`tencent/hy4-preview`](../models/tencent--hy4-preview.md)

## 2026-12-26 批次 160 清退预设

- [`mistralai/mistral-medium-3-5`](../models/mistralai--mistral-medium-3-5.md) · 2027-04-30 · [官方依据](../SOURCES.md#or-medium-eos-v160)

## 关联模型

- [`moonshotai/kimi-k3.2-flash`](../models/moonshotai--kimi-k3.2-flash.md)
- [`tencent/hy4.1-flash`](../models/tencent--hy4.1-flash.md)
- [`anthropic/claude-opus-5.6`](../models/anthropic--claude-opus-5.6.md)
- [`anthropic/claude-sonnet-5.6`](../models/anthropic--claude-sonnet-5.6.md)
- [`google/gemini-helium`](../models/google--gemini-helium.md)
- [`mistralai/mistral-5-flash`](../models/mistralai--mistral-5-flash.md)
- [`mistralai/mistral-5-nano`](../models/mistralai--mistral-5-nano.md)
- [`deepseek/deepseek-v4.1-flash-1214`](../models/deepseek--deepseek-v4.1-flash-1214.md)

- [`openai/gpt-6.3-astra`](../models/openai--gpt-6.3-astra.md)
- [`minimax/minimax-m4`](../models/minimax--minimax-m4.md)
- [`z-ai/glm-5.4`](../models/z-ai--glm-5.4.md)
- [`qwen/qwen4-35b-a3b`](../models/qwen--qwen4-35b-a3b.md)
- [`google/gemini-4-neon`](../models/google--gemini-4-neon.md)

- [`openai/gpt-6.2-astra-pro`](../models/openai--gpt-6.2-astra-pro.md)

- [`openai/gpt-6.2-sol-pro`](../models/openai--gpt-6.2-sol-pro.md)

- [`openai/gpt-6.2-astra`](../models/openai--gpt-6.2-astra.md)

- [`openai/gpt-6.2-sol`](../models/openai--gpt-6.2-sol.md)

- [`baidu/ernie-light-dt-1.0-intl`](../models/baidu--ernie-light-dt-1.0-intl.md)


- [`z-ai/glm-5.3-flashx-legal`](../models/z-ai--glm-5.3-flashx-legal.md)

- [`tencent/hy4`](../models/tencent--hy4.md)

- [`google/gemini-4-hydrogen`](../models/google--gemini-4-hydrogen.md)

- [`google/gemini-4-carbon`](../models/google--gemini-4-carbon.md)

- [`qwen/qwen4-max`](../models/qwen--qwen4-max.md)

- [`openai/gpt-6.1-terra`](../models/openai--gpt-6.1-terra.md)

- [`anthropic/claude-haiku-5.5`](../models/anthropic--claude-haiku-5.5.md)

- [`minimax/minimax-m3.1-flash`](../models/minimax--minimax-m3.1-flash.md)

- [`moonshotai/kimi-k3.1-pro`](../models/moonshotai--kimi-k3.1-pro.md)

- [`google/gemini-4-argon`](../models/google--gemini-4-argon.md)

- [`mistralai/mistral-large-4-0`](../models/mistralai--mistral-large-4-0.md)

- [`cohere/command-a-plus`](../models/cohere--command-a-plus.md)
- [`google/gemini-3.8-flash`](../models/google--gemini-3.8-flash.md)
- [`minimax/minimax-m3`](../models/minimax--minimax-m3.md)
- [`qwen/qwen3.8-omni-flash`](../models/qwen--qwen3.8-omni-flash.md)
- [`qwen/qwen3.8-max-prime`](../models/qwen--qwen3.8-max-prime.md)
- [`deepseek/deepseek-v4.1-flash`](../models/deepseek--deepseek-v4.1-flash.md)
- [`z-ai/glm-5.3-flash`](../models/z-ai--glm-5.3-flash.md)
- [`z-ai/glm-5.3`](../models/z-ai--glm-5.3.md)
- [`moonshotai/kimi-k3`](../models/moonshotai--kimi-k3.md)
- [`anthropic/claude-sonnet-5.5`](../models/anthropic--claude-sonnet-5.5.md)
- [`anthropic/claude-opus-5.5`](../models/anthropic--claude-opus-5.5.md)
- [`openai/gpt-6.1-sol`](../models/openai--gpt-6.1-sol.md)
- [`openrouter/auto`](../models/openrouter--auto.md)

## 更新前检查

- 核对端点和地域、API 格式、凭据来源、版本要求及套餐实际支持名单。
- 修改平台字段后复核本文件；修改模型字段后更新对应单模型文件。
- 未取得官网参数或账号实测证据时，保留 pending / 未实测说明，不以表格快照代替证据。

<!-- source-metadata:start -->
```json
{
  "formatVersion": 1,
  "supplier": "openrouter",
  "checkedAt": "2026-12-26",
  "sourceCatalog": "../SOURCES.md"
}
```
<!-- source-metadata:end -->
