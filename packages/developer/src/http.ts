/** LIVE API HTTP 客户端。请求头对照 Console api.ts 与 11-13 回执：Bearer、Accept；有 body 加 Content-Type。登录后不加设备头。 */

import { AiosApiError } from "./errors.js";

const TIMEOUT_MS = 60_000;

function messageOf(status: number, body: unknown): { code: string; message: string } {
  const b = body as Record<string, unknown> | null;
  const err = b?.error;
  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    return { code: String(e.code ?? status), message: String(e.message ?? "出错了") };
  }
  const detail = b?.detail;
  if (typeof detail === "string") return { code: detail, message: detail };
  if (detail && typeof detail === "object") {
    const d = detail as Record<string, unknown>;
    return { code: String(d.code ?? status), message: String(d.message ?? "出错了") };
  }
  if (typeof b?.message === "string") return { code: String(b.code ?? status), message: b.message };
  return { code: String(status), message: `后端返回 ${status}` };
}

export class AiosHttp {
  constructor(
    readonly apiBase: string,
    private readonly token: string,
  ) {}

  async request<T>(
    method: string,
    path: string,
    opts: { body?: unknown; query?: Record<string, string> } = {},
  ): Promise<{ http: number; data: T }> {
    const base = this.apiBase.replace(/\/$/, "");
    const url = new URL(path.startsWith("http") ? path : `${base}${path}`);
    if (opts.query) {
      for (const [k, v] of Object.entries(opts.query)) {
        url.searchParams.set(k, v);
      }
    }

    const headers = new Headers();
    headers.set("Authorization", `Bearer ${this.token}`);
    headers.set("Accept", "application/json");
    let body: string | undefined;
    if (opts.body !== undefined) {
      headers.set("Content-Type", "application/json");
      body = JSON.stringify(opts.body);
    }

    let res: Response;
    try {
      res = await fetch(url, {
        method,
        headers,
        body,
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (e) {
      const name = e instanceof Error ? e.name : "";
      if (name === "TimeoutError" || name === "AbortError") {
        throw new AiosApiError(0, "timeout", "请求超时，连不上后端", path);
      }
      throw new AiosApiError(0, "unreachable", "连不上后端", path);
    }

    const text = await res.text();
    let data: unknown = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }

    const failed =
      !res.ok || (data && typeof data === "object" && (data as { ok?: unknown }).ok === false);
    if (failed) {
      const { code, message } = messageOf(res.status, data);
      throw new AiosApiError(res.status, code, message, path);
    }
    return { http: res.status, data: data as T };
  }

  get<T>(path: string, query?: Record<string, string>) {
    return this.request<T>("GET", path, { query });
  }

  post<T>(path: string, body?: unknown) {
    return this.request<T>("POST", path, { body });
  }

  patch<T>(path: string, body?: unknown) {
    return this.request<T>("PATCH", path, { body });
  }
}
