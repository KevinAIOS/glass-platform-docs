# Console · 发布到只给自己、自用安装链接、观察

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

- 前缀 `/api/v1/console`；Bearer。
- **通道只写 `channel=self`（只给自己）。** 快照请求模型的 `channel` 类型仍含 `store`（商店）、`cohort`（测试批次），但这两个取值**不对外**；本页不写它们的细则（见 `../gaps.md`）。MCP 在发请求前拒绝 `self` 以外的任何通道。
- 发布与安装记录留云。商店审核、签名、分发控制不在本页（Marketplace 的 `stop-distribution` 不对外，见 `../gaps.md`）。
- 安装链接的创建响应**含一次性原值**（兑换码与兑换地址）。本页不写、不示例这些值；兑换接口（A-8、A-9）不对外。

## 发布（C-30–C-35）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-30 | GET | `/works/{project_id}/releases` | 响应：`releases[]`、`channels`（各通道当前槽位；本批只读 `self`）、`review`、`next_version`、`publisher`（`name`、`privacy_url`、`website`，来自 C-5 开发者资料） |
| C-31 | POST | `/works/{project_id}/release-readiness` | 请求：`version`（`x.y.z`，必填）、`release_notes`（最多 5000 字）、`source_revision`（**必填**：`rev` ≥ 1、`package_digest` 64 位十六进制）、`runtime_variant`（`as_recorded` 默认，或 `default`）。用于检查**绑定某一 Runtime 修订**的发布。响应为发布检查结果，另带 `project`、`runtime_source` |
| C-32 | POST | `/works/{project_id}/releases` | 请求（本批写法）：`channel: "self"`、`version`（可选，`x.y.z`；不给则用 `next_version`）、`release_notes`（最多 5000 字）。快照另有可选字段 `source_revision`、`runtime_variant`、`comparison`（`comparison_id`、`arm`：`a`／`b`）、`release_id`（把已有一版换到通道）；不传 `source_revision` 时按作品当前内容发布，旧请求体仍有效。响应：`release_id`、`version`、`status`、`runtime_source`、`channel`，以及与 C-30 相同的视图字段 |
| C-33 | POST | `/works/{project_id}/releases/{release_id}/rollback` | 请求（可选）`channel`；本批只写 `self`。响应：`channel`、`release_id`、`version`、`reinstalled` 与视图字段 |
| C-34 | POST | `/works/{project_id}/channels/{channel}/stop` | 本批 `channel` 只写 `self`：停用「只给自己」槽位的分发。这**不是**商店停发（商店分发控制是 Marketplace M-13，不对外） |
| C-35 | POST | `/works/{project_id}/channels/{channel}/resume` | 本批 `channel` 只写 `self`：恢复 C-34 停用的槽位 |

发布错误码（快照）：`PUBLISH_NOT_READY`（409，发布检查未过，`message` 列出阻断项）、`RELEASE_NOT_FOUND`（404）、`RELEASE_NOT_DISTRIBUTABLE`（409）、`RELEASE_SOURCE_CONFLICT`（422）、`CHANNEL_EMPTY`（409）、`ALREADY_CURRENT`（409）、`ROLLBACK_CHANNEL_UNKNOWN`（409）、`WORK_NOT_FOUND`（404）。

发布前检查：MCP 首版用 Studio 的 `GET …/publish-readiness`（S-40，见 `../studio.md`），不换用 C-31。2026-11-27 在托管入口走通最小路径时，S-40 `GET /api/v1/platform/studio/projects/{id}/publish-readiness` 返回 HTTP 200；当时没有调用 C-31。C-31 面向「从验过的 Runtime 修订发布」，与 `runtime-edit-and-ab.md` 配合，仍不视为 LIVE 已稳定。

已有回执：C-32 在 2026-11-13 LIVE 最小路径上以 `channel=self` 返回 200（历史结果）：`status: private`，通道只有 `self`。2026-11-27 再次走通时，把该次作品只发到本账号「只给自己」，版本 `v0.1.0`，没有发到商店。

## 自用安装链接（C-36–C-39）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-36 | POST | `/works/{project_id}/install-links` | 请求 `channel: "self"`（默认即 `self`）。响应：`link_id`、`token_hint`、`release_id`、`version`、`channel`、`created_at`、`expires_at`、`status`、`redeemed_at`、`redeemed_by_self`、`redeemed_device`、`install_receipt`、`runtime_source`；**另含一次性原值字段 `token` 与 `url`，只在创建响应中出现一次** |
| C-37 | GET | `/works/{project_id}/install-links` | 链接列表；不含一次性原值 |
| C-38 | GET | `/works/{project_id}/install-links/{link_id}` | 单条链接状态；不含一次性原值 |
| C-39 | GET | `/works/{project_id}/install-links/{link_id}/phone-mount` | 只读：该链接在手机侧的装载状态 |

要点：

- 有效期 10 分钟。`status` 取值 `waiting`／`expired`／`redeemed`。
- 「只给自己」槽位还没发过版本时 409 `CHANNEL_EMPTY`；槽位已停用时 409 `DISTRIBUTION_STOPPED`。
- 创建响应里的 `token`、`url` 是兑换用的一次性原值：**不要写进文档、回执、日志或聊天**，本页也不示例。`token_hint`、`redeemed_device` 只写字段名。
- MCP `create_self_install_link` 默认只返回摘要（`link_id`、`channel`、`version`、`status`、`release_id`、`created_at`、`expires_at`、`url_present`、`token_present`），一次性原值不进摘要（`../mcp.md`）。
- 本批不执行兑换，相关边界见[缺口表](../gaps.md)。
- 2026-11-27 走通最小路径时，在界面创建了自用安装码。安装码是一次性、短时有效的，本文档不写码值，也不写任何 `aios://install/…` 链接。

已有回执：C-36 在 2026-11-13 LIVE 上以 `self` 返回 200（历史结果；回执不含兑换值，未兑换、未真机安装）。

## 观察（C-40）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-40 | GET | `/works/{project_id}/observe` | 查询 `days`，只接受 `7` 或 `30`（默认 7）。作品发布后的运行观察汇总 |

边界：观察结果是你自己作品的运行汇总；未脱敏遥测与他人数据不在本批范围。逐字段形状本批未展开（见 `../gaps.md`）。

## 已知限制

- 快照新增的 ship +2 条具体是哪两条，2026-11-13 原文无法判定；本页按快照全部列出。
- C-32 的可选字段（`source_revision` 等）与 C-31 仍不视为 LIVE 已稳定；2026-11-27 走通的是只给自己的自用发布。只用 `{channel, version, release_notes}` 的旧请求体在 2026-11-13 LIVE 上走通过。
- 部分观察／表现／导出界面仍可能显示「还没接」；2026-11-27 走通最小路径时见过这类提示，不把它写成已经可用。
