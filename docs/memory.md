# Memory：留云调用类型

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

验收快照有 **9 条 Console 测试记忆 HTTP**，本章只写作留云调用类型。**面向生产用户记忆、给开发者直接调的独立 Memory REST 仍为 0 条。** 数据与服务留云，不提供可离线完整迁移。

沿用[总约定](conventions.md)基址与 Console Bearer，前缀 `/api/v1/console/vg/sessions/{session_id}/memory`。仅限本人会话的 Console 测试身份与测试空间；查看测试记忆不等于授予 Experience 记忆权限，授权操作也只影响符合声明的测试安装。无发布通道；上游自用发布仅 `channel=self`。与[公开契约](published-index.md)仅交叉引用。MCP 首版不封装 Memory。

## Console 测试记忆

| ID | 方法与后缀 | 关键字段与限制 |
|---|---|---|
| Me-1 | `GET`（无后缀） | 可选 query `work_slug`；读 `scope`、`status`、`declaration`、`grants` 和两类记忆视图，只说明结构，不转贴记录 |
| Me-2 | `POST /dream` | 可选 query `work_slug`；回执有 `operation_id`、`status`；准备条件不满足 409 |
| Me-3 | `POST /reset` | `scope`（`experience`／`user`）、`work_slug`；只重置测试空间 |
| Me-4 | `GET /result` | 可选 query `work_slug`；读取历史测试结果，无记录 404，不能恢复为当前授权 |
| Me-5 | `POST /continue` | `source_session_id`、可选 `source_slug`；只能向本人正在准备的测试延续 |
| Me-6 | `PUT /grants` | `permission`（`read`／`write_timeline`）、`state`（`allowed`／`while_running`／`not_allowed`）；限当前有效测试安装，授权不能越过作品声明 |
| Me-7 | `POST /user` | `text`、`kind`、可选 `dimension`、`request_id`；准备测试用户记忆，不写生产数据 |
| Me-8 | `POST /search` | `question`、`scope`、`limit`；只查测试空间 |
| Me-9 | `POST /augmentation` | `content`、`section`、整数 `ttl_rounds`、`request_id`；按测试会话准备临时补充内容 |

## 其他调用类型（不另计 HTTP）

- Me-T1：后端记忆接入 `aios2/memory.py`，通过 `MEMORY.md` 和 `aios://memory` 形状供相应运行环境使用；不是任意账号 REST。
- Me-T2：经 `DocumentWorkspace` 使用 documents 工具；账号模式按已验证所有者隔离，见第二批 `docs/api/14-tool-registry.md`，不重复加总。
- Me-T3：代码型 Experience SDK 的 `POST /api/v1/phone/perception/experiences/{slug}/code/memory/{operation}`，`operation` 为 `remember`／`search`／`forget`；受 Experience 的记忆权限约束，不是独立开发者 REST，也不计入 301。见 `docs/api/15-code-experiences.md`。
- Me-T4：随平台提供的 bundled Memory Experience 通过其运行环境使用，数据和服务留云。

其余边界见[缺口](gaps.md)。
