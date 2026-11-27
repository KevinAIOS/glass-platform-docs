# Console · 编写、历史、AI 改、包检查、输出声明、信号目录、代码型作品

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

前缀 `/api/v1/console`；Bearer（登录态或 API Key）。作品只对主人可见。本组路由写的是作品定义与它的历史，不涉及用户数据。作品本体的新建、读取与通用写入走 Studio（`../studio.md` 的 S-20、S-21、S-26）；本组是 Console 编写页在作品之上的专用操作。

带 `expected_digest` 的写入是乐观锁：与当前作品 digest 不符时返回 409，调用方应重新读取后再写。

## 编写（C-18–C-23）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-18 | POST | `/works/{work_id}/read` | 请求 `prompt`（可选，最多 4000 字）。由平台读指令并给出可采用的守候计划等建议 |
| C-19 | PUT | `/works/{work_id}/wake_on` | 请求 `expected_digest`（可选）、`entries[]`（最多 8 条叫醒条件） |
| C-20 | PUT | `/works/{work_id}/watch_plan` | 请求 `expected_digest`（可选）、`plan`（守候计划对象，可为 `null`）、`replace_wake_on`（默认 `true`：采用计划时替换旧叫醒条件，旧的可在历史中恢复） |
| C-21 | GET | `/works/{work_id}/watch_plan` | 读当前守候计划 |
| C-22 | GET | `/works/{work_id}/perception` | 读感知设置 |
| C-23 | PUT | `/works/{work_id}/perception` | 请求 `video`、`audio`、`speech_boost`（均为字符串设置项） |

守候类默认：被叫醒才说话。本批不建议把提醒策略改成「启动就说话」；MCP 也拒绝这类指令（`../mcp.md`）。

## 历史（C-24–C-26）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-24 | GET | `/works/{work_id}/history` | 修订列表 |
| C-25 | GET | `/works/{work_id}/history/{rev}` | 某一修订的内容 |
| C-26 | POST | `/works/{work_id}/history/{rev}/restore` | 恢复到该修订（产生一条新修订） |

## AI 改（C-27–C-29）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-27 | POST | `/works/{work_id}/revise` | 请求 `instruction`（1–1000 字，改法说明）、`base`（可选，最多 4000 字，改写所基于的文本） |
| C-28 | POST | `/drafts/revise` | 不绑定作品的草稿改写，请求形状同 C-27 |
| C-29 | POST | `/works/{work_id}/ai-draft` | 采用 AI 草稿：请求 `instructions`（1–4000 字）、`note`（默认「和 AI 对话」，最多 1000 字） |

AI 改会消耗额度（见 `identity-and-credit.md`）。

## 包检查（C-61）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-61 | POST | `/works/{work_id}/package/check` | 请求 `content`（`EXPERIENCE.yaml` 文本，最多 200 000 字符）。只检查 Experience 作品，否则 409 |

边界：C-61 只**检查**清单文本，不上传、不安装。MCP 首版**不走代码包上传**，也不调用 C-61；代码包上传是 C-111（下文），与 MCP 的空白／指令路径不是同一条路。

## 输出声明（C-62–C-64）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-62 | GET | `/works/{work_id}/outputs` | 当前输出声明与作品 `digest` |
| C-63 | PUT | `/works/{work_id}/outputs` | 请求 `outputs[]`（最多 6 项）。校验失败 422 `OUTPUTS_INVALID`（带 `errors[]`，每项含 `where`、`message`）；并发改动 409。响应含新 `digest` |
| C-64 | POST | `/works/{work_id}/outputs/preview` | 请求 `outputs[]`（可选，不给则用已保存的）。用最近一次完成的场景测试生成预览；响应含 `run`（`run_id`、`finished_at`、`scene_name`，没有可用测试时为 `null`） |

仅对有 Experience 清单的作品可用，否则 409。预览里的媒体地址是短期签名地址，不要缓存或转贴。

## 信号目录（C-124）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-124 | GET | `/signals` | Console 编写页可选的 Reality 信号目录 |

交叉引用：信号本身的语义与订阅以第二批 `docs/api/01-reality-observe.md`、`02-reality-subscribe.md`、`03-observers.md` 为准；本条只是 Console 侧的目录视图，不重复加总。

## 代码型作品（C-111–C-113）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-111 | POST | `/works/import` | `multipart/form-data`：`file`（代码包）、`work_id`（可选，推到已有作品）、`source`（`upload` 或 `cli`）、`mode`（`create` 或 `push`）。成功响应：`ok`、`work_id`、`work_name`、`created`、`work_kind`、`replaced`、`version`、`checks[]`。超限 413；包不合格 422；类型或包名冲突 409／422（可能带 `existing_work_id`、`existing_work_name`） |
| C-112 | GET | `/works/{work_id}/versions` | `versions[]`：`version_id`、`work_id`、`package_id`、`version`、`source`、`sha256`、`size`、`file_count`、`signed`、`signer`、`sdk`、`filename`、`created_at`、`checks` |
| C-113 | GET | `/packages` | 查询 `limit`（1–100，默认 20）。最近上传的版本，另带 `work_name` |

交叉引用：代码型 Experience 的运行时接口以第二批 `docs/api/15-code-experiences.md` 为准；App 包与侧载以 `KevinAIOS/glass-sdk` 的 `docs/开发者正路.md` 为准。本组只写 Console 侧的导入与版本记录，不重复加总。

## 已知限制

- Studio S-20 新建后读回 `creation_mode` 可能为空（见 `../studio.md`），不影响本组编写操作。
- 空白草稿创建时可能已带平台默认指令与默认分类，不是空指令；写入前先读回再覆盖。
