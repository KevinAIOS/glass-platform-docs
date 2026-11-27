# Console · 场景测试、回归、测试证据、素材、回放 v3、抽象订阅试验台

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

## 调用约定

- 前缀 `/api/v1/console`；Bearer。作品、场景、运行都只对主人可见（他人的返回 404）。
- 本页写的是**模拟与离线测试**面：场景测试、回归用例、回放 v3（模拟时钟）、抽象订阅试验台。**真实运行走虚拟眼镜**（`../virtual-glasses.md`）；回放 v3 请求 `mode=real` 会被拒绝（403 `REAL_IS_VIRTUAL_GLASSES`）。
- 素材（视频帧、音频、转写）属于开发者自己上传的测试数据。本批不把录制素材内容写进文档；响应中的媒体地址是**短期签名地址**（带过期与签名查询参数），不要缓存或转贴。
- 会消耗额度的操作（场景测试运行、抽象试验台运行等）受请求中 `cap_yuan` 等上限约束；账本留云。

## 场景测试（C-41–C-52、C-60）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-41 | GET | `/test/capabilities` | `tools`、`vision_profile_id`、`text_profile_id`、`max_upload_bytes`、`default_fps`、`default_threshold`、`local_media`、`transcriber` |
| C-42 | POST | `/works/{work_id}/scenes` | `multipart/form-data`：`file`（视频，只收 mp4／mov／m4v／webm／mkv，否则 422 `SCENE_FORMAT`）、`name`（可选）。服务端缺媒体工具时 503 `FFMPEG_MISSING` |
| C-43 | GET | `/works/{work_id}/scenes` | `scenes[]` |
| C-44 | DELETE | `/works/{work_id}/scenes/{scene_id}` | 删除场景，并取消其进行中的运行、清掉抽象试验台中该场景的数据。响应 `deleted`、`scene_id` |
| C-45 | GET | `/scenes/{scene_id}/media/{kind}` | `kind` 为 `poster`／`strip`／`video`。Bearer 或签名查询参数二选一（签名地址取自其它响应）。只导入了帧的场景读 `video` 返回 404 `VIDEO_NOT_UPLOADED` |
| C-46 | POST | `/works/{work_id}/scenes/{scene_id}/runs` | 请求：`rev`（可选，作品修订号）、`sample_fps`（0.2–2.0）、`threshold`（0.3–0.95）、`judge_profile_id`、`experience_profile_id`（可选模型档） |
| C-47 | GET | `/works/{work_id}/scenes/{scene_id}/runs` | 该场景的运行列表 |
| C-48 | GET | `/runs/{run_id}` | 单次运行 |
| C-49 | POST | `/runs/{run_id}/cancel` | 取消运行 |
| C-50 | GET | `/runs/{run_id}/frames/{index}` | 运行中的帧（签名地址） |
| C-51 | GET | `/runs/{run_id}/wakes/{n}` | 第 n 次叫醒的详情 |
| C-52 | POST | `/runs/{run_id}/wakes/{n}/rerun` | 重跑某次叫醒：`rev`、`say`（最多 500 字）、`profile_id`（均可选） |
| C-60 | POST | `/works/{work_id}/test-records` | 写一条测试记录：`source`（默认 `glasses`）、`run_id`、`passed`、`summary`（1–300 字）、`evidence`（对象） |

## 回归用例（C-53–C-55、C-57–C-59）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-53 | POST | `/works/{work_id}/cases` | 请求：`scene_id`、`at_ms`、`expect`（`wake`／`no_wake`／`say`）、`text`（可选，最多 300 字）、`note`（可选） |
| C-54 | GET | `/works/{work_id}/cases` | 用例列表 |
| C-55 | DELETE | `/works/{work_id}/cases/{case_id}` | 删除用例 |
| C-57 | POST | `/works/{work_id}/cases/run` | 请求：`rev`（可选）、`case_ids`（可选，最多 200）、`threshold` |
| C-58 | GET | `/works/{work_id}/cases/runs` | 回归批次列表 |
| C-59 | GET | `/works/{work_id}/cases/runs/{batch_id}` | 单个批次 |

## 测试证据（C-56）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-56 | GET | `/works/{work_id}/test-evidence` | 响应：`work_id`、`runs_done`（已完成的**场景测试**次数）、`last_run_at`、`regression`（最近完成的回归批次：`batch_id`、`rev_label`、`at`、`passed`、`failed`、`other`；没有则 `null`）、`pass`（布尔）、`detail`（说明文字） |

`pass` 的判定顺序（快照）：有最近回归批次时，以「无失败且至少一条通过」为准；否则有通过的虚拟眼镜测试记录即为 `true`；否则跑过场景测试即为 `true`；都没有为 `false`。

**已知限制：`pass` 与 `runs_done`／`last_run_at` 可能不一致。** `runs_done` 只数场景测试，而 `pass` 也会因虚拟眼镜成功记录变为 `true`，所以可能出现「`pass: true` 但 `runs_done: 0`、`last_run_at` 为空」（2026-11-12 历史回执中出现过）。以 `pass` 与发布检查中的「成功测试」项为准。

MCP `get_test_evidence` 指向本条（`../mcp.md`）。已有回执：2026-11-13 LIVE 返回 200（历史结果）。

## 素材（C-65–C-71）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-65 | POST | `/works/{work_id}/scenes/local` | 登记一段本地视频为场景：`name`（可选）、`filename`、`size_bytes`、`duration_ms`、`width`、`height`、`fps` 等 |
| C-66 | POST | `/works/{work_id}/scenes/{scene_id}/frames` | 上传帧 |
| C-67 | GET | `/scenes/{scene_id}/frames/{index}` | 读帧（签名地址） |
| C-68 | POST | `/works/{work_id}/scenes/{scene_id}/audio` | 上传音频 |
| C-69 | POST | `/works/{work_id}/scenes/{scene_id}/audio/end` | 音频结束：`status`（`done`／`no_audio`／`undecodable`／`failed`）、`note` |
| C-70 | GET | `/scenes/{scene_id}/transcript` | 读转写 |
| C-71 | POST | `/works/{work_id}/scenes/{scene_id}/finish` | 完成场景：`strip_jpeg_base64`（可选缩略条） |

## 回放 v3 与合成时间线（C-72–C-77、C-80）

回放 v3 是**模拟**：模拟时钟 + 按真值回答，只查守候计划的逻辑，**不是测试**。真实运行请用虚拟眼镜。

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-72 | GET | `/test/v3/capabilities` | `modes`（`ideal`、`ceiling` 为模拟；`real` 标为走虚拟眼镜、不可用）、`translator`、`research`（研究素材是否启用）、`budgets`、`synthetic`（合成模板列表） |
| C-73 | GET | `/works/{work_id}/scenes/{scene_id}/v3/tracks` | 响应 `tracks`、`binding`、`plan_subs` |
| C-74 | PUT | `/works/{work_id}/scenes/{scene_id}/v3/tracks` | 请求：`duration_ms`、`signals[]`（每项须有 `signal`、`at_ms`）、`events[]`、`expect[]`、`budget`、`bind`、`source`。不合法 422 `TRACKS_INVALID` |
| C-75 | POST | `/works/{work_id}/scenes/{scene_id}/v3/runs` | 请求：`mode`（`ideal` 默认／`ceiling`；`real` 被拒）、`plan`（可选，不给用作品当前守候计划）、`kind`（`prompt`／`code`）、`cap_yuan`（0–20）。没有守候计划 409 `NO_WATCH_PLAN`；计划不合法 422 `WATCH_PLAN_INVALID`。响应 `run_id`、`status: running` |
| C-76 | GET | `/works/{work_id}/scenes/{scene_id}/v3/runs` | 最近 30 次：`run_id`、`scene_id`、`status`、`mode`、`created_at`、`finished_at`、`error`、`logic_only`、`recall`、`fp_per_hour` |
| C-77 | GET | `/v3/runs/{run_id}` | 单次回放全文（不含主人标识） |
| C-80 | POST | `/works/{work_id}/scenes/synthetic` | 合成时间线：`template`（取 C-72 `synthetic` 中的 id）、`name`（可选）。未知模板 404 `TEMPLATE_NOT_FOUND`。合成时间线**只验逻辑、未测识别准确度** |

### 研究素材（C-78、C-79）——只写存在性与边界

| ID | 方法 | 路径 | 可写到的程度 |
|---|---|---|---|
| C-78 | GET | `/research/materials` | 响应顶层有 `enabled`（布尔）。未启用时 `enabled: false` 并给出原因 |
| C-79 | POST | `/works/{work_id}/scenes/research` | 请求：`dataset`、`video_id`、`name`（可选）。未启用、素材不在白名单或属于冻结测试集时 403 `MATERIAL_BLOCKED` |

边界：

- 是否启用研究素材由服务端配置决定；托管环境是否启用**无法核对**（本批不检查现网或服务器环境，见 `../gaps.md`）。
- 素材来源与内容**留云**。可导入的素材来自第三方研究数据集，其许可**仅限非商业用途**；本文档不列素材清单、编号或来源明细。
- 冻结测试集与冻结集参与者一律不能导入。

## 抽象订阅试验台（C-81–C-99）

| ID | 方法 | 路径 | 关键字段 |
|---|---|---|---|
| C-81 | GET | `/abstract/config` | 试验台配置 |
| C-82 | POST | `/works/{work_id}/abstract/cards/read` | 读一条描述生成卡片：`text`（1–200 字）、`scene_kind`（`日常`／`上班`／`上课`） |
| C-83 | POST | `/works/{work_id}/abstract/cards` | 保存卡片：`sub_key`（可选）、`card` |
| C-84 | GET | `/works/{work_id}/abstract/cards` | 卡片列表 |
| C-85 | POST | `/works/{work_id}/abstract/estimate` | 费用预估：`scene_id`、`mode`（`fast`／`nearline`／`review`）、`frame_every_s`、`decision_points` |
| C-86 | POST | `/works/{work_id}/abstract/runs` | 开始运行：`scene_id`、`card_id`、`mode`、`cap_yuan`（0–5，默认 1.5）、`frame_every_s`、`decision_points` |
| C-87 | GET | `/works/{work_id}/abstract/runs` | 运行列表 |
| C-88 | GET | `/abstract/runs/{run_id}` | 单次运行 |
| C-89 | POST | `/abstract/runs/{run_id}/cancel` | 取消 |
| C-90 | GET | `/abstract/calls/{call_id}` | 单次模型调用详情 |
| C-91 | GET | `/abstract/runs/{run_id}/windows/{n}` | 第 n 个窗口 |
| C-92 | PUT | `/abstract/events/{event_id}/label` | 标注：`verdict`（`ok`／`wrong`）、`reason`（`no_basis`／`misread`／`overreach`／`neighbor`）、`neighbor`、`true_ms`、`field_wrong[]`、`note` |
| C-93 | DELETE | `/abstract/events/{event_id}/label` | 删除标注 |
| C-94 | POST | `/abstract/runs/{run_id}/misses` | 记一次漏报：`true_ms`、`note` |
| C-95 | DELETE | `/abstract/labels/{label_id}` | 删除标签 |
| C-96 | GET | `/works/{work_id}/abstract/stats` | 统计 |
| C-97 | GET | `/abstract/runs/{run_id}/export.jsonl` | 导出 JSONL |
| C-98 | GET | `/abstract/runs/{run_id}/export.csv` | 导出 CSV |
| C-99 | DELETE | `/works/{work_id}/abstract` | 清空该作品的试验台数据 |

## 已知限制

- **超窗**：默认与自定义 Runtime 的真实回放均已完成，代表样本共同超窗。这是验收 README 记录的已知限制，不是本批否决项；本批不承诺把效果补进标注窗口。
- **X3 转写异常与首声样本差异**：Meta 与 X3 Pro 已验证原接入路径，X3 相关转写异常与首声样本差异按原始结果保留。素材转写（C-70）在不同设备来源上可能表现不同。
- C-56 见上文「测试证据」。
- 回放 v3 的 `ideal`／`ceiling` 都是模拟，结果不能当真实测试通过。
