/** 第一版 SDK：封装 2026-11-13 已验证的 API 最小路径。 */
import { type LoadAuthOptions } from "./auth.js";
import type { ApiResult, Experience, ExperienceUpdateFields, PublishReadiness, PublishToSelfResult, SelfInstallLink, TestEvidence, WhoamiResult } from "./types.js";
export interface AiosClientOptions extends LoadAuthOptions {
}
export declare class AiosClient {
    readonly apiBase: string;
    readonly authSource: "constructor" | "env" | "session-file";
    private readonly http;
    constructor(opts: {
        token: string;
        apiBase?: string;
        source?: AiosClient["authSource"];
    });
    /** 从环境变量或本地 session 文件构建。不会把 token 写到日志。 */
    static fromEnv(opts?: AiosClientOptions): AiosClient;
    /**
     * 确认当前是开发者本人、资料已开通。
     * GET /api/v1/phone/auth/me 与 GET /api/v1/console/profile。
     * 不回传手机号。
     */
    whoami(): Promise<WhoamiResult>;
    /**
     * 新建空白守候类 Experience。
     * 固定 kind=experience, creation_mode=blank, experience_mode=guardian。
     * 读回 creation_mode 可能为空（与 11-12 / 11-13 回执相同），不影响后续发布。
     */
    createExperience(input: {
        name: string;
    }): Promise<ApiResult<Experience>>;
    /** GET /api/v1/platform/studio/projects/{id} */
    getExperience(projectId: string): Promise<ApiResult<Experience>>;
    /**
     * PATCH /api/v1/platform/studio/projects/{id}，body `{ expected_digest, fields }`。
     * 须带乐观锁 digest。会拒绝调用摄像头／麦克风／位置／Memory 的指令，以及「启动就说话」。
     */
    updateExperience(projectId: string, input: {
        expected_digest: string;
        fields: ExperienceUpdateFields;
    }): Promise<ApiResult<Experience>>;
    /** GET /api/v1/console/works/{id}/test-evidence */
    getTestEvidence(projectId: string): Promise<ApiResult<TestEvidence>>;
    /**
     * GET /api/v1/platform/studio/projects/{id}/publish-readiness?version=&release_notes=
     * 查询参数与 11-13 回执、Console Publish.tsx 一致。
     */
    getPublishReadiness(projectId: string, input: {
        version: string;
        release_notes?: string;
    }): Promise<ApiResult<PublishReadiness>>;
    /**
     * POST /api/v1/console/works/{id}/releases，body channel 固定 self。
     * 拒绝 store / cohort。
     */
    publishToSelf(projectId: string, input: {
        version: string;
        release_notes?: string;
        channel?: string;
    }): Promise<ApiResult<PublishToSelfResult>>;
    /**
     * POST /api/v1/console/works/{id}/install-links，channel 固定 self。
     * 返回摘要（link_id、状态、到期等）。完整 url / 兑换码不放进默认返回，以免误写入日志；
     * 需要原值时传 `{ raw: true }`（仍不要写进回执或聊天）。首版不调兑换接口。
     */
    createSelfInstallLink(projectId: string, input?: {
        channel?: string;
        raw?: boolean;
    }): Promise<ApiResult<SelfInstallLink>>;
}
//# sourceMappingURL=client.d.ts.map