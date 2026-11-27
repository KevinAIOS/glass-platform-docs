# Console · 身份与资料、CLI whoami、额度、模型与价格、首页

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

前缀 `/api/v1/console`；Bearer（登录态或 API Key）。账号数据与计费账本**留云**；额度类路由只读，本批不写可离线账本。号码类字段在本组路由里不出现；账号号码只在 `../account.md` 的 A-1 中以字段名出现。

## 身份与资料（C-5–C-7）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-5 | GET | `/profile` | 响应：`name`、`intro`、`website`、`privacy_url`、`onboarded`（布尔）、`updated_at`。从未填写时 `name` 为空串、`onboarded: false` |
| C-6 | PUT | `/profile` | 请求：`name`（必填，最多 20 字）、`intro`（最多 60 字）、`website`、`privacy_url`（须以 `http://` 或 `https://` 开头，最多 300 字符）。字段错误 422 `INVALID_FIELD`（带 `field`）。响应同 C-5 |
| C-7 | POST | `/profile/onboarded` | 无请求体；记下「看过引导」。响应同 C-5 |

说明：C-5 的 `name` 是开发者署名，会出现在发布页署名（C-30 响应 `publisher`）。它与 A-6 改的「显示名」（`call_name`）不是同一字段。

已有回执：C-5 在 2026-11-13 LIVE 最小路径上返回 200（历史结果，不证明快照行为）。

## CLI／API Key 身份（C-110）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-110 | GET | `/cli/whoami` | 响应：`user_id`、`via`（`api_key` 或 `session`）、`works`（该账号代码型作品数） |

MCP 首版不使用 C-110；它供 CLI 与 API Key 调用方确认身份。

## 额度（C-2、C-3、C-16、C-17）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-2 | GET | `/credit` | 当前额度摘要（账本留云） |
| C-3 | GET | `/credit/ledger` | 查询 `limit`（1–500，默认 50）。响应 `entries[]` |
| C-16 | GET | `/credit/by-work` | 查询 `days`（1–365，默认 30）。响应 `days`、`works[]`：`work_id`、`name`（作品已删或不属于你时为空）、`spent_micro`、`calls`、`input_tokens`、`output_tokens`、`unpriced_calls`、`last_at` |
| C-17 | GET | `/credit/by-model` | 查询 `days`。响应 `days`、`models[]`：`profile_id`、`spent_micro`、`calls`、`input_tokens`、`output_tokens`、`unpriced_calls` |

边界：只读。充值、计费规则、账本写入不在本批，留云。C-2 摘要与 C-3 条目的逐字段形状本批未展开（见 `../gaps.md`）。

## 模型与价格（C-4）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-4 | GET | `/models` | 只列已启用的模型档。每项：`profile_id`、`display_name`、`model_id`、`gateway`、`sees_images`、`tools`、`price`（`input_fen_per_million`、`output_fen_per_million`；未定价为 `null`） |

## 首页（C-123）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-123 | GET | `/home` | Console 首页汇总视图。逐字段形状本批未展开（见 `../gaps.md`） |

## 交叉引用

- `GET /api/v1/phone/auth/me`（A-1）、`POST /api/v1/phone/auth/me/name`（A-6）、退出登录（A-4）：`../account.md`。
- MCP `whoami` 同时调 A-1 与 C-5：`../mcp.md`。
- API Key 管理（C-8–C-10）与测试批次（C-11–C-15）：不对外，见 `../gaps.md`。
