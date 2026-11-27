# Console

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

- **前缀**：`/api/v1/console`。基址与总约定见 `../conventions.md`。
- **鉴权**：`Authorization: Bearer`。快照中 Console 段接受两种 Bearer：Console 登录态，或 Console API Key（`KeyAwareAuthenticator`）。API Key 的管理接口（C-8–C-10）**不对外**，本批不提供密钥材料。
- **身份范围**：按作品 ID 寻址的 `works/` 路由只对作品主人生效；不是自己的作品返回 404（`WORK_NOT_FOUND`）。
- **通道**：只写 `channel=self`。`store`／`cohort` 不对外。
- **留云**：额度与计费账本、账号数据、发布与安装记录都在云上；本章只写调用约定。
- **与已公开文档**：信号目录与代码型作品只交叉引用第二批 `docs/api/`，不重数（见 `../published-index.md`）。
- **不在本章**：`/api/v1/console/vg/…` 虚拟眼镜路由归 `../virtual-glasses.md`；`…/vg/sessions/{session_id}/memory…` 归 `../memory.md`。这些虽挂在 Console 前缀下，按七类不在 Console 的 124 条里重复计。

## 本章条数

Console 现版 **124** 条（快照 `console/api.py:66-108` 装配）。

| 分组文件 | 盘点编号 | 条数 |
|---|---|---:|
| `identity-and-credit.md` | C-2–C-7、C-16、C-17、C-110、C-123 | 10 |
| `authoring.md` | C-18–C-29、C-61–C-64、C-111–C-113、C-124 | 20 |
| `publish-and-install.md` | C-30–C-40 | 11 |
| `testing.md` | C-41–C-60、C-65–C-99 | 55 |
| `runtime-edit-and-ab.md` | C-100–C-109 | 10 |
| `integrations.md` | C-114–C-122 | 9 |
| 不对外（`../gaps.md`） | C-1、C-8–C-15 | 9 |
| **合计** | | **124** |

C-32 的 `store`／`cohort` 通道、C-34／C-35 的 `cohort` 通道虽在可对外条目内，但这些取值本身不对外，细则只在 `../gaps.md`。

## Console 段已知限制（总览）

- 创建后读回 `creation_mode` 可能为空（Studio S-20，见 `../studio.md`）。
- C-56 测试证据：`pass` 与 `runs_done`／`last_run_at` 可能不一致（`testing.md`）。
- 回放与 Runtime：代表样本共同超窗；X3 转写异常与首声样本差异（`testing.md`、`runtime-edit-and-ab.md`、`../virtual-glasses.md`）。
- Runtime 编辑与 A／B 对比：快照已有；2026-11-27 登录后可以看到 Reality Runtime 编辑界面，仍不视为 LIVE 已稳定（`runtime-edit-and-ab.md`）。
