/** 复用已有 LIVE / Console 登录态。没有独立鉴权接口，不做短信登录。 */

import { readFileSync } from "node:fs";
import { AiosAuthError } from "./errors.js";
import { DEFAULT_API_BASE } from "./types.js";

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

interface SessionFile {
  api?: unknown;
  token?: unknown;
}

function readSession(path: string): SessionFile {
  let raw: string;
  try {
    raw = readFileSync(path, "utf8");
  } catch {
    throw new AiosAuthError("读不到 session 文件。请改用环境变量 AIOS_TOKEN。");
  }
  try {
    const data = JSON.parse(raw) as unknown;
    if (!data || typeof data !== "object") throw new Error("shape");
    return data as SessionFile;
  } catch (e) {
    if (e instanceof AiosAuthError) throw e;
    throw new AiosAuthError("session 文件不是可用的 JSON（期望含 token，可选 api）。");
  }
}

/**
 * 解析登录态：优先显式参数，其次 AIOS_TOKEN / AIOS_API_BASE，
 * 仅在未提供凭据时读取显式指定的会话文件。
 * 返回的 token 只给 HTTP 客户端用，调用方不要打印。
 */
export function loadAuth(opts: LoadAuthOptions = {}): AuthConfig {
  const envToken = process.env.AIOS_TOKEN?.trim() || "";
  const envApi = process.env.AIOS_API_BASE?.trim() || "";
  const explicitToken = opts.token?.trim() || "";
  const explicitApi = opts.apiBase?.trim() || "";

  const sessionPath = opts.sessionFile?.trim() || process.env.AIOS_SESSION_FILE?.trim();
  const session = !explicitToken && !envToken && sessionPath ? readSession(sessionPath) : undefined;

  const token = explicitToken || envToken || (typeof session?.token === "string" ? session.token.trim() : "");
  if (!token) {
    throw new AiosAuthError(
      "未找到登录态。请设置环境变量 AIOS_TOKEN（Console 已登录会话），或设置 AIOS_SESSION_FILE 指向含 token 的本地 JSON。不要在命令行回显 token，不要做短信登录。",
    );
  }

  const apiFromSession = typeof session?.api === "string" ? session.api.trim() : "";
  const apiBase = (explicitApi || envApi || apiFromSession || DEFAULT_API_BASE).replace(/\/$/, "");

  const source: AuthConfig["source"] = explicitToken
    ? "constructor"
    : envToken
      ? "env"
      : "session-file";

  return {
    apiBase,
    token,
    source,
    sessionFile: source === "session-file" ? sessionPath : undefined,
  };
}
