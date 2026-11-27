# 手机页面、收件箱与权限

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

沿用[总约定](conventions.md)基址及请求头，表中路径接 `/api/v1/phone`。复用已开通手机登录态的 `Authorization: Bearer`；服务端按账号及适用的设备、安装范围隔离，不由调用方加设备头指定身份。这里是托管产品面，没有发布通道；关联的开发者自用发布只走 `channel=self`。市场、账号与用户状态留云，不转贴收件箱、隐私、语音或授权数据。本批承接第二批 `18-cloud-only.md`、`20-not-in-this-release.md` 点名的产品页面；打断见 `08-attention.md`，[索引](published-index.md)列明公开文件，已冻正文和统计不变。

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| P-1 | `GET /home` | `schema_version`、`device`、`needs_you`；是首页视图，不是设备契约 |
| P-2 | `GET /market` | query `category`、`q`、`cursor`、`limit`（1–100）；为手机消费目录 |
| P-3 | `GET /market/{slug}` | `card`、`version`、`description`、`outputs`、`permissions`；不可见或无法读取发布包时 404 |
| P-4 | `GET /market/stories/{story_id}` | 指定故事及 `blocks`，不等于安装结果 |
| P-5 | `GET /developers/{developer_id}` | `developer`、`verified`、`experiences`；消费页，不是身份接口 |
| P-6 | `GET /interrupt/held` | query `since`、`experience`、`limit`；无打断门组件时返回空列表 |
| P-7 | `POST /interrupt/feedback` | 按 Attention 的 `Feedback` 模型提交；多用户模式在快照中回 503 `MULTIUSER_ATTENTION_FEEDBACK_UNAVAILABLE` |
| P-8 | `GET /privacy` | `capabilities` 按权限聚合，含 `permission`、`users`；不转贴用户记录 |
| P-9 | `GET /privacy/summary` | `items` 按 Experience 汇总权限；不把未请求项计作已授权 |
| P-10 | `GET /inbox` | query `state`（默认 `pending`）；按本人及适用设备范围读取 |
| P-11 | `POST /inbox/{item_id}/answer` | 按 `item_id` 回答对应条目；正文随条目类型校验，不跨设备或账号回答 |
| P-12 | `GET /settings/interrupt` | 读本人打断规则；已登录账号首次读取可初始化默认规则 |
| P-13 | `PUT /settings/interrupt` | 提交本人打断规则配置对象；不是对某条打断的反馈 |
| P-14 | `GET /settings/assistant` | 读可选方案与本人选择；未配置时 503 |
| P-15 | `GET /settings/assistant/voice` | `voice`、`package_id`、`source`；未配置时 `voice` 可为空 |
| P-16 | `POST /settings/assistant/voice` | `text`；只用前 400 字解析该句语音配置，不负责播放 |
| P-17 | `PUT /settings/assistant` | `package_id` 为字符串或空值；禁用或不可用的方案不接受切换 |
| P-18 | `POST /experiences/{slug}/permissions/{permission}` | body `state`，query `confirmed`；运行中收回权限可能先回 `needs_confirm`，不可代替用户确认 |
| P-19 | `GET /experiences/{slug}/permissions` | 读该安装的声明与实际授权；声明本身不是同意 |
| P-20 | `POST /experiences/{slug}/sensor-use` | 按 `slug` 上报权限使用事件；不是授予权限，也不是传输感知素材的入口 |
| P-21 | `GET /experiences/{slug}/permission-usage` | query `limit`（1–200，默认 100），仅该安装的用量记录 |
| P-22 | `GET /experiences/{slug}/consents` | 只读该安装的同意记录 |
| P-23 | `POST /experiences/{slug}/consents` | 仅 `category`、`resource`、`state` 三个字符串；感知权限变更走 P-18 |

P-X 的手机 Experience 列表、详情、输出回退、启停和卸载共六条，只引用第二批 `docs/api/07-experience-host.md`，不计入本章 23 条。
