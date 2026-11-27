# 已公开契约、SDK 与第二批文档索引

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

本批只交叉引用，不复制已冻正文，不重算 238、147 或把第二批条目加进七类。**本机未核到远程提交，引用以公开仓默认分支与已核文件名为准。** 下列文件名基于本地公开树和锁定提纲；不能把本地提交或历史收口记录当成当前远程 HEAD。`host-runtime-contract` 与 `reality-runtime` 的远程默认分支现状未能独立核实，后者仅按仓名引用。

| 公开仓 | 引用位置与用途 |
|---|---|
| `KevinAIOS/glass-contract` | `README.md`、`docs/STABILITY.md`、`docs/OPERATIONS.md`：设备契约与稳定面，不改其 75 个操作 |
| `KevinAIOS/glass-sdk` | `docs/开发者正路.md`、`docs/体验编写面契约.md`、`docs/稳定面与v1空操作.md`、`docs/CLI.md`、`docs/Native-SDK.md`：写 Experience 与侧载的正路，本批 MCP 不进此仓 |
| `KevinAIOS/host-runtime-contract` | `docs/Host运行时契约.md` 与 `docs/api/README.md`：Host↔运行时契约和第二批 API 总入口；记录中的 `contract-v0.1.0` 与 `api-docs-v0.1.0` 不是本批版号 |
| `KevinAIOS/reality-runtime` | Reality 实现仓，仅按仓名引用，不复制实现 |
| `KevinAIOS/agent-runtime` | `README.md`、`HARNESS.md`：Agent Runtime 实现，Harness 不另立公开标准 |
| `KevinAIOS/glass-host` | `README.md`、`contracts/aios/README.md`：Host 与侧载实现；`runtime-client` 是 Host 客户端，不是 Experience 编写 SDK。文件名按本机发布树核对，本机无公开克隆，远程 HEAD 与当前文件路径未核实 |

## 第二批文件对照

以下文件均在 `KevinAIOS/host-runtime-contract` 的 `docs/api/` 下。

| 既有面 | 文件与本批关联 |
|---|---|
| Reality、观察器、感知 | `01-reality-observe.md`、`02-reality-subscribe.md`、`03-observers.md`、`04-local-perception.md`、`12-perception-tools.md`。快照 Glass 信号与手机感知 12 + 12，较冻结点有 mount、runs、subscriptions 等增量；第二批不重开 |
| Agent Runtime 会话、Run、Activity、WS | `05-agent-runtime-http.md`、`06-agent-runtime-ws.md`；能力和 provider profiles 参见 `10-capabilities.md` 及 Runtime HTTP 页 |
| Experience 委托、安装启停 | `07-experience-host.md`。手机 Experience 列表、详情、输出回退、启停、卸载 P-X 六条只交叉引用 |
| Attention、输入预备 | `08-attention.md` 对照手机打断产品面；`09-input-prep.md` 对照虚拟眼镜测试代理 V-20–V-24 |
| Skills、工具注册、Hub 管理 MCP | `11-skills.md`、`14-tool-registry.md`、`13-mcp.md`；后者不是第三批开发者 MCP |
| 代码型 Experience | `15-code-experiences.md`。快照手机侧 30 条基础 + 4 条辅助；历史 2026-11-13（America/New_York）仅数辅助四条，本批不回补冻结统计 |
| 产出、材料、任务资产 | `16-artifacts.md`；“确认与材料”亦涉及 C-104 的 Runtime 源码及 V-23 确认，未形成新的 Console 专属 HTTP |
| Host 客户端与侧载 | `17-runtime-client.md`、`19-host-sideload.md` |
| 留云与未纳入 | `18-cloud-only.md` 的市场七个 `experiences.*` 与手机市场消费页；`20-not-in-this-release.md` 点名的 Console／Studio／虚拟眼镜、账号、Memory、手机页面由本批按锁定范围承接，不改原页。仍排除项见[缺口](gaps.md) |

两条 Experience 路径不混用：SDK 侧载走 create → `registerApp` 与 `aios.json` → build／pack → sideload；本批 [MCP](mcp.md) 只覆盖 Console 空白／指令、自用发布及自用安装链接的最小闭环。
