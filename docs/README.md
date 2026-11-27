# 第三批：开发者平台与留云调用面——导读

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 读者

要调用开发者平台／留云服务的外部开发者或对接方。不是 Host 实现指南，也不是契约。

## 本批与已公开文档的关系

- 本批是**第三批**文档与调用约定，**不是第四份契约**。
- 已公开的设备契约、体验编写面契约、Host↔运行时契约与第二批 `docs/api/` 的已冻正文**一字不改**。重叠处只交叉引用，**不重复加总**。见 `published-index.md`。
- 第二批统计（`docs/api/` 的 238、147 等）**这期不重开**。

## 文件地图

| 类 | 文件 | 快照条数 |
|---|---|---:|
| 总约定 | `conventions.md` | — |
| Console | `console/README.md` 及六个分组文件 | 124 |
| Studio | `studio.md` | 43 |
| 虚拟眼镜 | `virtual-glasses.md` | 79 |
| Marketplace | `marketplace.md` | 14 |
| 账号鉴权 | `account.md` | 9 |
| Memory 调用类型 | `memory.md` | 9（Console 测试记忆 HTTP） |
| 手机页面／收件箱／权限 | `phone-inbox-permissions.md` | 23 |
| MCP | `mcp.md` | 8 个工具 + 薄 skill |
| 缺口与不在范围 | `gaps.md` | — |
| 已公开文档索引 | `published-index.md` | — |

Console 分组文件：`identity-and-credit.md`、`authoring.md`、`publish-and-install.md`、`testing.md`、`runtime-edit-and-ab.md`、`integrations.md`。

## 计数怎么读

- 七类现版合计 **301** 条 = 124 + 43 + 79 + 14 + 9 + 9 + 23（真源 `kele-console@0e21422315af5294749fcde59478bf92350f0f4c`，已于 2026-11-26 锁定）。
- 虚拟眼镜 79 条中有 **52** 条是浏览器扮手机 Host 的内部面（V-28–V-79），只在虚拟眼镜章用一段说明，不列为稳定对外接口。
- 301 − 52 = **约 249** 条进入本批文档范围。其中按锁定口径**不对外**的条目只出现在 `gaps.md`，不在各章写调用手册。本批**不另算一套对外总数**。
- Memory：9 条是 Console 测试记忆 HTTP；**面向生产用户记忆、给开发者直接调的独立 Memory REST 仍为 0 条**。
- 类外项目**不计入 301**，见[缺口表](gaps.md)。

## 每章的写法

先写本章调用约定（基址、鉴权差异、身份范围、允许通道、留云声明、与已公开文档的关系），再按盘点编号列出可对外条目：方法、路径、关键字段、已知限制。编号（C-、S-、V-、M-、A-、Me-、P-）与锁定盘点一致，便于对账。

路径表里前缀已在表头给出时，行内只写前缀之后的部分。`{…}` 只用于凭据类路径参数。

## 状态词

- **快照已有**：路径与字段在验收快照中核到。
- **托管入口已可登录，最小路径已走通**：见根 README 与 `conventions.md`。不等于全部 LIVE 路由已对齐；新增或未走通的路由仍不得视为 LIVE 已稳定。
- **已核对／仍缺／无法核对或不在本切版**：见 `gaps.md`。
