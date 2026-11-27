/** 日志与回执脱敏：去掉 token、Authorization、手机号、验证码、安装兑换 url。 */
const KEY_RE = /^(authorization|token|access_token|refresh_token|secret|password|cookie|set-cookie|otp|sms(?:_code)?|redeem(?:_code|_token|_url)?|install_(?:url|code|token)|phone(?:_number)?|mobile|captcha|verification_code|auth_code)$/i;
const NESTED_URL_KEYS = /^(url|install_url|redeem_url)$/i;
export function sanitizeForLog(value) {
    return walk(value, "");
}
function walk(value, key) {
    if (value == null)
        return value;
    if (Array.isArray(value))
        return value.map((v) => walk(v, key));
    if (typeof value === "object") {
        const out = {};
        for (const [k, v] of Object.entries(value)) {
            if (KEY_RE.test(k) || NESTED_URL_KEYS.test(k)) {
                if (typeof v === "boolean") {
                    out[k] = v;
                }
                else if (v == null) {
                    out[k] = v;
                }
                else {
                    out[`${k}_present`] = Boolean(v) && String(v).length > 0;
                    out[`${k}_redacted`] = true;
                }
            }
            else {
                out[k] = walk(v, k);
            }
        }
        return out;
    }
    if (typeof value === "string") {
        if (/^Bearer\s+/i.test(value))
            return "<redacted-bearer>";
        // 11 位手机号
        if (/^\+?\d{11,15}$/.test(value) && /(?:1\d{10})$/.test(value.replace(/\D/g, ""))) {
            return "<redacted-phone>";
        }
    }
    return value;
}
/** 安装链接给回执 / 日志用：保留 link_id、通道、状态、到期，去掉 url 与 token。 */
export function summarizeInstallLink(link) {
    return {
        link_id: link.link_id,
        channel: link.channel,
        version: link.version,
        status: link.status,
        release_id: link.release_id,
        created_at: link.created_at,
        expires_at: link.expires_at,
        url_present: Boolean(link.url),
        token_present: Boolean(link.token),
    };
}
//# sourceMappingURL=sanitize.js.map