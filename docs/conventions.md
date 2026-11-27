# 调用约定、鉴权与留云（总述）

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

本章是各章调用约定的总述。各专章只补本类差异，不另发明鉴权。

## 1. 基址

- API 基址：`https://api.kevinaios.com:8443`。
- 前端挂载：`CONSOLE_BASE=/console/`。
- 所有业务路径以 `/api/v1` 开头。Console 前端统一经 `/api/v1` + `Authorization: Bearer` 发请求（快照 `console/src/lib/api.ts`）。
- 托管入口：`https://api.kevinaios.com:8443/console/`。2026-11-27 已登录并把文档所写最小开发者路径走通，该入口对这条路径可用。这不等于全部 API 已对齐，也不等于发 npm、开源 Console 或拉人（见第 8 节与 `gaps.md`）。本机开发代理端口不是对外基址。

前缀一览：

| 前缀 | 用于 |
|---|---|
| `/api/v1/console` | Console（`docs/console/`）、虚拟眼镜（`virtual-glasses.md`）、Memory 测试记忆（`memory.md`） |
| `/api/v1/platform` | Studio（`studio.md`）、Marketplace（`marketplace.md`） |
| `/api/v1/phone/auth` | 账号鉴权（`account.md`） |
| `/api/v1/phone` | 手机页面／收件箱／权限（`phone-inbox-permissions.md`） |

## 2. 鉴权

- **复用已开通的 Console／手机登录态**，以 `Authorization: Bearer <登录态>` 调用。本批不发明新的鉴权端点。
- 本批**不写**发码、登录、app-token、bridge 的调用手册；这些接口不对外（见 `gaps.md`）。
- Console 段在快照上也接受 Console API Key 的 Bearer；但密钥的创建／列举／删除不对外，本批不提供密钥材料，也不描述密钥格式。
- 请求头：`Authorization`、`Accept: application/json`；有 body 时加 `Content-Type: application/json`。登录之后的业务 API 不加设备头。
- 少数只读资源不需要 Bearer（例如 M-4 目录分类、M-14 已发布资源），各章逐条标明。
- 未登录或登录态失效：多数路由返回 401；`GET /api/v1/phone/auth/me` 例外，返回 `{signed_in: false}`。

## 3. 身份范围

可写的身份约定：

| 路由 | 用途 | 所在章 |
|---|---|---|
| `GET /api/v1/phone/auth/me`（A-1） | 确认登录态与账号 | `account.md` |
| `GET /api/v1/console/profile`（C-5） | 开发者资料 | `console/identity-and-credit.md` |
| `POST /api/v1/phone/auth/me/name`（A-6） | 仅改显示名 | `account.md` |
| `POST /api/v1/phone/auth/sign-out`（A-4） | 退出登录 | `account.md` |
| `GET /api/v1/console/cli/whoami`（C-110） | CLI／API Key 身份确认 | `console/identity-and-credit.md` |
| `GET /api/v1/platform/account/me`（M-1） | Marketplace 账号摘要（与 A-1 不是同一条） | `marketplace.md` |

号码、邮箱、设备标识、token 只出现字段名，不出现值。所有作品类路由都按登录账号隔离：只能读写自己的作品，别人的作品返回 404。

## 4. 通道

本批允许的发布与安装通道**只有 `channel=self`（只给自己）**。快照的请求模型里仍有 `store`（商店）与 `cohort`（测试批次）取值，但这两个通道及其它任何通道**不对外**；文档正文与 MCP 都按 `self` 执行，MCP 客户端在发请求前拒绝其它通道。

## 5. 留云边界

- **Marketplace**：只写消费／安装／目录等调用约定。审核、签名、分发、计费、商店网络**留云**，不提供可离线替代。
- **Memory**：只写调用类型；数据与服务留云；生产用户独立 Memory REST 为 0；不提供可离线完整迁移。
- **账号鉴权**：只写调用约定与「复用已开通登录态」；不提供密钥材料；不做可离线账号系统。
- **运维 Admin、未脱敏遥测、用户数据**：不进本批正文；需要提到时只标「不在范围」，细节见 `gaps.md`。
- 额度与计费：只写只读查询；账本留云。

## 6. 与已公开契约的关系

本批不是第四份契约，也不修改 `KevinAIOS/glass-contract`、`KevinAIOS/glass-sdk`（含 `docs/体验编写面契约.md`）、`KevinAIOS/host-runtime-contract`（含 `docs/Host运行时契约.md` 与 `docs/api/`）的已冻正文。重叠处只交叉引用，不重复加总。索引见 `published-index.md`。

## 7. 两条 Experience 路径

- glass-sdk 侧载正路：`docs/开发者正路.md`（create → registerApp + `aios.json` → build／pack → sideload）。
- Console 空白／指令路径：本批 Console、Studio 章与 MCP 所写的路径。MCP 只覆盖其最小闭环。

两条路不得混写：MCP 不走代码包上传，也不调用侧载工具。

## 8. LIVE 与快照

- 文档路径与字段以验收快照 `kele-console@0e21422315af5294749fcde59478bf92350f0f4c` 为准。
- 2026-11-27，托管入口已可登录，最小开发者路径已走通可用。公开 OpenAPI 目录（`https://api.kevinaios.com:8443/openapi.json`）在同日上午匿名检查时仍是旧的 345 条；目录过期不能证明路由不存在，但也不能当成已更新。本仓不把全部快照路由写成 LIVE 已对齐。
- 快照相对 2026-11-13 新增的路由（Runtime 编辑、A／B 对比、虚拟眼镜 phone／playback／conversation／members、测试记忆等）：登录后可以看到部分相关界面（如 Reality Runtime 编辑），但仍不得视为 LIVE 上已经稳定可调用。

## 9. 不出现在任何正文中的材料

验证码、手机号、邮箱值、token、ticket、webhook 签名密钥、兑换 URL 全文、自用安装码原值、`aios://install/…` 链接、生产密钥、session 文件内容、第三方连接器凭证。凭据类路径参数一律写成 `{…}`。响应中带一次性原值的接口（C-36 安装链接、C-118 webhook 创建、V-2／V-13 虚拟眼镜票据）在对应章写明「只出现一次、不示例」。

## 10. 错误形状

多数 Console 路由的错误体为 `{"detail": {"code": "...", "message": "..."}}`，也有部分只给 `{"detail": "CODE"}`；账号与手机路由多为 `{"ok": false, "error": {"code", "message"}}`。`message` 面向人阅读；调用方应以 HTTP 状态码与 `code` 判断。各章列出的错误码均取自快照。
