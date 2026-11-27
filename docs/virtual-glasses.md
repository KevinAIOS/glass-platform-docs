# 虚拟眼镜：开发者测试会话

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

沿用[总约定](conventions.md)的基址，前缀 `/api/v1/console`。HTTP 用 Console Bearer，只操作本账号的测试作品、会话与其成员；WS 用会话一次性票据。这里没有发布通道参数；上游自用发布只走 `channel=self`。录制、会话与模型数据在托管测试环境处理，不复制到文档或日志。与 [Host／运行时输入预备、代码型 Experience](published-index.md) 只作交叉引用，不把测试代理当生产契约。

## 会话、Reality 与输入流

下表 `W` = `/works/{work_id}/vg/sessions`，`V` = `/vg/sessions/{session_id}`（均接在章节前缀后）。

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| V-1 | `GET /vg/capabilities` | 先读测试能力；不把能力声明当本轮执行回执 |
| V-2 | `POST W` | `input_source`（`replay`／`camera`）、`duration_ms`、`scene_id`、`start_ms`、`has_video`、`has_audio`、`prepare_only`；响应 `session`、`channel`、`browser_id`、`notes`，凭据规则同 V-13 |
| V-3 | `POST V/begin` | query `browser_id`（浏览器控制时）；要求会话尚未结束 |
| V-4 | `GET W` | `sessions`，含 `recall`、`fp_per_hour` 汇总 |
| V-5 | `GET V` | 按 `session_id` 读会话；记录可在运行结束后存在 |
| V-6 | `GET V/reality` | `runtime_snapshot` 展开字段与 `live`；尚无状态时 409 |
| V-7 | `POST V/reality/window` | `experience`、`operation`（`submit`／`restore`）、可选 `intent`；窗口接纳不等于执行完成 |
| V-8 | `GET V/default-source` | 按 `session_id` 读取该会话的默认 Runtime 源码视图；未承诺 LIVE 可用 |
| V-9 | `GET V/events` | query `after`、`limit`（1–5000）；响应 `events`、`next`，以事件序号续读 |
| V-10 | `GET V/assets` | 按会话读素材索引；素材引用和内容都不转贴 |
| V-11 | `GET V/rounds/{round_id}` | 按轮次读取模型输入、输出的录制记录；只用于自己的测试，不转贴内容 |
| V-12 | `GET V/payloads/{payload_ref:path}` | 按画面引用读取二进制；临时保留，过期 404 |
| V-13 | `POST V/ticket` | 可选 `browser_id`、`resume`；返回 `url`、`ticket`、`expires_in_ms`、`browser_id`。`ticket` 一次性、60 秒；两类会话凭据不记录、不分享 |
| V-14 | `POST V/stop` | 由当前控制者停止（浏览器控制时 query `browser_id`）；返回会话状态 |
| V-15 | `PUT V/labels` | `labels`、可选 `budget`；返回 `metrics`；无效标注 422 |
| V-16 | `WS V/stream` | 用 `ticket` 查询参数接入，不示例连接地址；4401 表示票据无效、过期或不匹配，4410 表示会话结束或不可连接。完整推流不是一次 REST 调用 |

## 播放、对话与多作品成员

`D` = `/vg/sessions/{vg_id}/conversation`；`R` = `D` 后接 `/runtime/api/v1`。`vg_id` 是外层测试会话，`R` 路径内的 `session_id` 是被代理的运行时会话，不可互换。

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| V-17 | `POST V/playback/receipts` | `session_id`、`output_id`、`state`、可选 `monotonic_ms`、`speech_timing`；浏览器控制时校验 `browser_id` |
| V-18 | `POST V/playback/speech` | `session_id`、`output_id`、`text`、`token`；后者是对应会话输出的授权标记，仅写存在性；非通用语音服务 |
| V-19 | `POST D/route` | `text`、`target`（`work`／`auto`）、可选 `work_slug`；返回路由 `type` 与 `failure`，不是完成回执 |
| V-20 | `GET R/input-preparations/capabilities` | `inputCandidates`、`chatCandidatesOnly`、`activityCandidates`、`modelPrefill`；以会话的能力回读为准 |
| V-21 | `POST R/sessions/{session_id}/input-preparations` | `activity_id`、`client_message_id`；返回 `candidate_id`、`status`，须启用预备且活动属于该会话 |
| V-22 | `DELETE R/sessions/{session_id}/input-preparations/{candidate_id}` | 取消同一会话的候选；返回 `candidate_id`、`status` |
| V-23 | `POST R/sessions/{session_id}/input-preparations/{candidate_id}/confirm` | `activity_id`、`client_message_id`；确认和幂等由运行时处理，`accepted` 不等于运行完成 |
| V-24 | `POST R/sessions/{session_id}/activities/{activity_id}/messages` | `client_message_id`、消息 `text`；若正文另带 `activity_id`，必须与路径一致，否则 409 |
| V-25 | `GET V/members` | 按会话查看参与测试的作品 |
| V-26 | `POST V/members` | `work_id`；加入本会话，不执行真实安装 |
| V-27 | `POST V/members/{slug}/stop` | `slug`；停止该成员，不等于停止整场测试 |

V-28–V-79 共 52 条，是浏览器扮手机 Host 的内部调用面，涵盖接收、感知和代码型 Experience 协作，不逐条列出，不作为稳定接口。相关公开形状见[索引](published-index.md)，代码型 Experience 记忆调用见 [Memory](memory.md)。首版 MCP 只读测试证据，不代跑。

**已知限制。** 测试是否通过不以是否说话为准：未被唤醒而保持安静本身不是失败，以测试证据和发布检查为准。验收记录中默认与自定义 Runtime 的代表回放样本共同超窗；X3 转写异常与首声样本差异按原结果保留，不据此推断只由 Runtime 造成。2026-11-27 已在托管入口自跑虚拟眼镜走通最小路径；第三层／守候计划翻译因未配置 `ARK_API_KEY`／`ARK_BASE_URL` 而未启用，这没有挡住最小路径。新增或未走通的路由仍不视为 LIVE 已稳定。
