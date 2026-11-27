/** LIVE API HTTP 客户端。请求头对照 Console api.ts 与 11-13 回执：Bearer、Accept；有 body 加 Content-Type。登录后不加设备头。 */
export declare class AiosHttp {
    readonly apiBase: string;
    private readonly token;
    constructor(apiBase: string, token: string);
    request<T>(method: string, path: string, opts?: {
        body?: unknown;
        query?: Record<string, string>;
    }): Promise<{
        http: number;
        data: T;
    }>;
    get<T>(path: string, query?: Record<string, string>): Promise<{
        http: number;
        data: T;
    }>;
    post<T>(path: string, body?: unknown): Promise<{
        http: number;
        data: T;
    }>;
    patch<T>(path: string, body?: unknown): Promise<{
        http: number;
        data: T;
    }>;
}
//# sourceMappingURL=http.d.ts.map