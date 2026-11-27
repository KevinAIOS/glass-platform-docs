# 首版开发者 MCP 与薄 skill

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

包在 [`packages/developer/`](../packages/developer/README.md)，包名 `@aios-glass/developer`，保留 `private: true`，许可 Apache-2.0，不发 npm。基址沿用[总约定](conventions.md)，客户端用 `Authorization: Bearer` 复用已开通登录态、只处理本人作品。MCP 启动使用显式的 `AIOS_TOKEN` 或 `AIOS_SESSION_FILE`，无默认会话路径；没有独立鉴权端点。账号密钥、托管测试、发布与安装服务留云。发布和链接固定 `channel=self`。2026-11-27 已在托管入口把文档所写最小路径走通（发布前检查走 S-40，不是 C-31）；这不等于全部 LIVE 路由已对齐。本包不是公开 SDK 侧载路径，不进入 `glass-sdk`，也不是第二批 `docs/api/13-mcp.md` 的 Hub 管理 MCP。

## 八个工具

| 工具 | 调用与边界 |
|---|---|
| `whoami` | `GET /api/v1/phone/auth/me`（[A-1](account.md)）和 `GET /api/v1/console/profile`（[C-5](console/identity-and-credit.md)）；确认登录与开通，只给号码存在性 `phone_present`，不传号码 |
| `create_experience` | `POST /api/v1/platform/studio/projects`（[S-20](studio.md)）；名称非空，固定 `kind=experience`、`creation_mode=blank`、`experience_mode=guardian`；读回 `creation_mode` 可为空 |
| `get_experience` | `GET /api/v1/platform/studio/projects/{id}`（[S-21](studio.md)）；必填 id，读 `digest` 后再更新 |
| `update_experience` | `PATCH /api/v1/platform/studio/projects/{id}`（[S-26](studio.md)）；必须传 `expected_digest`、`fields`，白名单 `instructions`、`name`、`description`、`full_description`、`categories`。拒绝要求使用摄像头、麦克风、位置或 Memory 的越权指令，也拒绝要求启动就说话 |
| `get_test_evidence` | `GET /api/v1/console/works/{id}/test-evidence`（[C-56](console/testing.md)）；`pass` 与 `runs_done`／`last_run_at` 可能不一致，凭测试证据及发布检查判定 |
| `get_publish_readiness` | `GET /api/v1/platform/studio/projects/{id}/publish-readiness`（[S-40](studio.md)）；query 必填 `version`，`release_notes` 可选，不换成 C-31 |
| `publish_to_self` | `POST /api/v1/console/works/{id}/releases`（[C-32](console/publish-and-install.md)）；只传 `channel=self`、`version`、`release_notes`，快照新增可选字段不改变旧正文兼容性 |
| `create_self_install_link` | `POST /api/v1/console/works/{id}/install-links`（[C-36](console/publish-and-install.md)），只传 `channel=self`。创建回包含一次性原值，摘要只留 `link_id`、`channel`、`version`、`status`、`release_id`、`created_at`、`expires_at`、`url_present`、`token_present`；原值不进摘要或日志 |

客户端在物化请求之前执行通道和指令守卫。一次性值使用 `summarizeInstallLink` 收窄，日志输出保留 `sanitizeForLog`。离线 smoke 用内存传输读取工具列表并检查守卫，不初始化客户端、不读取登录态。

薄 skill [`aios-experience-hello`](../packages/developer/skill/aios-experience-hello.md) 是操作说明，不是第九个工具：空白守候草稿 → 带摘要写入指令 → 开发者自行测试 → 读证据与发布检查 → 只给自己 → 自用安装链接。未被唤醒而安静不算失败。首版不代跑虚拟眼镜、不做真机兑换，不封装 Runtime 编辑、A／B、Memory、商店或管理面；详见[缺口](gaps.md)。
