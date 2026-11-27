/** 面向 AIOS 开发者平台调用面的第一版 MCP 与客户端，仅支持自用发布。 */
export { AiosClient, type AiosClientOptions } from "./client.js";
export { loadAuth, type AuthConfig, type LoadAuthOptions } from "./auth.js";
export { AiosError, AiosApiError, AiosAuthError, AiosGuardError } from "./errors.js";
export { assertInstructionsAllowed, assertSelfChannel, assertAllowedFields } from "./guards.js";
export { sanitizeForLog, summarizeInstallLink } from "./sanitize.js";
export { DEFAULT_API_BASE, FIXED_CREATE, ALLOWED_UPDATE_FIELDS, type ApiResult, type Experience, type ExperienceUpdateFields, type WhoamiResult, type WhoamiMe, type WhoamiProfile, type TestEvidence, type PublishReadiness, type PublishToSelfResult, type SelfInstallLink, type ShipChannel, type ReadinessCheck, } from "./types.js";
//# sourceMappingURL=index.d.ts.map