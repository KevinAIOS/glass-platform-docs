# 账号：复用已开通登录态

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

基址和请求头见[总约定](conventions.md)。用已开通的手机／Console 登录态作为 `Authorization: Bearer`，只读写本人资料或当前会话；不加设备头。账号服务与密钥留云，不提供离线账号系统；此组没有发布通道，关联自用发布限 `channel=self`。这是第三批登录态调用约定，不改公开契约；未纳入的账号操作见[缺口](gaps.md)。

| ID | 方法与路径 | 关键字段与限制 |
|---|---|---|
| A-1 | `GET /api/v1/phone/auth/me` | 未登录返回 `signed_in: false`；已登录返回 `signed_in`、`user`，其中有 `user_id`、`call_name`，云模式可能带 `device_id`、`cloud_user_id`。`phone` 仅记字段名，不记录值 |
| C-5 | `GET /api/v1/console/profile` | Console 资料与 `onboarded`，不同于手机登录确认；计数仍归 [Console](console/identity-and-credit.md) |
| A-6 | `POST /api/v1/phone/auth/me/name` | 只改本人显示名。正文 `name`，成功回 `ok`、`call_name`；未登录 401 |
| A-4 | `POST /api/v1/phone/auth/sign-out` | 不需要正文；成功 `ok`。云端解绑失败可能回 503，但本地退出已完成，不等同于撤销所有设备会话 |

Console 资料操作 C-6、C-7 与 CLI 身份确认 C-110 见 [Console 身份章](console/identity-and-credit.md)，不重复计入账号类。市场账号视图见 [M-1](marketplace.md)。
