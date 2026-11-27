# `@aios-glass/developer`：第一版 MCP 与客户端

> 公开文档（2026-11-27，America/New_York，EST）。托管 Console 入口已可登录，文档所写最小开发者路径已走通可用。不等于发 npm、开源 Console 或拉人。

仅覆盖 Console 空白守候 Experience 的最小自用闭环。不是 `glass-sdk` 侧载路径，不进 `glass-sdk`；保留 `private: true`，许可 Apache-2.0，本阶段不发 npm。调用和八个工具见 [MCP 章](../../docs/mcp.md)。

## 本地构建和自检

使用 Node.js 18 或更新版本。在本目录运行 `npm install`、`npm run build`。`npm run smoke` 仅用进程内 MCP 传输读工具列表并测试守卫；不创建 API 客户端、不读会话、不联网。`examples/hello-usage.ts` 只打印步骤，无配置及远程副作用。

## 受邀开发者调用约定

托管入口已可登录，文档所写最小开发者路径已走通可用；这不等于全部 API 已对齐。`npm run mcp` 启动 stdio server；通过自己的安全环境显式设置 `AIOS_TOKEN` 或 `AIOS_SESSION_FILE`，不得提交会话文件。`AIOS_SESSION_FILE` 指向自己掌管的本地 JSON 文件，字段为 `token` 和可选 `api`，不提供内容示例。独立调用客户端可用 `AiosClient.fromEnv()`；没有默认会话路径，也没有单独的登录 API。

基址默认 `https://api.kevinaios.com:8443`，可显式设 `AIOS_API_BASE`。2026-11-27 已用该基址走通最小路径；公开 OpenAPI 目录当时上午仍是旧的 345 条，不能当成全部路由已对齐。请求复用 `Authorization: Bearer`，不加设备头。只处理自己的作品；发布和安装链接固定 `channel=self`。日志保留脱敏，一次性原值不进入 MCP 摘要。待发布版本不得携带凭据或用户数据。

操作顺序见[薄 skill](skill/aios-experience-hello.md)。首版不代跑虚拟眼镜、不真机兑换、不加 Runtime 编辑／A／B，也不做商店分发。
