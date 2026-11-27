/** 第一版 SDK：封装 2026-11-13 已验证的 API 最小路径。 */
import { loadAuth } from "./auth.js";
import { AiosAuthError, AiosError } from "./errors.js";
import { assertAllowedFields, assertInstructionsAllowed, assertSelfChannel, lockedSelf } from "./guards.js";
import { AiosHttp } from "./http.js";
import { summarizeInstallLink } from "./sanitize.js";
import { FIXED_CREATE } from "./types.js";
export class AiosClient {
    apiBase;
    authSource;
    http;
    constructor(opts) {
        if (!opts.token || !opts.token.trim()) {
            throw new AiosAuthError("未提供登录态。请通过 fromEnv() 或构造参数传入 token，不要在命令行回显。");
        }
        const apiBase = (opts.apiBase || "https://api.kevinaios.com:8443").replace(/\/$/, "");
        this.apiBase = apiBase;
        this.authSource = opts.source ?? "constructor";
        this.http = new AiosHttp(apiBase, opts.token);
    }
    /** 从环境变量或本地 session 文件构建。不会把 token 写到日志。 */
    static fromEnv(opts = {}) {
        const cfg = loadAuth(opts);
        return new AiosClient({ token: cfg.token, apiBase: cfg.apiBase, source: cfg.source });
    }
    /**
     * 确认当前是开发者本人、资料已开通。
     * GET /api/v1/phone/auth/me 与 GET /api/v1/console/profile。
     * 不回传手机号。
     */
    async whoami() {
        const meRes = await this.http.get("/api/v1/phone/auth/me");
        const profRes = await this.http.get("/api/v1/console/profile");
        const raw = meRes.data;
        const user = raw.user ?? {};
        const me = {
            signed_in: Boolean(raw.signed_in),
            user_id: user.user_id ?? raw.user_id,
            call_name: user.call_name ?? null,
            phone_present: Boolean(user.phone),
        };
        const profile = {
            name: profRes.data.name,
            intro: profRes.data.intro,
            website: profRes.data.website,
            privacy_url: profRes.data.privacy_url,
            onboarded: Boolean(profRes.data.onboarded),
            updated_at: profRes.data.updated_at ?? null,
        };
        return { http: { me: meRes.http, profile: profRes.http }, me, profile };
    }
    /**
     * 新建空白守候类 Experience。
     * 固定 kind=experience, creation_mode=blank, experience_mode=guardian。
     * 读回 creation_mode 可能为空（与 11-12 / 11-13 回执相同），不影响后续发布。
     */
    async createExperience(input) {
        const name = (input.name || "").trim();
        if (!name)
            throw new AiosError("createExperience 需要名称，例如 Hello。");
        return this.http.post("/api/v1/platform/studio/projects", {
            name,
            kind: FIXED_CREATE.kind,
            creation_mode: FIXED_CREATE.creation_mode,
            experience_mode: FIXED_CREATE.experience_mode,
        });
    }
    /** GET /api/v1/platform/studio/projects/{id} */
    async getExperience(projectId) {
        const id = requireId(projectId);
        return this.http.get(`/api/v1/platform/studio/projects/${encodeURIComponent(id)}`);
    }
    /**
     * PATCH /api/v1/platform/studio/projects/{id}，body `{ expected_digest, fields }`。
     * 须带乐观锁 digest。会拒绝调用摄像头／麦克风／位置／Memory 的指令，以及「启动就说话」。
     */
    async updateExperience(projectId, input) {
        const id = requireId(projectId);
        const digest = (input.expected_digest || "").trim();
        if (!digest)
            throw new AiosError("updateExperience 需要 expected_digest（先 getExperience 读取）。");
        const fields = input.fields ?? {};
        assertAllowedFields(fields);
        if (typeof fields.instructions === "string") {
            assertInstructionsAllowed(fields.instructions);
        }
        return this.http.patch(`/api/v1/platform/studio/projects/${encodeURIComponent(id)}`, {
            expected_digest: digest,
            fields,
        });
    }
    /** GET /api/v1/console/works/{id}/test-evidence */
    async getTestEvidence(projectId) {
        const id = requireId(projectId);
        return this.http.get(`/api/v1/console/works/${encodeURIComponent(id)}/test-evidence`);
    }
    /**
     * GET /api/v1/platform/studio/projects/{id}/publish-readiness?version=&release_notes=
     * 查询参数与 11-13 回执、Console Publish.tsx 一致。
     */
    async getPublishReadiness(projectId, input) {
        const id = requireId(projectId);
        const version = (input.version || "").trim();
        if (!version)
            throw new AiosError("getPublishReadiness 需要 version。");
        return this.http.get(`/api/v1/platform/studio/projects/${encodeURIComponent(id)}/publish-readiness`, { version, release_notes: input.release_notes ?? "" });
    }
    /**
     * POST /api/v1/console/works/{id}/releases，body channel 固定 self。
     * 拒绝 store / cohort。
     */
    async publishToSelf(projectId, input) {
        const id = requireId(projectId);
        const version = (input.version || "").trim();
        if (!version)
            throw new AiosError("publishToSelf 需要 version。");
        assertSelfChannel(input.channel);
        return this.http.post(`/api/v1/console/works/${encodeURIComponent(id)}/releases`, {
            channel: lockedSelf(),
            version,
            release_notes: input.release_notes ?? "",
        });
    }
    /**
     * POST /api/v1/console/works/{id}/install-links，channel 固定 self。
     * 返回摘要（link_id、状态、到期等）。完整 url / 兑换码不放进默认返回，以免误写入日志；
     * 需要原值时传 `{ raw: true }`（仍不要写进回执或聊天）。首版不调兑换接口。
     */
    async createSelfInstallLink(projectId, input = {}) {
        const id = requireId(projectId);
        assertSelfChannel(input.channel);
        const res = await this.http.post(`/api/v1/console/works/${encodeURIComponent(id)}/install-links`, { channel: lockedSelf() });
        if (input.raw) {
            return { http: res.http, data: res.data };
        }
        return { http: res.http, data: summarizeInstallLink(res.data) };
    }
}
function requireId(projectId) {
    const id = (projectId || "").trim();
    if (!id)
        throw new AiosError("需要 project_id。");
    return id;
}
//# sourceMappingURL=client.js.map