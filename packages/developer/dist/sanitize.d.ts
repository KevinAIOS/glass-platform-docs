/** 日志与回执脱敏：去掉 token、Authorization、手机号、验证码、安装兑换 url。 */
export declare function sanitizeForLog(value: unknown): unknown;
/** 安装链接给回执 / 日志用：保留 link_id、通道、状态、到期，去掉 url 与 token。 */
export declare function summarizeInstallLink(link: Record<string, unknown>): Record<string, unknown>;
//# sourceMappingURL=sanitize.d.ts.map