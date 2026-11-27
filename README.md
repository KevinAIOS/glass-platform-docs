# glass-platform-docs

> **状态声明（2026-11-27，America/New_York，EST）**：本仓是已授权公开的开发者平台文档与 MCP 客户端。托管入口 `https://api.kevinaios.com:8443/console/` 已可登录，文档所写最小开发者路径已走通可用。未发 npm。不等于开源 Console 或开始拉人，也不表示平台已全部完成或全部 API 已对齐。

本仓库公布 AIOS **开发者平台与留云调用面**的第三批 API 文档与调用约定，以及面向 Console／云 API 的第一版 MCP 客户端与薄 skill（`packages/developer/`）。许可 Apache-2.0（见 `LICENSE`、`NOTICE`）。本阶段不发 npm。

## 版本：不是同一份东西

本仓文档与客户端版本为 **v0.1.0**，附注标签 **`platform-api-v0.1.0`**。

它与下列已公开标签或版本**不是同一份东西**，互不替代、互不约束：

| 已公开项 | 它的版本／标签 | 与本仓关系 |
|---|---|---|
| `KevinAIOS/glass-contract`（设备契约） | `v0.1.0` | 只引用，不改 |
| `KevinAIOS/glass-sdk`（第一版 SDK 与体验编写面契约） | `v0.1.0`；体验编写面契约 v0.1.0 | 只引用，不改；MCP 不在该仓 |
| `KevinAIOS/host-runtime-contract`（Host↔运行时契约） | 契约 v0.1.0，标签 `contract-v0.1.0` | 只引用，不改 |
| 同仓第二批 API 文档 `docs/api/` | 附注标签 `api-docs-v0.1.0` | 只交叉引用，不重开统计 |
| `@aios/glass`、`@aios/glass-cli` 包版本 | 各自版本 | 无关 |

`platform-api-v0.1.0` 只标记本仓这一批文档与客户端的版本，不是契约版本号，也不是 `glass-contract` / `glass-sdk` 的 `v0.1.0`，也不是 `host-runtime-contract` 的 `contract-v0.1.0`。

## 这是什么、不是什么

**是**：给要调用开发者平台／留云服务的开发者与对接方看的调用约定与接口目录，加一份只走「只给自己」通道的 MCP 客户端。

**不是**：设备契约；体验编写面契约；Host↔运行时契约；第四份契约；Console／Studio 产品源码；`kele-console` 的公开镜像。本仓不含 `kele-console`、Hub、Gateway 或 Console 前端的任何源码或目录树。

## 两条 Experience 路径，不要混

1. **glass-sdk 侧载正路**：`create → registerApp + aios.json → build／pack → sideload`。见 `KevinAIOS/glass-sdk` 的 `docs/开发者正路.md` 与 `docs/体验编写面契约.md`。本仓不重写这条路。
2. **Console 空白／指令路径**：在 Console 新建空白守候类 Experience → 写指令 → 读测试证据 → 发布前检查 → 发到「只给自己」→（可选）自用安装链接。本仓 MCP **只覆盖这条路的最小闭环**。

## 托管入口

默认挂载约定：

- API 基址：`https://api.kevinaios.com:8443`
- 前端挂载：`CONSOLE_BASE=/console/`
- 托管入口：`https://api.kevinaios.com:8443/console/`

2026-11-27，Kevin 部署了新的前端之后，已登录该入口并把文档所写最小开发者路径走通。该入口对这条路径可用。本次走通没有改已有作品，也没有发到商店。

不要据此把平台写成已经全部完成，或全部 API 已经对齐。公开 OpenAPI 目录 `https://api.kevinaios.com:8443/openapi.json` 在 2026-11-27 上午匿名检查时仍是旧的 345 条目录；目录过期不能证明路由不存在，但也不能当成已更新。部分 Console 界面仍显示「还没接」（例如观察／表现／导出的部分区域）。虚拟眼镜第三层／守候计划翻译因未配置 `ARK_API_KEY`／`ARK_BASE_URL` 而未启用，这没有挡住最小路径。登录后可以看到 Reality Runtime 编辑相关界面，但这不等于这些面已在 LIVE 上稳定可调用。文档中的路径与字段仍以验收快照 `KevinAIOS/kele-console@0e21422315af5294749fcde59478bf92350f0f4c` 为真源。

## 文档所写的最小 Console 路径

`whoami` → `create_experience` → `get_experience` → `update_experience` → 在 Console 测试页自跑虚拟眼镜 → `get_test_evidence` → `get_publish_readiness` → `publish_to_self` → （可选）自用安装码。

2026-11-27 已在托管入口把这条路径走通：发布前检查走的是 Studio S-40 `GET /api/v1/platform/studio/projects/{id}/publish-readiness`（HTTP 200），不是 C-31；`publish_to_self` 只发到本账号「只给自己」，版本 `v0.1.0`；随后在界面创建了自用安装码。安装码是一次性、短时有效的，本文档不写码值，也不写任何 `aios://install/…` 链接。逐工具说明见 `docs/mcp.md`。

## 目录

- `docs/README.md`：本批导读、七类与 MCP 文件地图、计数读法。
- `docs/conventions.md`：调用约定、鉴权与留云总述。
- `packages/developer/`：MCP 客户端与薄 skill `aios-experience-hello`。包名 `@aios-glass/developer`，保留 `private: true`，许可 Apache-2.0；本阶段不发 npm。

## 留云

市场（审核、签名、分发、计费、商店网络）、Memory 数据与服务、账号与密钥、运维 Admin、未脱敏遥测、用户数据**始终留云**，本仓不提供可离线替代。

## 已知限制与缺口

见 `docs/gaps.md`，以及各章「已知限制」一节。主要包括：创建后读回 `creation_mode` 可能为空；`test-evidence` 的 `pass` 与 `runs_done`／`last_run_at` 可能不一致；虚拟眼镜「通过」不以是否说话为准；代表样本共同超窗；X3 转写异常与首声样本差异；Runtime 编辑与 A／B 对比即使登录后能看到相关界面，仍不视为 LIVE 已稳定。
