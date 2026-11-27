/** 复用已有 LIVE / Console 登录态。没有独立鉴权接口，不做短信登录。 */
export interface AuthConfig {
    apiBase: string;
    token: string;
    /** 仅用于说明来源，不含密钥。 */
    source: "constructor" | "env" | "session-file";
    sessionFile?: string;
}
export interface LoadAuthOptions {
    token?: string;
    apiBase?: string;
    sessionFile?: string;
}
/**
 * 解析登录态：优先显式参数，其次 AIOS_TOKEN / AIOS_API_BASE，
 * 仅在未提供凭据时读取显式指定的会话文件。
 * 返回的 token 只给 HTTP 客户端用，调用方不要打印。
 */
export declare function loadAuth(opts?: LoadAuthOptions): AuthConfig;
//# sourceMappingURL=auth.d.ts.map