# Console · Runtime 编辑与 A／B 对比

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

> **快照已有；登录后可以看到相关编辑界面，但仍不得视为 LIVE 上已经稳定可调用。** 本页 10 条路由在验收快照 `kele-console@0e21422315af5294749fcde59478bf92350f0f4c` 中存在，Console 前端也在使用（`RealityRuntimeEditor.tsx`、`RealityComparison.tsx`）。2026-11-27 登录托管入口后可以看到 Reality Runtime 编辑界面，但本次最小路径没有把这些路由当作已稳定可调用。本页写的是快照上的调用形状，不是 LIVE 可用性承诺。详见 `../gaps.md`。

## 调用约定

- 前缀 `/api/v1/console`；Bearer。只对作品主人生效（否则 404 `WORK_NOT_FOUND`）。
- 写入带 `expected_digest` 乐观锁；请求模型都**禁止多余字段**（多传字段即 422）。
- 修订引用统一形状 `source_revision`：`rev`（≥ 1）+ `package_digest`（64 位小写十六进制）。`runtime_variant` 取 `as_recorded`（默认，按录制时的 Runtime）或 `default`（平台默认 Runtime）。
- 「确认工具」「准备工具」「观察工具」的源码都是 Runtime 源码的一部分，**经 C-104 一条写入**，没有单独的 HTTP。运行时它们经 Reality Node 的内部回调执行，结果经虚拟眼镜事件呈现；那些内部回调（C-1）不对外。
- 本阶段 MCP **不封装**本页任何路由。
- 交叉引用：Reality Runtime 的实现仓为 `KevinAIOS/reality-runtime`；观察与订阅语义以第二批 `docs/api/01-reality-observe.md`、`02-reality-subscribe.md`、`03-observers.md` 为准。确认与材料的产物面见第二批 `docs/api/16-artifacts.md` 与虚拟眼镜 V-23（`../virtual-glasses.md`）。

## Runtime 编辑（C-100–C-104）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-100 | GET | `/works/{work_id}/reality-runtime/default-source` | 平台默认 Runtime 源码（只读，供复制） |
| C-101 | GET | `/works/{work_id}/reality-runtime` | 查询 `revision`（可选，≥ 1）。不给：当前可编辑视图；给：该修订的只读视图，另带 `readonly: true`、`source_revision`、`source_metadata`。修订不存在 404 `RUNTIME_REVISION_NOT_FOUND`；修订无源码 409 `RUNTIME_REVISION_SOURCE_UNAVAILABLE` |
| C-102 | POST | `/works/{work_id}/reality-runtime/checkpoints` | 请求 `expected_digest`。把当前源码存成一个修订检查点；响应含修订元数据与 `source_revision` |
| C-103 | POST | `/works/{work_id}/reality-runtime/forks` | 请求 `source_revision`（必填）、`runtime_variant`、`name`（可选，1–80 字）。从某一修订分叉 |
| C-104 | PUT | `/works/{work_id}/reality-runtime` | 请求：`expected_digest`（必填）、`binding`（对象或 `null`）、`files[]`（每项 `path`、`content`）、`initialize`／`initialize_observer`／`initialize_confirmation`／`initialize_context`／`initialize_preparation`（布尔）、`copy_default`（可选：`session_id`、`source_ref`、`component_id`）、`server_entry`、`server_tools`、`phone_files[]`、`phone_entry`、`initialize_phone`、`build_phone` |

`copy_default.component_id` 在快照中可取：`context-selection`、`execution-window`、`factual-observer`、`factual-scheduler`、`audio-observer`、`qwen-observer`。这些组件名是快照内部组成，随 Runtime 演进可能变化，不应视为稳定枚举。

## A／B 对比（C-105–C-109）

同一段录制输入上，用两份 Runtime 选择（A、B）各跑一次并比较。

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-105 | GET | `/works/{work_id}/reality-captures` | `captures[]`：该作品可用于对比的录制输入（来自 `record_for_compare` 的虚拟眼镜会话，见 `../virtual-glasses.md` V-2） |
| C-106 | POST | `/works/{work_id}/reality-comparisons` | 请求：`capture_session_id`、`a`、`b`（各为 `{source_revision, runtime_variant}`）、`cap_yuan`（> 0，有上限）、`observation_wait_seconds`（0–300，默认 0）。录制不存在 404 `CAPTURE_NOT_FOUND` |
| C-107 | GET | `/works/{work_id}/reality-comparisons` | `comparisons[]` |
| C-108 | GET | `/reality-comparisons/{comparison_id}` | 单次对比，含两臂（`arms.a`、`arms.b`）状态与保存的可视回执 |
| C-109 | POST | `/reality-comparisons/{comparison_id}/stop` | 停止对比 |

对比完成后，可在发布时把某一臂作为测试来源：C-32 的可选字段 `comparison`（`comparison_id`、`arm`）配合 `source_revision`（见 `publish-and-install.md`）。这条组合同样不视为 LIVE 已稳定。

## 已知限制

- **可见不等于已稳定**：见页首。2026-11-27 登录后可以看到 Reality Runtime 编辑界面，但本页路由仍不视为 LIVE 已稳定可调用。公开 OpenAPI 目录在同日上午仍是旧的 345 条，不能单独证明这些路由存在或缺失。
- **超窗**：默认与自定义 Runtime 的真实回放均已完成，代表样本共同超窗。已知限制，不是否决项。
- **X3 转写异常与首声样本差异**：按原始结果保留；对比中涉及 X3 来源录制时，两臂差异可能部分来自转写与首声样本，而非 Runtime 本身。
- `runtime_variant=default` 依赖平台默认 Runtime 的当期版本；同一 `source_revision` 在不同时期用 `default` 跑，结果可能不同。
