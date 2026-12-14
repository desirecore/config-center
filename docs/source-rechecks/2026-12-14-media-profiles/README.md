# 2026-12-14 媒体生成 Profile 来源复核

[`media-profiles.beta.json`](../../../catalog/v2/media-profiles.beta.json) 为 18 条既有接入登记媒体协议与素材规则，只随 `runtime-media-beta` 发布。`runtime` 的字节不变。追踪：[desirecore#6557](https://github.com/desirecore/desirecore/issues/6557)。

## 核对结论

| 接入型号 | 登记的素材规则 | 官方来源 |
| --- | --- | --- |
| MiniMax `image-01`、`image-01-live`（按量与套餐） | 文生图、图生图，转发 1 张主体图 | [文生图](https://platform.minimaxi.com/docs/api-reference/image-generation-t2i)、[图生图](https://platform.minimaxi.com/docs/api-reference/image-generation-i2i) |
| MiniMax `MiniMax-Hailuo-2.3`（按量与套餐） | 文生视频、首帧 | [文生视频](https://platform.minimaxi.com/docs/api-reference/video-generation-t2v)、[图生视频](https://platform.minimaxi.com/docs/api-reference/video-generation-i2v) |
| MiniMax `MiniMax-Hailuo-2.3-Fast`（按量与套餐） | 仅首帧，型号只出现在图生视频文档 | [图生视频](https://platform.minimaxi.com/docs/api-reference/video-generation-i2v) |
| MiniMax `MiniMax-Hailuo-02` | 文生视频、首帧、尾帧 | 上述两页与[首尾帧](https://platform.minimaxi.com/docs/api-reference/video-generation-fl2v) |
| MiniMax `T2V-01-Director` | 仅文生视频 | [文生视频](https://platform.minimaxi.com/docs/api-reference/video-generation-t2v) |
| MiniMax `S2V-01` | 仅主体参考，1 张图 | [主体参考](https://platform.minimaxi.com/docs/api-reference/video-generation-s2v) |
| 火山 `doubao-seedream-4-0-250828` | 文生图、图生图，转发 10 张参考图 | [图片生成](https://docs.volcengine.com/docs/ark/image-generation-api?lang=zh) |
| 火山 `doubao-seedance-2-0-260128` | 参考图 9、视频 3、音频 3。首尾帧与参考素材互斥 | [视频生成](https://docs.volcengine.com/docs/ark/create-video-generation-task-api?lang=zh) |
| 百炼 `wan3.0-video`、`wan3.0-video-prime` | 参考图 10、视频 5、音频 5、文件或网页。首尾帧与参考素材互斥，时长 2～30 秒或自动 | [万相 3.0](https://help.aliyun.com/zh/model-studio/wan3-video-generation-api-reference) |
| 百炼 `happyhorse-1.0-t2v`、`-i2v`、`-r2v` | 分别只接受文字、1 张首帧、1～9 张参考图 | [文生](https://help.aliyun.com/zh/model-studio/happyhorse-text-to-video-api-reference)、[图生](https://help.aliyun.com/zh/model-studio/happyhorse-image-to-video-api-reference)、[参考生](https://help.aliyun.com/zh/model-studio/happyhorse-reference-to-video-api-reference) |

Seedream 的 10 张是客户端现有的转发数量，官方允许的张数更多。

## 相对客户端旧规则的变化

DesireCore 主仓的 `standard-beta-media-parity.test.ts` 用同一份目录逐型号比较新旧出站请求。图像请求全部一致，视频有两类变化。

**改为提交前拒绝。** 旧路径会把这些请求发给上游：

- 指定的型号不支持所给素材。例如 `happyhorse-1.0-t2v` 带首帧、`S2V-01` 只有文字、`MiniMax-Hailuo-2.3` 带主体参考图。
- MiniMax 主体参考超过 1 张图，快乐马参考图超过 9 张或同时带首帧。
- Seedance 超过 9 图、3 段视频或 3 段音频，或首帧与参考视频同用。
- 服务映射为万相 3.0 时，首帧与参考图同用。

**开始采用服务映射里的视频型号。** 旧路径不看映射型号，固定使用协议缺省型号。登记后，`wan3.0-video`、`wan3.0-video-prime`、`MiniMax-Hailuo-02`、`MiniMax-Hailuo-2.3-Fast` 和 `T2V-01-Director` 在素材可用时按用户所选发送，费用随之按该型号计。映射型号不接受本次素材时仍改用协议缺省型号。预置映射 `MiniMax-Hailuo-2.3` 与原缺省型号相同，文字和首帧请求不变。

## 未登记

- `provider-dashscope-token-plan-001` 的服务只有对话和推理，没有视频生成。
- `wan2.6-t2v` 使用 `size` 参数，与客户端现有的百炼视频适配器不同。

未登记的型号继续使用客户端原有的协议选择。本次核对只读取公开文档，没有调用计费接口。
