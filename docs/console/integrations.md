# Console · 服务器集成（webhooks）与数据请求

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

- 前缀 `/api/v1/console`；Bearer。按账号隔离。
- 两族在起草前都做过字段级检查（内部检查记录）：webhook **创建响应会回传一次签名密钥原值**；数据请求**只是申请声明，不返回任何用户数据**，未见凭证字段。
- 数据源与数据供给**留云**，不提供可离线替代。webhook 投递内容属于你自己作品的运行数据，按用户数据对待。

## 服务器集成：webhooks（C-118–C-122）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-118 | POST | `/webhooks` | 请求：`url`（8–2000 字符；线上须 `https://`，不得带用户名密码，不得解析到内网地址）、`events[]`（1–3 项，取值只有 `wake`、`output`、`install`）、`work_id`（可选，只收该作品的事件）。响应：`webhook_id`、`url`、`work_id`、`events`、`secret_hint`、`created_at`，以及**仅此一次出现的 `secret`**。错误：422 `WEBHOOK_EVENT_UNKNOWN`／`WEBHOOK_URL_INVALID`；409 `WEBHOOK_LIMIT`（每账号最多 10 个） |
| C-119 | GET | `/webhooks` | `webhooks[]`（字段同上但**不含 `secret`**，只有 `secret_hint`）、`events`（可订阅事件列表） |
| C-120 | DELETE | `/webhooks/{webhook_id}` | 删除（连同投递记录）。响应 `removed: true`；不存在 404 `WEBHOOK_NOT_FOUND` |
| C-121 | POST | `/webhooks/{webhook_id}/test` | 同步发一次测试投递并返回投递记录（只发一次，不重试） |
| C-122 | GET | `/webhooks/{webhook_id}/deliveries` | 查询 `limit`（1–200，默认 50）。`deliveries[]`：`delivery_id`、`webhook_id`、`event`、`test`、`status_code`、`error`、`ok`、`duration_ms`、`attempts`、`request`、`response_excerpt`、`at` |

### 签名密钥

- `secret` **只在 C-118 创建响应中出现一次**。调用方须当场安全保存；之后无法再取回，只能看到 `secret_hint`。本文档不示例其值或格式。
- 不要把 `secret` 写进代码仓、文档、日志、截图或聊天。丢失或怀疑泄露时，删除该 webhook（C-120）后重建。

### 投递与校验

- 投递为 `POST`，`Content-Type: application/json`，`User-Agent: AIOS-Webhooks/1`。
- 请求头：`X-AIOS-Event`（事件名）、`X-AIOS-Signature`（形如 `t=<Unix 秒>,v1=<十六进制>`）；测试投递另带 `X-AIOS-Test: 1`。
- 签名算法：以 `secret` 为密钥，对字节串「`<t 的十进制>` + `.` + 原始请求体」做 HMAC-SHA256，十六进制小写即 `v1`。接收方应按原始字节重算并做常量时间比较，并检查 `t` 的新鲜度。
- 事件体：`id`（事件 id）、`type`、`test`、`created_at`、`work_id`、`data`。
  - `wake`：`data` 含 `experience`、`activity_id`、`session_id`、`start_reason`、`context`、`occurred_at`。
  - `output`：`data` 含 `experience`、`activity_id`、`text`、`delivery_kind`、`occurred_at`。
  - `install`：`data` 含 `product_id`、`installer`（安装者化名，不是账号 id）、`enabled`。
- 超时 3 秒；真实事件失败时按 1 秒、4 秒再试，最多共 3 次（5xx、408、429 与网络错误会重试，地址本身不合法不重试）。重定向不跟随。

边界：`output` 事件的 `text`、`wake` 事件的 `context`，以及投递记录中的 `request`、`response_excerpt`，是你作品对用户的输出与运行上下文，按用户数据对待，本文档不示例其内容。

## 数据请求（C-114–C-117）

代码型作品向其它 Experience 申请读取数据时，先在 Console 登记一份**申请声明**。

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-114 | GET | `/data-sources` | 查询 `q`（最多 100 字，按名称／简介／发布者过滤）。`sources[]`：`source_id`、`name`、`publisher`、`own`（是否你自己的作品）、`summary`、`mode`。来源是你自己的 Experience 与已上架的目录商品 |
| C-115 | POST | `/works/{work_id}/data-requests` | 请求：`text`（申请说明，4–2000 字）、`purpose`（用途，2–500 字）、`source_ids[]`（1–8 个，取自 C-114）、`fields[]`（1–32 项，每项 `key`（标识符格式，≤ 64 字符）、`type`、`description`）。响应：`request_id`、`work_id`、`text`、`purpose`、`sources`、`fields`、`status`、`created_at` |
| C-116 | GET | `/works/{work_id}/data-requests` | `requests[]`（字段同上） |
| C-117 | DELETE | `/works/{work_id}/data-requests/{request_id}` | 响应 `removed: true`；不存在 404 `DATA_REQUEST_NOT_FOUND` |

要点：

- 只对代码型作品开放，否则 409 `NOT_AN_APP_WORK`。
- 未知来源 422 `DATA_SOURCE_UNKNOWN`；不能申请读自己 422 `DATA_SOURCE_SELF`；字段名重复 422 `DATA_FIELD_DUPLICATE`。
- 快照中新建申请的 `status` 固定为 `declared`。已对照盘点与快照核对：本切版无审批或供给路由，不补写不存在的数据读口；只记录申请声明，供给留云，见 `../gaps.md`。

## 已知限制

- webhook 事件来源是运行时真实事件挂点；2026-11-27 最小路径未核托管环境的事件投递，不承诺已对到验收快照。
- 数据请求的审批与供给流程不在本切版（已核对：快照仅有申请声明，无审批或供给路由）。
