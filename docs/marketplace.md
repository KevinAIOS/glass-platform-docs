# Marketplace：目录、消费与安装

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

沿用[总约定](conventions.md)基址，表中路径接 `/api/v1/platform`。本人通知、已装库及安装变更需要已开通登录态的 `Authorization: Bearer`；可匿名读的项目在表中单列。市场服务和数据留云，不提供离线市场；目录消费不等于发布权限，开发者自用发布只走 [Console](console/publish-and-install.md) 的 `channel=self`。其他分发边界见[缺口](gaps.md)。本章承接第二批 `docs/api/18-cloud-only.md`，安装启停与 `07-experience-host.md` 交叉引用，不改已冻正文、不重复计数。

| ID | 方法与相对路径 | 关键字段与限制 |
|---|---|---|
| M-1 | `GET /account/me` | `user_id`、`email`、`role`、`local`；邮箱只记字段名。这是市场身份视图，不是 A-1 |
| M-2 | `GET /account/notifications` | `notifications`；只读本人通知，不展示内容 |
| M-3 | `POST /studio/owned/ensure-installed` | 以当前身份处理本人已批准发布的安装；虽在 `/studio` 下仍归市场类 |
| M-4 | `GET /catalog/categories` | `categories`；不需要 Bearer |
| M-5 | `GET /catalog` | 可选 `kind`、`category`、`query`、`experience_mode`；允许匿名，按可见且已批准的目录筛选 |
| M-6 | `GET /library` | 读取本人已安装与所属库视图；草稿不作正式目录项 |
| M-7 | `GET /conversation-activations` | `skills`、`experiences`；匿名返回空列表，不等于可调用这些作品 |
| M-8 | `POST /products/{product_id}/install` | `enabled`，默认 `true`；仅安装当前身份可取得的商品 |
| M-9 | `GET /products/{product_id}/experience-config` | 按商品读 Experience 配置；不是项目原始定义或发布资源下载 |
| M-10 | `PATCH /products/{product_id}/installation` | `enabled`；只改本人安装状态，建议显式传布尔值 |
| M-11 | `POST /products/{product_id}/check-update` | 按 `product_id` 对照本人安装与可用版本；不代表有新版 |
| M-12 | `DELETE /products/{product_id}/installation` | 按 `product_id` 卸载本人的安装；不删除发布 |
| M-14 | `GET /assets/{product_id}/{version}/{digest}/{filename}` | 不需要 Bearer；`digest` 定位指定发布资源，不是私有草稿素材读口 |

手机消费者视图见 [P-2–P-5](phone-inbox-permissions.md)。第二批留云 `experiences.*` 工具与本章 HTTP 形状不是一套端点，见[索引](published-index.md)。
