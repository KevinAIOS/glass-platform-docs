# aios-experience-hello（薄 skill，打法说明）

本稿随公开仓 KevinAIOS/glass-platform-docs 发布。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

这不是第二套运行时，也不要直接裸调 API。调用请走第一版 MCP 工具（候选包 `@aios-glass/developer`），或候选客户端的等价方法。

状态：内部、邀请制、未公开、未发版。只能发到「只给自己」。不上商店。

## 何时说话

这是守候类打法。被叫醒才开口。未被叫醒时不说话，不算失败。不要改成「启动就说话」，不要发明具体叫醒场景。不使用摄像头、麦克风、位置或 Memory。

AI 助手同样遵守：未被叫醒（用户没提出要做 Experience 的请求）时不必主动推进这些步骤。

## 最短路径

1. 用 `whoami` 确认当前是开发者本人，且资料已开通。开发者须显式设置 `AIOS_TOKEN` 或 `AIOS_SESSION_FILE`，使用本人的 Console 登录态。不要做短信登录，不要向用户索取验证码后替他登录。
2. 用 `create_experience` 新建空白守候类 Experience，名称例如 Hello。工具会固定 `kind=experience`、`creation_mode=blank`、`experience_mode=guardian`。读回 `creation_mode` 可能为空，不影响后续发布。
3. 先 `get_experience` 拿到 `digest`，再用 `update_experience` 提交自己的守候指令：只在被叫醒且有话要说时打一声招呼。不要在启动、测试开始或安装之后主动开口。可选同时写 `description`、`full_description`、`categories`。
4. 开发者在已验收 Console 测试页自跑。用 `get_test_evidence` 读发布检查用的测试证据。`pass` 与 `runs_done`、`last_run_at` 如不一致，以 `pass` 与发布检查「成功测试」为准。首版 MCP 不代跑虚拟眼镜。
5. 用 `get_publish_readiness`（带 `version` 与 `release_notes`）做发布前检查。通过后用 `publish_to_self` 发到只给自己。`channel` 固定 `self`，工具会拒绝 `store` 与 `cohort`。
6. 可选：`create_self_install_link` 生成约 10 分钟有效的自用安装链接。不要把兑换 url 或码写入文档、回执或聊天。首版不在真机兑换。

## 边界

- 邀请制，没有公开入口；本包未发到 npm，用本地路径引用。
- 不上商店，不走代码上传，不与仓内 `runtime-client` 等代码样例混为一条。
- 不做 Memory、账号密钥管理、Admin、商店 / 测试批次发布、真机兑换、一键虚拟眼镜代跑。
- 新建本轮测试作品，不改已有 Hello 作品。
