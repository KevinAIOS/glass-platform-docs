/** 对照 2026-11-26（America/New_York）验收快照与已核字段。 */
export declare const DEFAULT_API_BASE = "https://api.kevinaios.com:8443";
export declare const FIXED_CREATE: {
    readonly kind: "experience";
    readonly creation_mode: "blank";
    readonly experience_mode: "guardian";
};
export type ShipChannel = "self" | "cohort" | "store";
export interface ApiResult<T> {
    http: number;
    data: T;
}
export interface WhoamiMe {
    signed_in: boolean;
    user_id?: string;
    call_name?: string | null;
    /** 资料里是否有手机号。SDK 不回传号码本身。 */
    phone_present: boolean;
}
export interface WhoamiProfile {
    name?: string;
    intro?: string;
    website?: string;
    privacy_url?: string;
    onboarded: boolean;
    updated_at?: number | null;
}
export interface WhoamiResult {
    http: {
        me: number;
        profile: number;
    };
    me: WhoamiMe;
    profile: WhoamiProfile;
}
export interface Experience {
    project_id: string;
    name: string;
    kind?: string;
    experience_mode?: "guardian" | "realtime" | null;
    creation_mode?: string | null;
    description?: string;
    full_description?: string;
    instructions?: string;
    digest?: string;
    categories?: string[];
    configuration_complete?: boolean;
    updated_at?: string;
    [key: string]: unknown;
}
export declare const ALLOWED_UPDATE_FIELDS: readonly ["instructions", "name", "description", "full_description", "categories"];
export type UpdateFieldName = (typeof ALLOWED_UPDATE_FIELDS)[number];
export interface ExperienceUpdateFields {
    instructions?: string;
    name?: string;
    description?: string;
    full_description?: string;
    categories?: string[];
}
export interface TestEvidence {
    work_id?: string;
    runs_done?: number;
    last_run_at?: number | null;
    regression?: unknown;
    pass?: boolean;
    detail?: string;
    [key: string]: unknown;
}
export interface ReadinessCheck {
    code: string;
    label: string;
    severity: "blocking" | "warning" | string;
    pass: boolean;
    detail: string;
}
export interface PublishReadiness {
    ready: boolean;
    checks: ReadinessCheck[];
    blocking_errors?: string[];
    warnings?: string[];
    [key: string]: unknown;
}
export interface PublishToSelfResult {
    version?: string;
    status?: string;
    channel?: string;
    next_version?: string;
    release_id?: string;
    visibility?: string;
    channels?: string[];
    [key: string]: unknown;
}
export interface SelfInstallLink {
    link_id?: string;
    channel?: string;
    version?: string | null;
    status?: string;
    release_id?: string;
    created_at?: number;
    expires_at?: number;
    /** 是否生成了兑换 url。完整 url / token 仅在 raw 需要时由调用方自行处理，默认摘要不含它们。 */
    url_present?: boolean;
    token_present?: boolean;
    [key: string]: unknown;
}
//# sourceMappingURL=types.d.ts.map