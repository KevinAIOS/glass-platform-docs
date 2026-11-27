# Studio：项目、扩展、构建与预览

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

基址、JSON 请求头及 LIVE 对账状态见[总约定](conventions.md)。路径以 `/api/v1/platform` 为前缀，复用已开通登录态的 `Authorization: Bearer`；项目操作限本人作品，连接器限授权范围。项目列表允许匿名读取空列表。Studio 托管项目与扩展，凭证留云；它不是公开 SDK 的侧载契约。与 [Marketplace](marketplace.md) 共用前缀、不重复计数。自用发布走 [Console C-32](console/publish-and-install.md) 的 `channel=self`，不在 Studio 执行；其余边界见[缺口](gaps.md)。

## 项目与资源

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| S-1 | `GET /studio/projects` | `projects`：本人项目列表 |
| S-20 | `POST /studio/projects` | `name`（1–80 字符）、`kind`、`creation_mode`、`experience_mode`、`description`、`directory`；空白守候 Experience 用 `experience`／`blank`／`guardian`；创建后读回 `creation_mode` 可能为空，不据此判失败 |
| S-21 | `GET /studio/projects/{project_id}` | `project_id`、`digest`；更新前读当前摘要 |
| S-22 | `GET /studio/projects/{project_id}/resources` | 按 `project_id` 读资源配置 |
| S-23 | `PUT /studio/projects/{project_id}/resources` | `expected_digest`、`resources`，条目有 `resource_id`、`kind`、`version`、`config`；不得写凭据，摘要冲突 409 |
| S-25 | `DELETE /studio/projects/{project_id}` | 按所属项目删除，不是卸载接口 |
| S-26 | `PATCH /studio/projects/{project_id}` | `expected_digest`、`fields`；409 后先读最新项目再决定如何合并；字段错误 400。MCP 另有[白名单](mcp.md) |
| S-27 | `GET /studio/projects/{project_id}/raw` | 按项目读取原始定义，不转贴原始内容 |
| S-28 | `PUT /studio/projects/{project_id}/raw` | `expected_digest`、`content`；受摘要和定义校验 |
| S-29 | `POST /studio/projects/{project_id}/assets/{kind}` | multipart：`expected_digest`、`file`；受素材校验，摘要冲突 409 |
| S-30 | `GET /studio/projects/{project_id}/assets/{kind}` | 返回图像与 `ETag`；不存在 404，私有缓存 |
| S-31 | `DELETE /studio/projects/{project_id}/assets/{kind}` | query `expected_digest`，按 `kind` 删除 |

## 扩展、连接器与代码动作

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| S-2 | `GET /studio/extensions/server` | 读取 Studio 扩展服务描述，不等同于开发者 MCP 工具列表 |
| S-3 | `GET /studio/mcp-registry` | 读取 Studio 连接器注册目录，不是本包 MCP 注册面 |
| S-4 | `GET /studio/connectors` | `connectors`；只说明连接器定义，不示例配置内容 |
| S-5 | `GET /studio/connector-directory` | 查询连接器目录；目录可见不等于已连接 |
| S-6 | `POST /studio/connectors/inspect` | `source` 选择 `text` 或 `url`；不得提交含凭据的描述或地址 |
| S-7 | `PUT /studio/connectors/{connector_id}` | `connector`；`auth` 仅写 `kind`、`name`、`env_var`。`env_var` 是服务端变量名，不是凭证；请求和响应不传第三方凭证原值 |
| S-8 | `DELETE /studio/connectors/{connector_id}` | 按 `connector_id` 删除本人连接器定义 |
| S-9 | `POST /studio/connectors/{connector_id}/test` | `operation_id`、`arguments`；不得在参数（尤其 `header_` 键）填凭证或用户数据。缺少服务端凭证为 `CONNECTOR_CREDENTIAL_NOT_CONNECTED`；不展示测试响应内容 |
| S-10 | `GET /studio/projects/{project_id}/code-actions` | `actions`、`digest` |
| S-11 | `GET /studio/projects/{project_id}/code-actions/{action_id}` | 动作定义及当前 `digest` |
| S-12 | `PUT /studio/projects/{project_id}/code-actions/{action_id}` | `expected_digest`、`action`、`source`；定义内 `action_id` 必须与路径一致 |
| S-13 | `DELETE /studio/projects/{project_id}/code-actions/{action_id}` | query `expected_digest`；冲突 409 |
| S-14 | `POST /studio/projects/{project_id}/code-actions/{action_id}/test` | `expected_digest`、`arguments`；按动作输入 schema 校验，测试沙箱不联网 |
| S-24 | `POST /studio/projects/{project_id}/code/execute` | `runtime`、`entry`、`arguments`；入口必须已选为项目代码资源，不是任意执行入口 |

## AI 构建、预览、测试与发布前检查

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| S-15 | `POST /studio/builders` | `kind`：`skill` 或 `experience` |
| S-16 | `GET /studio/builders/{builder_id}` | 按 `builder_id` 读取构建状态 |
| S-17 | `POST /studio/builders/{builder_id}/messages` | `text`、`expected_revision`；用当前修订提交 |
| S-18 | `POST /studio/builders/{builder_id}/messages/stream` | 同样输入；流式响应，不按单个 JSON 读取 |
| S-19 | `POST /studio/builders/{builder_id}/materialize` | `expected_revision`、可选 `directory`；落为项目，不是发布 |
| S-32 | `POST /studio/projects/{project_id}/preview-sessions` | `permission_mode`、`candidate_type`、`skill_name`；预览草稿或已安装 Skill |
| S-33 | `GET /studio/projects/{project_id}/preview-sessions/{preview_session_id}` | 按项目和预览会话读取 |
| S-34 | `POST /studio/projects/{project_id}/preview-sessions/{preview_session_id}/messages` | `text`，可选 `provider_profile_id`；图像使用 `image_payload_ref`、`image_media_type`、`image_sha256` |
| S-35 | `DELETE /studio/projects/{project_id}/preview-sessions/{preview_session_id}` | 结束该预览；成功 204，无正文 |
| S-36 | `POST /studio/projects/{project_id}/tests` | `name`、`input_text`、`permission_mode`、`expected_result`、`media_paths`；不要填内部素材路径 |
| S-37 | `POST /studio/projects/{project_id}/tests/{test_id}/result` | `status`、`summary`，可选 `run_id`、`evidence`；记录属于该项目的测试 |
| S-38 | `POST /studio/projects/{project_id}/tests/{test_id}/run` | `provider_profile_id` 可选；运行已建测试，不是虚拟眼镜代跑 |
| S-40 | `GET /studio/projects/{project_id}/publish-readiness` | query 必填 `version`，`release_notes` 默认空；读 `ready`、`blocking_errors`、`warnings`，不是 [C-31](console/publish-and-install.md) 的 Runtime 修订检查 |
| S-41 | `GET /studio/projects/{project_id}/releases` | `releases`；只读项目的版本列表 |

## 已知限制

- 连接器凭证由服务端按 `auth.env_var` 读取；`env_var` 只是变量名。快照仓内无写入这些变量的 API 或界面。托管环境中由谁、如何配置对应值**无法核对**（见 [gaps.md](gaps.md)）。不要把凭证填进测试参数，尤其不要使用 `header_` 键。
